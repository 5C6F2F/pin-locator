import type { BoardLayout } from "../layouts/layout";

/** 図の大きさ。whole は全体を枠に収め、wide と max は枠からはみ出した分をスクロールして見る */
export const ZOOM_STEPS = ["whole", "wide", "max"] as const;
export type ZoomStep = (typeof ZOOM_STEPS)[number];
export type ZoomDirection = "in" | "out";

/** 1 段階だけ動かす。端ではそのまま */
export const shiftZoom = (step: ZoomStep, direction: ZoomDirection): ZoomStep =>
  ZOOM_STEPS[ZOOM_STEPS.indexOf(step) + (direction === "in" ? 1 : -1)] ?? step;

/* ---------- 段階ごとの縮尺 ---------- */

/** 小さい基板を大きな画面いっぱいに広げると見渡しにくいので、枠に合わせるときの上限（px/mm）。main.css と合わせる */
const FIT_LIMIT = 12;
/** 縦長の基板で幅が足りないとき、左右の端の余白とピン番号が隠れるところまで広げる */
const SIDE_OVERFLOW = 1.08;
const WIDE_RATIO = 1.4;
const MAX_RATIO = 1.45;

type ZoomLayout = Pick<BoardLayout, "viewBox" | "minScale" | "tall">;

/** 図を入れる枠の大きさ（px）から、段階ごとの 1 mm あたりの画素数を決める */
export const zoomScales = (
  { viewBox, minScale, tall }: ZoomLayout,
  frame: { readonly width: number; readonly height: number },
): Readonly<Record<ZoomStep, number>> => {
  const fitWidth = Math.min(frame.width / viewBox.width, FIT_LIMIT);
  const whole = Math.max(minScale.wide, Math.min(fitWidth, frame.height / viewBox.height));
  // 縦長の基板は、文字を大きくしつつ左右のラベルが隠れないように、枠の幅に合わせる
  const wide = tall
    ? Math.max(fitWidth, whole * SIDE_OVERFLOW, Math.min(fitWidth * SIDE_OVERFLOW, minScale.narrow))
    : whole * WIDE_RATIO;
  return { whole, wide, max: wide * MAX_RATIO };
};

/* ---------- ホイールの回転を段階に直す ---------- */

export type WheelState = {
  /** まだ 1 段階に満たない回転の量（px）。下向きが正 */
  readonly travel: number;
  readonly lastAt: number;
  /** この時刻（ms）までの回転は無視する */
  readonly lockedUntil: number;
};

export const WHEEL_AT_REST: WheelState = { travel: 0, lastAt: 0, lockedUntil: 0 };

/** 1 段階と数える回転の量。マウスのホイールは 1 目盛りで約 100、タッチパッドのピンチは細かい値が続けて届く */
const STEP_TRAVEL = 40;
/** 1 目盛りを細かく分けて送るホイールやピンチの続きで、一度に 2 段階動かないように待つ時間 */
const LOCK_MS = 180;
/** これより間が空いたら、別の操作とみなして数え直す */
const IDLE_MS = 300;

export const turnWheel = (
  state: WheelState,
  { delta, at }: { readonly delta: number; readonly at: number },
): { readonly state: WheelState; readonly direction: ZoomDirection | null } => {
  if (at < state.lockedUntil) return { state: { ...state, lastAt: at }, direction: null };
  const continues = at - state.lastAt <= IDLE_MS && Math.sign(state.travel) !== -Math.sign(delta);
  const travel = (continues ? state.travel : 0) + delta;
  return Math.abs(travel) < STEP_TRAVEL
    ? { state: { ...state, travel, lastAt: at }, direction: null }
    : { state: { travel: 0, lastAt: at, lockedUntil: at + LOCK_MS }, direction: travel < 0 ? "in" : "out" };
};
