import type { Child } from "./dom";
import { n, s } from "./dom";

/** 基板の部品を描く SVG の部品集。寸法は mm */

/** ST-LINK 部を切り離すための溝 */
export const mouseBites = (y: number): Child =>
  Array.from({ length: 13 }, (_, i) =>
    s("rect", { class: "bite", x: n(3 + i * 5.1), y: n(y - 0.45), width: 3.2, height: 0.9, rx: 0.45 }),
  );

export type ChipOptions = {
  readonly cx: number;
  readonly cy: number;
  readonly size: number;
  /** 1 辺のリードの数。BGA のように外から見えないものは 0 */
  readonly leads: number;
  readonly leadLength?: number;
  readonly text?: readonly string[];
  readonly role: "stlink" | "target";
};

export const chip = ({ cx, cy, size, leads, leadLength = 0.9, text = [], role }: ChipOptions): Child => {
  const half = size / 2;
  const pitch = size / (leads + 1);
  const width = Math.min(0.24, pitch * 0.6);
  const lead = (i: number, side: number): Child => {
    const t = -half + pitch * (i + 1) - width / 2;
    const [x, y, w, h] =
      side === 0
        ? [t, -half - leadLength, width, leadLength]
        : side === 1
          ? [half, t, leadLength, width]
          : side === 2
            ? [t, half, width, leadLength]
            : [-half - leadLength, t, leadLength, width];
    return s("rect", { class: "lead", x: n(x), y: n(y), width: n(w), height: n(h) });
  };
  return s(
    "g",
    { class: `chip is-${role}`, transform: `translate(${n(cx)} ${n(cy)})` },
    [0, 1, 2, 3].flatMap((side) => Array.from({ length: leads }, (_, i) => lead(i, side))),
    s("rect", { class: "chip-body", x: -half, y: -half, width: size, height: size, rx: 0.3 }),
    s("circle", { class: "chip-dot", cx: n(-half + 1.1), cy: n(-half + 1.1), r: 0.45 }),
    text.map((line, i) =>
      s(
        "text",
        { class: "chip-text", x: 0, y: n((i - (text.length - 1) / 2) * 1.6 + 0.5), "text-anchor": "middle" },
        line,
      ),
    ),
  );
};

/** 上の端から差し込む USB コネクタ */
export const usbTop = (cx: number): Child => [
  s("rect", { class: "usb", x: cx - 4.4, y: -1.6, width: 8.8, height: 6.4, rx: 0.5 }),
  s("rect", { class: "usb-mouth", x: cx - 3, y: -1.6, width: 6, height: 1.6 }),
];

export const silk = (text: string, x: number, y: number, anchor: "start" | "middle" | "end", small = false): Child =>
  s("text", { class: small ? "silk silk-small" : "silk", x: n(x), y: n(y), "text-anchor": anchor }, text);
