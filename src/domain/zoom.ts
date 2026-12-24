import type { BoardLayout } from "../layouts/layout";

/** 図の倍率。1 が最初の表示で、2 倍まで拡大できる */
export const ZOOM_DEFAULT = 1;
export const ZOOM_MAX = 2;
/** ふつうの下限。半分にしても全体が枠に収まらない狭い画面では、収まるところまで下げる（minZoom） */
export const ZOOM_MIN = 0.5;

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

export const clampZoom = (zoom: number, min: number): number => clamp(zoom, min, ZOOM_MAX);

/** 保存しておいた倍率を読む。下限は画面によって違うので、使うときに clampZoom でそろえる */
export const parseZoom = (value: string): number | null => {
  const zoom = Number(value);
  return zoom > 0 && zoom <= ZOOM_MAX ? zoom : null;
};

/* ---------- 100% のときの縮尺 ---------- */

/** 小さい基板を大きな画面いっぱいに広げると見渡しにくいので、枠に合わせるときの上限（px/mm） */
const FIT_LIMIT = 12;
/** 縦長の基板で幅が足りないとき、左右の端の余白とピン番号が隠れるところまで広げる */
const SIDE_OVERFLOW = 1.08;

type ZoomLayout = Pick<BoardLayout, "viewBox" | "minScale" | "tall">;
type Size = { readonly width: number; readonly height: number };

/**
 * 図を入れる枠の大きさ（px）から、100% のときの 1 mm あたりの画素数を決める。
 * 縦長の基板は文字が読めるように枠の幅に合わせ、ほかは全体を枠に収める。
 */
export const baseScale = ({ viewBox, minScale, tall }: ZoomLayout, frame: Size): number => {
  const fitWidth = Math.min(frame.width / viewBox.width, FIT_LIMIT);
  const fit = tall
    ? Math.max(fitWidth, Math.min(fitWidth * SIDE_OVERFLOW, minScale.narrow))
    : Math.min(fitWidth, frame.height / viewBox.height);
  return Math.max(minScale.wide, fit);
};

/** 狭い画面での 100%。文字が読める大きさを保ち、枠からはみ出した分はスクロールして見る */
export const narrowBaseScale = ({ viewBox, minScale }: ZoomLayout, frameWidth: number): number =>
  Math.max(frameWidth / viewBox.width, minScale.narrow);

/** その枠での倍率の下限。どの画面でも、いちばん小さくすれば基板の全体が見える */
export const minZoom = ({ viewBox }: ZoomLayout, frame: Size, base: number): number =>
  Math.min(ZOOM_MIN, frame.width / viewBox.width / base, frame.height / viewBox.height / base);

/* ---------- スライダー ---------- */

/** スライダーの目盛り。倍率の対数にして、下限・100%・200% を左端・中央・右端（-1、0、1）に置く */
export const zoomToSlider = (zoom: number, min: number): number =>
  zoom < ZOOM_DEFAULT ? -Math.log(zoom) / Math.log(min) : Math.log(zoom) / Math.log(ZOOM_MAX);

const STOPS: readonly number[] = [-1, 0, 1];
/** 丸からこの幅までは、丸の位置を選んだとみなす。広い画面で約 6 px */
const SNAP = 0.09;

const zoomAt = (position: number, min: number): number =>
  clampZoom(position < 0 ? min ** -position : ZOOM_MAX ** position, min);

export const sliderToZoom = (position: number, min: number): number =>
  zoomAt(STOPS.find((stop) => Math.abs(stop - position) <= SNAP) ?? position, min);

/** 矢印キー 10 回で隣の丸に着く */
const KEY_STEPS = 10;

export const nudgeZoom = (zoom: number, direction: 1 | -1, min: number): number =>
  zoomAt((Math.round(zoomToSlider(zoom, min) * KEY_STEPS) + direction) / KEY_STEPS, min);

/* ---------- タッチパッドのピンチと Ctrl + スクロール ---------- */

/** ブラウザーはピンチを、広げた比の対数の 100 倍の回転として伝える。同じ割合で戻すと指の動きにそろう */
const PINCH_TRAVEL = 100;
/** マウスのホイール 1 目盛り（100〜120 px）で 2 割ほど変わる */
const SCROLL_TRAVEL = 500;
/** ピンチの 1 回の知らせで動かす上限（px）。ホイールの大きな回転をピンチと取り違えても飛ばない */
const PINCH_LIMIT = 20;

/** 回転の量（px）を、倍率に掛ける比に直す。上向き（拡大）が負 */
export const wheelRatio = (delta: number, gesture: "pinch" | "scroll"): number =>
  Math.exp(gesture === "pinch" ? -clamp(delta, -PINCH_LIMIT, PINCH_LIMIT) / PINCH_TRAVEL : -delta / SCROLL_TRAVEL);
