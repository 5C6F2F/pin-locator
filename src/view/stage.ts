import type { LocationKey } from "../data/board";
import type { Location } from "../domain/locations";
import { hiddenPlaces, middleOf, type VerticalRange } from "../domain/visibility";
import { WHEEL_AT_REST, shiftZoom, turnWheel, zoomScales, type ZoomStep } from "../domain/zoom";
import type { BoardLayout } from "../layouts/layout";
import { byId, h, s } from "./dom";
import { preference } from "./preference";
import { createZoomBar } from "./zoom-bar";

/** main.css の狭い画面の配置と合わせる */
export const NARROW = window.matchMedia("(max-width: 980px)");
export const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

/** 縦長の基板は最初から拡大し、ほかは全体を見せる。ちょうどよい大きさが違うので、別々に覚える */
const ZOOM_TALL = preference<ZoomStep>("図の大きさ", "nucleo-pin-locator:zoom-tall", ["wide", "whole", "max"]);
const ZOOM_SHORT = preference<ZoomStep>("図の大きさ", "nucleo-pin-locator:zoom", ["whole", "wide", "max"]);

/** 枠の端からこの長さ（px）より内側にあれば、見えているとみなす */
const EDGE = 24;
/** 横のはみ出しが枠のこの割合までなら、左右の余白とみなして中央にそろえる */
const SLIGHT_OVERFLOW = 0.1;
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
  let wheel = WHEEL_AT_REST;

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

  const isZoomed = (): boolean => !NARROW.matches && zoom !== "whole";

  const centerSideways = (): void => {
    if (isZoomed()) stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
  };

  const settleSideways = (): void => {
    if (stage.scrollWidth <= stage.clientWidth * (1 + SLIGHT_OVERFLOW)) centerSideways();
  };

  const showPinRows = (): void => {
    const range = visibleRange();
    if (!isZoomed() || range === null) return;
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
    const scales = zoomScales(layout, {
      width: stage.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight),
      height: stage.clientHeight - Number.parseFloat(style.paddingTop) - Number.parseFloat(style.paddingBottom),
    });
    stage.dataset["zoom"] = zoom;
    stage.style.setProperty("--zoom-scale", String(scales[zoom]));
    bar.update(zoom, scales[zoom] / scales.whole);
  };

  /** anchor（画面の座標）にある図の点を、大きさを変えても同じ場所に保つ */
  const zoomTo = (next: ZoomStep, anchor: Point): void => {
    bar.flash();
    if (next === zoom) return;
    const before = boardMatrix();
    zoom = next;
    applyZoom();
    savedZoom.save(next);
    const after = boardMatrix();
    if (before !== null && after !== null) {
      stage.scrollBy({
        left: after.e + ((anchor.x - before.e) / before.a) * after.a - anchor.x,
        top: after.f + ((anchor.y - before.f) / before.d) * after.d - anchor.y,
        behavior: "instant",
      });
    }
    settleSideways();
    updateHints();
  };

  const bar = createZoomBar((value) => {
    const next = savedZoom.parse(value);
    const box = stage.getBoundingClientRect();
    if (next !== null) zoomTo(next, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
  });

  /** 図の上で Ctrl（Mac では Command も）を押しながら回したときだけ、ブラウザーの拡大の代わりに図を拡大する */
  const onWheel = (event: WheelEvent): void => {
    if (NARROW.matches || !(event.ctrlKey || event.metaKey)) return;
    event.preventDefault();
    const turned = turnWheel(wheel, { delta: event.deltaY * (WHEEL_UNIT[event.deltaMode] ?? 1), at: event.timeStamp });
    wheel = turned.state;
    if (turned.direction !== null) zoomTo(shiftZoom(zoom, turned.direction), { x: event.clientX, y: event.clientY });
  };

  /* ---------- 準備 ---------- */

  applyZoom();
  frame.addEventListener("wheel", onWheel, { passive: false });
  hints.above.addEventListener("click", () => showHidden("above"));
  hints.below.addEventListener("click", () => showHidden("below"));
  stage.addEventListener("scroll", updateHints, { passive: true });
  let windowWidth = window.innerWidth;
  new ResizeObserver(() => {
    applyZoom();
    // 拡大してスクロールバーが出ただけのときは、見ている場所を動かさない
    if (window.innerWidth === windowWidth) settleSideways();
    else centerSideways();
    windowWidth = window.innerWidth;
    updateHints();
  }).observe(stage);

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
