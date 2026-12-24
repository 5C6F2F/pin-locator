import { chip, mouseBites, rj45, silk, usbBottom, usbTop, type ChipOptions } from "../view/parts";
import { PITCH, type BoardLayout } from "./layout";

/**
 * Nucleo-144（MB1137、MB1364）。寸法は UM1974 と UM2407 の機械図面に合わせる。
 * Zio コネクタの外側の列は、Arduino Uno のシールドがそのまま挿さる位置にある。
 */
const WIDTH = 70;
const HEIGHT = 133.34;
const ROW1_Y = 31.74;

const MORPHO = { outer: 3.25, inner: 3.25 + PITCH } as const;
const ZIO = { outer: 10.87, inner: 10.87 + PITCH } as const;
/** 2 列分の呼び名を、コネクタの基板内側に並べる。右の内側の列は、AGND がマイコンのリードに触れないように寄せる */
const NAME_LEFT = { outer: 15.2, inner: 20.2 } as const;
const NAME_RIGHT = { outer: 15.2, inner: 19.5 } as const;

const USB_CX = 48.9;

const mirror = ({ outer, inner }: { readonly outer: number; readonly inner: number }) => ({
  outer: WIDTH - outer,
  inner: WIDTH - inner,
});
const y = (row: number): number => ROW1_Y + (row - 1) * PITCH;

const TITLE_ABOVE = 2.4;
const TITLE_BELOW = 2.75;

export type Nucleo144Options = {
  readonly stlink: Pick<ChipOptions, "cx" | "cy" | "size" | "leads">;
  /** ST-LINK 部を切り離す溝の y。溝のないボードは null */
  readonly separationY: number | null;
};

export const nucleo144 = ({ stlink, separationY }: Nucleo144Options): BoardLayout => ({
  size: { width: WIDTH, height: HEIGHT },
  viewBox: { x: -44.5, y: -4, width: 159, height: 148.5 },
  rowOrigin: ROW1_Y,
  connectors: [
    {
      id: "CN11",
      side: "left",
      grid: { columns: 2, odd: "outer", x: MORPHO },
      rowOffset: 0,
      body: "holes",
      title: { x: (MORPHO.outer + MORPHO.inner) / 2, y: y(1) - TITLE_ABOVE },
      ruler: { x: -2.3, size: "large" },
      gutter: true,
      nameX: null,
    },
    {
      id: "CN12",
      side: "right",
      grid: { columns: 2, odd: "inner", x: mirror(MORPHO) },
      rowOffset: 0,
      body: "holes",
      title: { x: WIDTH - (MORPHO.outer + MORPHO.inner) / 2, y: y(1) - TITLE_ABOVE },
      ruler: { x: WIDTH + 2.3, size: "large" },
      gutter: true,
      nameX: null,
    },
    {
      id: "CN8",
      side: "left",
      grid: { columns: 2, odd: "outer", x: ZIO },
      rowOffset: 4,
      body: "female",
      title: { x: (ZIO.outer + ZIO.inner) / 2, y: y(5) - TITLE_ABOVE },
      ruler: { x: ZIO.outer - 2.45, size: "small" },
      gutter: false,
      nameX: NAME_LEFT,
    },
    {
      id: "CN9",
      side: "left",
      grid: { columns: 2, odd: "outer", x: ZIO },
      rowOffset: 13,
      body: "female",
      title: { x: (ZIO.outer + ZIO.inner) / 2, y: y(28) + TITLE_BELOW },
      ruler: { x: ZIO.outer - 2.45, size: "small" },
      gutter: false,
      nameX: NAME_LEFT,
    },
    {
      // D7 と D8 の間が 160 mil 空く Arduino の配置に合わせて 0.6 段ずれる
      id: "CN7",
      side: "right",
      grid: { columns: 2, odd: "inner", x: mirror(ZIO) },
      rowOffset: 0.4,
      body: "female",
      title: { x: WIDTH - (ZIO.outer + ZIO.inner) / 2, y: y(1.4) - TITLE_ABOVE },
      ruler: { x: WIDTH - ZIO.outer + 2.45, size: "small" },
      gutter: false,
      nameX: mirror(NAME_RIGHT),
    },
    {
      id: "CN10",
      side: "right",
      grid: { columns: 2, odd: "inner", x: mirror(ZIO) },
      rowOffset: 11,
      body: "female",
      title: { x: WIDTH - (ZIO.outer + ZIO.inner) / 2, y: y(28) + TITLE_BELOW },
      ruler: { x: WIDTH - ZIO.outer + 2.45, size: "small" },
      gutter: false,
      nameX: mirror(NAME_RIGHT),
    },
  ],
  nameFont: 1.8,
  legendY: HEIGHT + 8.4,
  usbX: USB_CX,
  watermark: { y: 80, size: 7, noteSize: 1.5, note: ["左右が反転しています"] },
  minScale: { wide: 5.66, narrow: 6.79 },
  zoomable: true,
  drawSlots: () => (separationY === null ? null : mouseBites(separationY)),
  drawParts: (kit) => [
    usbTop(USB_CX),
    silk("USB", USB_CX, 7.6, "middle", true),
    chip({ ...stlink, role: "stlink" }),
    silk("ST-LINK", stlink.cx - stlink.size / 2 - 2, stlink.cy + 0.6, "end"),
    chip({ cx: 35, cy: 62.1, size: 20, leads: 36, text: kit.marking, textSize: 2.1, role: "target" }),
    kit.control("B1", 7.75, 126.4),
    kit.control("B2", 62.3, 126.4),
    kit.port("CN13", { x: 15.8, y: HEIGHT - 8, width: 10, height: 10.2 }, [
      usbBottom(20.8, HEIGHT),
      silk("USB OTG", 20.8, HEIGHT - 5.6, "middle", true),
    ]),
    kit.port("CN14", { x: 34.9, y: 119.5, width: 18.6, height: 18.9 }, [
      rj45(44.2, 122.6, 137.4),
      silk("Ethernet", 44.2, 121.6, "middle", true),
    ]),
  ],
});
