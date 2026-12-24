import type { LocationKey } from "../data/board";
import type { Location } from "../domain/locations";
import { hiddenPlaces, middleOf, type VerticalRange } from "../domain/visibility";
import { ZOOM_DEFAULT, baseScale, clampZoom, minZoom, narrowBaseScale, parseZoom, wheelRatio } from "../domain/zoom";
import type { BoardLayout } from "../layouts/layout";
import { byId, h, s } from "./dom";
import { NARROW, REDUCED_MOTION } from "./media";
import { preference } from "./preference";
import { createZoomSlider } from "./zoom-slider";

/** 縦長の基板とほかでは、100% で見える範囲もちょうどよい大きさも違うので、別々に覚える */
const zoomPreference = (key: string) =>
  preference({ label: "図の大きさ", key, fallback: ZOOM_DEFAULT, parse: parseZoom });
const ZOOM_TALL = zoomPreference("nucleo-pin-locator:zoom-tall");
const ZOOM_SHORT = zoomPreference("nucleo-pin-locator:zoom");

/** 枠の端からこの長さ（px）より内側にあれば、見えているとみなす */
const EDGE = 24;
/** 大きさを変える操作が止まってから、続きの操作とみなさなくなるまでの時間（ms） */
const ZOOM_IDLE = 300;
/** WheelEvent の deltaMode が行やページのときの、1 単位あたりの量（px） */
const WHEEL_UNIT: Readonly<Record<number, number>> = { [WheelEvent.DOM_DELTA_LINE]: 16, [WheelEvent.DOM_DELTA_PAGE]: 800 };
/** 図の見出しの分、ピンの範囲の中央を上にずらす量（mm） */
const HEADING_ROOM = 3;

export type Stage = {
  /** 図を差し替える。スクロールの位置は変えない */
  readonly draw: (svg: SVGSVGElement, emphasized: readonly Location[]) => void;
  /** 選んだピンがどれも見えていなければ、最初の 1 つへ動かす */
  readonly bringIntoView: (locations: readonly Location[]) => void;
  /** 詳細の表から呼ぶ。図が画面の外ならページも動かす */
  readonly reveal: (location: Location) => void;
};

type StageOptions = {
  readonly layout: BoardLayout;
  readonly locations: readonly Location[];
};

type Point = { readonly x: number; readonly y: number };

/** 2 本の指の間隔と、その真ん中 */
const spread = (a: Touch, b: Touch): { readonly distance: number; readonly middle: Point } => ({
  distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
  middle: { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 },
});

