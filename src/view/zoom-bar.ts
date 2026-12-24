import type { ZoomStep } from "../domain/zoom";
import { byId } from "./dom";
import { onRadioChange, syncRadios } from "./radios";

/** 操作が止まってから、拡大率バーを消すまでの時間 */
const VISIBLE_MS = 1500;

export type ZoomBar = {
  /** 段階と、全体を 1 としたときの倍率を書き換える */
  readonly update: (step: ZoomStep, ratio: number) => void;
  readonly flash: () => void;
};

/**
 * 図の大きさを変えたときだけ出す拡大率バー。
 * 見えていない間も Tab で移れ、キーボードで操作している間は CSS（:focus-visible）で出したままにする。
 */
export const createZoomBar = (onPick: (value: string) => void): ZoomBar => {
  const bar = byId("zoom-bar", HTMLFieldSetElement);
  const rate = byId("zoom-rate", HTMLOutputElement);
  let timer = 0;
  onRadioChange("zoom", onPick);
  return {
    update: (step, ratio) => {
      syncRadios("zoom", step);
      rate.textContent = `${Math.round(ratio * 100)}%`;
    },
    flash: () => {
      window.clearTimeout(timer);
      bar.classList.add("is-shown");
      timer = window.setTimeout(() => bar.classList.remove("is-shown"), VISIBLE_MS);
    },
  };
};
