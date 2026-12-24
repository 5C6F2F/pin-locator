import { ZOOM_MIN, nudgeZoom, sliderToZoom, zoomToSlider } from "../domain/zoom";
import { byId } from "./dom";

const ARROWS: Readonly<Record<string, 1 | -1>> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };

/** 上のバーのスライダー。戻り値は、今の倍率と、左端にあたる倍率を表示に反映する関数 */
export const createZoomSlider = (onPick: (zoom: number) => void): ((zoom: number, min: number) => void) => {
  const slider = byId("zoom", HTMLInputElement);
  const rate = byId("zoom-rate", HTMLSpanElement);
  let current = { zoom: 1, min: ZOOM_MIN };

  slider.addEventListener("input", () => onPick(sliderToZoom(slider.valueAsNumber, current.min)));
  // 既定の矢印キーの動きは細かすぎて、丸に吸い付いたまま抜けられない
  slider.addEventListener("keydown", (event) => {
    const direction = ARROWS[event.key];
    if (direction === undefined) return;
    event.preventDefault();
    onPick(nudgeZoom(current.zoom, direction, current.min));
  });
  return (zoom, min) => {
    const label = `${Math.round(zoom * 100)}%`;
    current = { zoom, min };
    slider.valueAsNumber = zoomToSlider(zoom, min);
    slider.setAttribute("aria-valuetext", label);
    rate.textContent = label;
  };
};
