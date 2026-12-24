import type { BoardLayout } from "../layouts/layout";

/** 図の倍率。1 が最初の表示で、半分から 2 倍まで変えられる */
export const ZOOM_MIN = 0.5;
export const ZOOM_DEFAULT = 1;
export const ZOOM_MAX = 2;

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

export const clampZoom = (zoom: number): number => clamp(zoom, ZOOM_MIN, ZOOM_MAX);

/** 保存しておいた倍率を読む。範囲の外や数でないものは null */
export const parseZoom = (value: string): number | null => {
  const zoom = value.trim() === "" ? Number.NaN : Number(value);
  return zoom >= ZOOM_MIN && zoom <= ZOOM_MAX ? zoom : null;
};

/* ---------- 100% のときの縮尺 ---------- */

/** 小さい基板を大きな画面いっぱいに広げると見渡しにくいので、枠に合わせるときの上限（px/mm） */
const FIT_LIMIT = 12;
/** 縦長の基板で幅が足りないとき、左右の端の余白とピン番号が隠れるところまで広げる */
const SIDE_OVERFLOW = 1.08;

type ZoomLayout = Pick<BoardLayout, "viewBox" | "minScale" | "tall">;

/**
 * 図を入れる枠の大きさ（px）から、100% のときの 1 mm あたりの画素数を決める。
 * 縦長の基板は文字が読めるように枠の幅に合わせ、ほかは全体を枠に収める。
 */
export const baseScale = (
  { viewBox, minScale, tall }: ZoomLayout,
  frame: { readonly width: number; readonly height: number },
): number => {
  const fitWidth = Math.min(frame.width / viewBox.width, FIT_LIMIT);
  const fit = tall
    ? Math.max(fitWidth, Math.min(fitWidth * SIDE_OVERFLOW, minScale.narrow))
    : Math.min(fitWidth, frame.height / viewBox.height);
  return Math.max(minScale.wide, fit);
};

/* ---------- スライダー ---------- */

/** スライダーの目盛り。倍率の対数にして、50%・100%・200% を左端・中央・右端に置く */
export const zoomToSlider = (zoom: number): number => Math.log2(zoom);

const STOPS: readonly number[] = [ZOOM_MIN, ZOOM_DEFAULT, ZOOM_MAX].map(zoomToSlider);
/** 丸からこの幅までは、丸の位置を選んだとみなす。画面では約 6 px */
const SNAP = 0.09;

export const sliderToZoom = (position: number): number =>
  clampZoom(2 ** (STOPS.find((stop) => Math.abs(stop - position) <= SNAP) ?? position));

/** 矢印キー 1 回で動かす目盛り。約 7% */
const KEY_STEPS_PER_DOUBLE = 10;

export const nudgeZoom = (zoom: number, direction: 1 | -1): number =>
  clampZoom(2 ** ((Math.round(zoomToSlider(zoom) * KEY_STEPS_PER_DOUBLE) + direction) / KEY_STEPS_PER_DOUBLE));

/* ---------- ピンチと Ctrl + スクロール ---------- */

/** ブラウザーはピンチを、広げた比の対数の 100 倍の回転として伝える。同じ割合で戻すと指の動きにそろう */
const PINCH_TRAVEL = 100;
/** マウスのホイール 1 目盛り（100〜120 px）で 2 割ほど変わる */
const SCROLL_TRAVEL = 500;
/** ピンチの 1 回の知らせで動かす上限（px）。ホイールの大きな回転をピンチと取り違えても飛ばない */
const PINCH_LIMIT = 20;

/** delta は回転の量（px）で、上向き（拡大）が負 */
export const turnZoom = (zoom: number, delta: number, gesture: "pinch" | "scroll"): number =>
  clampZoom(
    zoom *
      Math.exp(gesture === "pinch" ? -clamp(delta, -PINCH_LIMIT, PINCH_LIMIT) / PINCH_TRAVEL : -delta / SCROLL_TRAVEL),
  );
