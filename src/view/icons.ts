import type { NoteIcon } from "../data/board";
import { s } from "./dom";

/** 16×16 の線画。回路図の記号や部品の形をもとにしている */
const PATHS: Readonly<Record<NoteIcon, readonly string[]>> = {
  led: ["M5 10.5V7a3 3 0 0 1 6 0v3.5", "M3.8 10.5h8.4", "M6.4 10.5v3.7M9.6 10.5v3.7", "M12.4 3.4l1.3-1.3M13 6h1.6"],
  button: ["M2.5 7.5h11V13h-11z", "M5.5 7.5v-3h5v3", "M8 1v1.4"],
  serial: ["M2 5.5h10.5M10 3l2.5 2.5L10 8", "M14 10.5H3.5M6 8l-2.5 2.5L6 13"],
  debug: ["M4.8 4.8h6.4v6.4H4.8z", "M6.6 4.8V2M9.4 4.8V2M6.6 14v-2.8M9.4 14v-2.8M4.8 6.6H2M4.8 9.4H2M14 6.6h-2.8M14 9.4h-2.8"],
  crystal: ["M4 4v8M12 4v8", "M6.4 3.2h3.2v9.6H6.4z", "M1 8h3M12 8h3"],
  clock: ["M1 11.5h3v-7h4v7h4v-7h3"],
  "bridge-open": ["M6.6 3.4a4.6 4.6 0 0 0 0 9.2z", "M9.4 3.4a4.6 4.6 0 0 1 0 9.2z"],
  "bridge-closed": ["M6.6 3.4a4.6 4.6 0 0 0 0 9.2z", "M9.4 3.4a4.6 4.6 0 0 1 0 9.2z", "M4.4 8h7.2M5.4 6h5.2M5.4 10h5.2"],
  jumper: ["M3.5 2.5h9v7h-9z", "M6 9.5V14M10 9.5V14", "M6 5v2M10 5v2"],
  switch: ["M1.5 8H5l4-4h5.5", "M5 8l4 4h5.5"],
  usb: ["M8 14.5V2.5M6.4 4.6L8 2.3l1.6 2.3", "M8 11.5L4.4 9.6V7.4M8 9.6l3.6-1.9V6", "M3.4 5.6h2v1.8h-2zM10.6 4.2h2V6h-2z"],
  ethernet: ["M2 3h12v9.5h-3v-2.2H5v2.2H2z", "M5 3v3M8 3v3M11 3v3"],
  power: ["M9.2 1.5L3.6 9h3.9l-.9 5.5L12.4 7H8.5z"],
  limit: ["M2.3 12a5.9 5.9 0 1 1 11.4 0", "M8 11.5l2.8-4.8"],
  boot: ["M5 3l7.5 5L5 13z"],
  reset: ["M12.8 8.4a4.9 4.9 0 1 1-1.5-3.8", "M12.4 1.6v3.5H8.9"],
  info: ["M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12z", "M8 7.4v3.6M8 4.9v.4"],
};

export const icon = (name: NoteIcon): SVGSVGElement =>
  s("svg", { class: `icon is-${name}`, viewBox: "0 0 16 16", "aria-hidden": "true" }, PATHS[name].map((d) => s("path", { d })));
