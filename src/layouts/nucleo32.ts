import { chip, silk, usbTop } from "../view/parts";
import type { BoardLayout } from "./layout";

/** Nucleo-32（MB1430）。寸法は UM2397 の機械図面に合わせる */
const WIDTH = 18.542;
const HEIGHT = 50.292;
const ROW1_Y = 8.87;

const PIN = 1.65;
const NAME = PIN + 1.95;
const RULER = -2.3;
const CENTER = 9.44;
const USB_CX = 9.3;

const TITLE_Y = ROW1_Y - 2.2;

export const NUCLEO_32: BoardLayout = {
  size: { width: WIDTH, height: HEIGHT },
  viewBox: { x: -27.2, y: -4, width: 73, height: 62 },
  rowOrigin: ROW1_Y,
  connectors: [
    {
      id: "CN4",
      side: "left",
      grid: { columns: 1, pin1At: "top", x: PIN },
      rowOffset: 0,
      body: "male",
      title: { x: PIN + 0.4, y: TITLE_Y },
      ruler: { x: RULER, size: "large" },
      gutter: true,
      nameX: { outer: NAME, inner: NAME },
    },
    {
      id: "CN3",
      side: "right",
      grid: { columns: 1, pin1At: "top", x: WIDTH - PIN },
      rowOffset: 0,
      body: "male",
      title: { x: WIDTH - PIN - 0.4, y: TITLE_Y },
      ruler: { x: WIDTH - RULER, size: "large" },
      gutter: true,
      nameX: { outer: WIDTH - NAME, inner: WIDTH - NAME },
    },
  ],
  nameFont: 1.15,
  legendY: HEIGHT + 4.4,
  usbX: USB_CX,
  watermark: { y: 27, size: 3.4, noteSize: 1, note: ["左右が反転", "しています"] },
  minScale: { wide: 7.5, narrow: 5.1 },
  zoomable: false,
  drawSlots: () => null,
  drawParts: (kit) => [
    usbTop(USB_CX),
    silk("USB", USB_CX, 7, "middle", true),
    chip({ cx: CENTER, cy: 35.1, size: 7, leads: 8, leadLength: 0.5, text: kit.marking, role: "target" }),
    kit.control("B1", CENTER - 2.6, 47.6, { size: 3.2, label: "right" }),
  ],
};
