import { chip, mouseBites, silk, usbTop } from "../view/parts";
import { PITCH, type BoardLayout } from "./layout";

/** Nucleo-64（MB1136）。寸法は UM1724 の図に合わせる */
const WIDTH = 70;
const HEIGHT = 82.5;
const ROW1_Y = 33.3;
const LAST_ROW = 19;

const MORPHO_OUTER = 2.9;
const ARDUINO_LEFT = 10.87;
const ARDUINO_RIGHT = 59.13;

const STLINK_CX = 35;
const STLINK_SIZE = 6.2;
/** USB コネクタは、表から見て ST-LINK のチップの真上からチップ 1.5 個分ほど右にある */
const USB_CX = STLINK_CX + STLINK_SIZE * 1.5;

const y = (row: number): number => ROW1_Y + (row - 1) * PITCH;
/** CN6 や CN10 と取り違えないよう、CN8 と CN9 の名前は下端に置く */
const TITLE_BELOW = y(LAST_ROW) + 2.75;

export const NUCLEO_64: BoardLayout = {
  size: { width: WIDTH, height: HEIGHT },
  viewBox: { x: -44.5, y: -4, width: 159, height: 93 },
  rowOrigin: ROW1_Y,
  connectors: [
    {
      id: "CN7",
      side: "left",
      grid: { columns: 2, odd: "outer", x: { outer: MORPHO_OUTER, inner: MORPHO_OUTER + PITCH } },
      rowOffset: 0,
      body: "male",
      title: { x: 4.17, y: y(1) - 2.4 },
      ruler: { x: -2.3, size: "large" },
      gutter: true,
      nameX: null,
    },
    {
      id: "CN10",
      side: "right",
      grid: { columns: 2, odd: "inner", x: { outer: WIDTH - MORPHO_OUTER, inner: WIDTH - MORPHO_OUTER - PITCH } },
      rowOffset: 0,
      body: "male",
      title: { x: WIDTH - 4.17, y: y(1) - 2.4 },
      ruler: { x: WIDTH + 2.3, size: "large" },
      gutter: true,
      nameX: null,
    },
    {
      id: "CN6",
      side: "left",
      grid: { columns: 1, pin1At: "top", x: ARDUINO_LEFT },
      rowOffset: 4,
      body: "female",
      title: { x: ARDUINO_LEFT, y: y(5) - 2.4 },
      ruler: { x: ARDUINO_LEFT - 2.75, size: "small" },
      gutter: false,
      nameX: { outer: ARDUINO_LEFT + 2, inner: ARDUINO_LEFT + 2 },
    },
    {
      id: "CN8",
      side: "left",
      grid: { columns: 1, pin1At: "top", x: ARDUINO_LEFT },
      rowOffset: 13,
      body: "female",
      title: { x: ARDUINO_LEFT, y: TITLE_BELOW },
      ruler: { x: ARDUINO_LEFT - 2.75, size: "small" },
      gutter: false,
      nameX: { outer: ARDUINO_LEFT + 2, inner: ARDUINO_LEFT + 2 },
    },
    {
      // D7 と D8 の間が 160 mil 空く Arduino の配置に合わせて 0.6 段ずれる（UM1724 Figure 24）
      id: "CN5",
      side: "right",
      grid: { columns: 1, pin1At: "bottom", x: ARDUINO_RIGHT },
      rowOffset: 0.4,
      body: "female",
      title: { x: ARDUINO_RIGHT, y: y(1.4) - 2.4 },
      ruler: { x: ARDUINO_RIGHT + 2.75, size: "small" },
      gutter: false,
      nameX: { outer: ARDUINO_RIGHT - 2, inner: ARDUINO_RIGHT - 2 },
    },
    {
      id: "CN9",
      side: "right",
      grid: { columns: 1, pin1At: "bottom", x: ARDUINO_RIGHT },
      rowOffset: 11,
      body: "female",
      title: { x: ARDUINO_RIGHT, y: TITLE_BELOW },
      ruler: { x: ARDUINO_RIGHT + 2.75, size: "small" },
      gutter: false,
      nameX: { outer: ARDUINO_RIGHT - 2, inner: ARDUINO_RIGHT - 2 },
    },
  ],
  nameFont: 1.75,
  legendY: HEIGHT + 4.4,
  usbX: USB_CX,
  watermark: { y: 56, size: 7, noteSize: 1.5, note: ["左右が反転しています"] },
  minScale: { wide: 5.66, narrow: 6.79 },
  zoomable: false,
  drawSlots: () => mouseBites(23.6),
  drawParts: (kit) => [
    usbTop(USB_CX),
    silk("USB", USB_CX, 7.6, "middle", true),
    chip({ cx: STLINK_CX, cy: 15.2, size: STLINK_SIZE, leads: 9, role: "stlink" }),
    silk("ST-LINK", 47.2, 16, "start"),
    kit.control("B1", 23.5, 28.6),
    kit.control("B2", 46.5, 28.6),
    chip({ cx: 35, cy: 55, size: 10, leads: 16, text: kit.marking, role: "target" }),
  ],
};