export const createStage = ({ layout, locations }: StageOptions): Stage => {
  const stage = byId("stage", HTMLElement);
  const frame = byId("stage-frame", HTMLElement);
  const savedZoom = layout.tall ? ZOOM_TALL : ZOOM_SHORT;
  const hints = {
    above: byId("hidden-above", HTMLButtonElement),
    below: byId("hidden-below", HTMLButtonElement),
  };
  const behavior = (): ScrollBehavior => (REDUCED_MOTION.matches ? "auto" : "smooth");
  let emphasized: readonly Location[] = [];
  let zoom = savedZoom.read();
  /** 大きさを変える間、画面の at に留めておく図の点 spot（mm）。続けて動かしてもずれがたまらないように覚えておく */
  let grip: { readonly at: Point; readonly spot: Point } | null = null;
  let zoomTimer = 0;
  /** Ctrl キーが実際に押されているか。ピンチは、キーを押していないのに ctrlKey が付いたホイールとして届く */
  let isCtrlHeld = false;
  /** 画面を 2 本の指でつまんでいる間の、つまみ始めの状態 */
  let pinch: { readonly distance: number; readonly zoom: number; readonly spot: Point } | null = null;

  /* ---------- 位置の計算 ---------- */

  const pinElement = (key: LocationKey): SVGElement | null => {
    const el = stage.querySelector(`.pin-site[data-key="${key}"]`);
    return el instanceof SVGElement ? el : null;
  };

  /** 枠の中央からピンまでの、横と縦のずれ（px） */
  const offsetOf = (key: LocationKey): Point | null => {
    const pin = pinElement(key)?.getBoundingClientRect();
    if (pin === undefined) return null;
    const box = stage.getBoundingClientRect();
    return {
      x: pin.left + pin.width / 2 - (box.left + box.width / 2),
      y: pin.top + pin.height / 2 - (box.top + box.height / 2),
    };
  };

  const isNear = (offset: number, size: number): boolean => Math.abs(offset) <= size / 2 - EDGE;

  const isInView = ({ key }: Location): boolean => {
    const offset = offsetOf(key);
    return offset !== null && isNear(offset.x, stage.clientWidth) && isNear(offset.y, stage.clientHeight);
  };

  /** 図の座標（mm）を画面の座標（px）に直す行列 */
  const boardMatrix = (): DOMMatrix | null => stage.querySelector<SVGSVGElement>("svg.board")?.getScreenCTM() ?? null;

  const visibleRange = (): VerticalRange | null => {
    const matrix = boardMatrix();
    if (matrix === null) return null;
    const box = stage.getBoundingClientRect();
    return { top: (box.top - matrix.f) / matrix.d, bottom: (box.bottom - matrix.f) / matrix.d };
  };

  /* ---------- 枠の中のスクロール ---------- */

  /** 図の枠の中だけをスクロールする。ページ全体は動かさない */
  const center = ({ key }: Location): void => {
    const offset = offsetOf(key);
    if (offset === null || (stage.scrollWidth <= stage.clientWidth && stage.scrollHeight <= stage.clientHeight)) return;
    // 広い画面で横にはみ出すのはラベルの余白だけなので、ピンが見えているうちは横に動かさない
    const x = !NARROW.matches && isNear(offset.x, stage.clientWidth) ? 0 : offset.x;
    stage.scrollBy({ left: x, top: offset.y, behavior: behavior() });
  };

  const centerSideways = (): void => {
    if (!NARROW.matches) stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
  };

  const showPinRows = (): void => {
    const range = visibleRange();
    if (NARROW.matches || range === null) return;
    const middle = middleOf(locations) - HEADING_ROOM;
    const scale = stage.clientHeight / (range.bottom - range.top);
    stage.scrollTop += (middle - (range.top + range.bottom) / 2) * scale;
  };

  /* ---------- 枠の外にあるピンの案内 ---------- */

  const updateHints = (): void => {
    const range = stage.scrollHeight > stage.clientHeight ? visibleRange() : null;
    const hidden = range === null ? { above: [], below: [] } : hiddenPlaces(emphasized, range);
    (["above", "below"] as const).forEach((side) => {
      const count = hidden[side].length;
      hints[side].hidden = count === 0;
      const label = `${side === "above" ? "上" : "下"}に ${count} か所`;
      if (count > 0 && hints[side].textContent !== label) {
        hints[side].replaceChildren(
          s("svg", { class: "icon", viewBox: "0 0 16 16", "aria-hidden": "true" }, s("path", { d: side === "above" ? "M3 10l5-5 5 5" : "M3 6l5 5 5-5" })),
          h("span", {}, label),
        );
      }
    });
  };

  const showHidden = (side: "above" | "below"): void => {
    const range = visibleRange();
    const [nearest] = range === null ? [] : hiddenPlaces(emphasized, range)[side];
    if (nearest !== undefined) center(nearest);
  };

  const flash = ({ key }: Location): void => {
    const el = pinElement(key);
    if (el === null) return;
    el.classList.remove("is-flash");
    // 再生し直すためにレイアウトを確定させてからクラスを付け直す
    void el.getBoundingClientRect();
    el.classList.add("is-flash");
  };

  /* ---------- 拡大と縮小 ---------- */

  const applyZoom = (): void => {
    const style = window.getComputedStyle(stage);
    const paddingX = Number.parseFloat(style.paddingLeft) + Number.parseFloat(style.paddingRight);
    const paddingY = Number.parseFloat(style.paddingTop) + Number.parseFloat(style.paddingBottom);
    // 拡大してスクロールバーが出ても 100% の大きさが変わらないように、縦長でなければ外側の枠で測る
    const width = (layout.tall ? stage : frame).clientWidth - paddingX;
    const wideFrame = { width, height: frame.clientHeight - paddingY };
    const base = NARROW.matches ? narrowBaseScale(layout, width) : baseScale(layout, wideFrame);
    // 狭い画面では枠の高さを 100% の図に合わせ、大きさを変えても下の詳細が動かないようにする
    stage.style.setProperty("--natural-height", `${layout.viewBox.height * base + paddingY}px`);
    const min = minZoom(layout, NARROW.matches ? { width, height: stage.offsetHeight - paddingY } : wideFrame, base);
    zoom = clampZoom(zoom, min);
    stage.style.setProperty("--zoom-scale", String(base * zoom));
    showZoom(zoom, min);
  };

  const spotAt = (at: Point): Point | null => {
    const matrix = boardMatrix();
    return matrix === null ? null : { x: (at.x - matrix.e) / matrix.a, y: (at.y - matrix.f) / matrix.d };
  };

  /** 大きさを変え、図の点 spot（mm）が画面の at に来るようにスクロールする */
  const zoomAround = (next: number, spot: Point | null, at: Point): void => {
    zoom = next;
    applyZoom();
    const matrix = boardMatrix();
    if (spot !== null && matrix !== null) {
      stage.scrollBy({
        left: matrix.e + spot.x * matrix.a - at.x,
        top: matrix.f + spot.y * matrix.d - at.y,
        behavior: "instant",
      });
    }
    updateHints();
    window.clearTimeout(zoomTimer);
    zoomTimer = window.setTimeout(() => {
      grip = null;
      savedZoom.save(zoom);
    }, ZOOM_IDLE);
  };

  /** at（画面の座標）にある図の点を、大きさを変えても同じ場所に保つ */
  const zoomTo = (next: number, at: Point): void => {
    if (grip === null || grip.at.x !== at.x || grip.at.y !== at.y) {
      const spot = spotAt(at);
      grip = spot === null ? null : { at, spot };
    }
    zoomAround(next, grip?.spot ?? null, at);
  };

  const showZoom = createZoomSlider((next) => {
    const box = stage.getBoundingClientRect();
    zoomTo(next, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
  });

  /** 図の上でタッチパッドをピンチしたときと、Ctrl（Mac では Command も）を押しながら回したときは、ブラウザーの代わりに図を拡大する */
  const onWheel = (event: WheelEvent): void => {
    if (!event.ctrlKey && !event.metaKey) {
      grip = null;
      return;
    }
    event.preventDefault();
    const gesture = event.ctrlKey && !isCtrlHeld ? "pinch" : "scroll";
    const ratio = wheelRatio(event.deltaY * (WHEEL_UNIT[event.deltaMode] ?? 1), gesture);
    zoomTo(zoom * ratio, { x: event.clientX, y: event.clientY });
  };

  /*
   * 画面のピンチ。main.css の touch-action で、図の上ではページ全体の拡大を止めている。
   * 指の間にある図の点が指についてくるので、つまんだまま動かすこともできる。
   */
  const fingers = ({ touches }: TouchEvent): ReturnType<typeof spread> | null => {
    // TouchList を展開できない Safari があるので、番号で取り出す
    const a = touches[0];
    const b = touches[1];
    if (a === undefined || b === undefined || touches.length !== 2) return null;
    return [a, b].every(({ target }) => target instanceof Node && stage.contains(target)) ? spread(a, b) : null;
  };

  const onTouchChange = (event: TouchEvent): void => {
    const held = fingers(event);
    const spot = held === null ? null : spotAt(held.middle);
    pinch = held === null || spot === null ? null : { distance: held.distance, zoom, spot };
  };

  const onTouchMove = (event: TouchEvent): void => {
    const held = fingers(event);
    if (pinch === null || held === null) return;
    if (event.cancelable) event.preventDefault();
    zoomAround((pinch.zoom * held.distance) / pinch.distance, pinch.spot, held.middle);
  };

  const trackCtrl = (event: KeyboardEvent): void => {
    isCtrlHeld = event.ctrlKey;
  };

  /* ---------- 準備 ---------- */

  stage.classList.toggle("is-tall", layout.tall);
  applyZoom();
  frame.addEventListener("wheel", onWheel, { passive: false });
  stage.addEventListener("touchstart", onTouchChange, { passive: true });
  stage.addEventListener("touchend", onTouchChange, { passive: true });
  stage.addEventListener("touchcancel", onTouchChange, { passive: true });
  stage.addEventListener("touchmove", onTouchMove, { passive: false });
  window.addEventListener("keydown", trackCtrl);
  window.addEventListener("keyup", trackCtrl);
  window.addEventListener("blur", () => {
    isCtrlHeld = false;
  });
  hints.above.addEventListener("click", () => showHidden("above"));
  hints.below.addEventListener("click", () => showHidden("below"));
  stage.addEventListener("scroll", updateHints, { passive: true });
  new ResizeObserver(() => {
    applyZoom();
    centerSideways();
    updateHints();
  }).observe(frame);

  return {
    draw: (svg, next) => {
      const isFirst = stage.childElementCount === 0;
      const { scrollLeft, scrollTop } = stage;
      emphasized = next;
      stage.replaceChildren(svg);
      if (isFirst) {
        centerSideways();
        showPinRows();
      } else {
        stage.scrollLeft = scrollLeft;
        stage.scrollTop = scrollTop;
      }
      updateHints();
    },
    bringIntoView: (selected) => {
      const [first] = selected;
      // 狭い画面では図の一部しか見えないので、見えていても枠の中央へ寄せる
      if (first === undefined || (!NARROW.matches && selected.some(isInView))) return;
      center(first);
    },
    reveal: (location) => {
      if (NARROW.matches) stage.scrollIntoView({ block: "nearest", behavior: behavior() });
      center(location);
      flash(location);
    },
  };
};
