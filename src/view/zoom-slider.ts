import { ZOOM_MIN, nudgeZoom, sliderToZoom, zoomToSlider } from "../domain/zoom";
import { byId } from "./dom";
import { NARROW } from "./media";

const ARROWS: Readonly<Record<string, 1 | -1>> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };

/** 図の大きさのスライダー。戻り値は、今の倍率と、左端にあたる倍率を表示に反映する関数 */
export const createZoomSlider = (onPick: (zoom: number) => void): ((zoom: number, min: number) => void) => {
  const control = byId("zoom-control", HTMLDivElement);
  const slider = byId("zoom", HTMLInputElement);
  const rate = byId("zoom-rate", HTMLSpanElement);
  let current = { zoom: 1, min: ZOOM_MIN };

  // 狭い画面では上のバーが図から離れ、見ながら動かせないので、図のすぐ上に移す
  const place = (): void => byId(NARROW.matches ? "stage-frame" : "controls", HTMLElement).prepend(control);
  place();
  NARROW.addEventListener("change", place);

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
