import { nudgeZoom, sliderToZoom, zoomToSlider } from "../domain/zoom";
import { byId } from "./dom";

const ARROWS: Readonly<Record<string, 1 | -1>> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };

/** 上のバーのスライダー。戻り値は、今の倍率を表示に反映する関数 */
export const createZoomSlider = (onPick: (zoom: number) => void): ((zoom: number) => void) => {
  const slider = byId("zoom", HTMLInputElement);
  const rate = byId("zoom-rate", HTMLSpanElement);
  slider.addEventListener("input", () => onPick(sliderToZoom(slider.valueAsNumber)));
  // 既定の矢印キーの動きは細かすぎて、丸に吸い付いたまま抜けられない
  slider.addEventListener("keydown", (event) => {
    const direction = ARROWS[event.key];
    if (direction === undefined) return;
    event.preventDefault();
    onPick(nudgeZoom(2 ** slider.valueAsNumber, direction));
  });
  return (zoom) => {
    const label = `${Math.round(zoom * 100)}%`;
    slider.valueAsNumber = zoomToSlider(zoom);
    slider.setAttribute("aria-valuetext", label);
    rate.textContent = label;
  };
};
