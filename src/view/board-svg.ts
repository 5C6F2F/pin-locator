import { FIXED_NETS, type FixedNet, type LocationKey, type Net, type Side } from "../data/board";
import {
  ARDUINO_X,
  BOARD,
  LOCATIONS,
  MORPHO_ROWS,
  PITCH,
  rowY,
  viewX,
  type Column,
  type Location,
} from "../domain/locations";
import { targetKey, type Target } from "../domain/search";
import type { CountFrom, Face } from "../domain/state";
import { n, s, type Child } from "./dom";

export type BoardView = {
  readonly face: Face;
  readonly countFrom: CountFrom;
  readonly marks: ReadonlyMap<LocationKey, string | null>;
  readonly selected: ReadonlySet<LocationKey>;
  readonly selectedTarget: Target | null;
  readonly animateCount: boolean;
  readonly onToggle: (location: Location) => void;
  readonly onToggleTarget: (target: Target) => void;
};

/* ---------- レイアウト（mm） ---------- */

export const VIEWBOX = { x: -44.5, y: -4, width: 159, height: 93 } as const;

/** 文字の大きさ（mm）。スマホでも読めるよう、ピンの間隔 2.54 mm に収まる範囲で大きめにする */
const FONT = {
  label: 2.35,
  labelSecondary: 1.85,
  labelNumber: 1.65,
  tickMorpho: 1.6,
  tickArduino: 1.5,
} as const;

/** 文字の縦の中心を行の中心に合わせるための、ベースラインのずれ（大文字と数字の高さの半分） */
const baseline = (font: number): number => font * 0.35;

const LABEL_MAX = 18;
const LABEL_CHIP_HEIGHT = 2.36;
const PIN = 0.9;

const GUTTER: Readonly<Record<Side, Readonly<Record<Column, number>>>> = {
  left: { outer: -24.8, inner: -5.4 },
  right: { inner: BOARD.width + 5.4, outer: BOARD.width + 24.8 },
};
const RULER_X: Readonly<Record<Side, number>> = { left: -2.3, right: BOARD.width + 2.3 };

const flip = (side: Side): Side => (side === "left" ? "right" : "left");
const viewSide = (side: Side, face: Face): Side => (face === "top" ? side : flip(side));
const vx = (x: number, face: Face): number => viewX(x, face);

/* ---------- ラベルの中身 ---------- */

const POWER_NETS: ReadonlySet<FixedNet> = new Set([
  "VDD",
  "+3V3",
  "+5V",
  "U5V",
  "E5V",
  "VIN",
  "IOREF",
  "AVDD",
  "VBAT",
]);

export const netName = (net: Net): string => {
  switch (net.kind) {
    case "io":
      return net.pin;
    case "fixed":
      return net.net;
    case "nc":
      return "NC";
  }
};

const netTone = (net: Net): string => {
  switch (net.kind) {
    case "io":
      return "io";
    case "nc":
      return "nc";
    case "fixed":
      return POWER_NETS.has(net.net) ? "power" : net.net === "GND" || net.net === "AGND" ? "ground" : "control";
  }
};

export const countLabel = (loc: Location, from: CountFrom): string => {
  const unit = loc.unit === "row" ? "段目" : "番目";
  return from === "top" ? `上から${loc.fromTop}${unit}` : `下から${loc.fromBottom}${unit}`;
};

const tooltip = (loc: Location): string => {
  const name = netName(loc.net);
  const arduino = loc.arduinoName !== null && loc.arduinoName !== name ? `（${loc.arduinoName}）` : "";
  const fixed = loc.net.kind === "fixed" ? `\n${FIXED_NETS[loc.net.net].summary}` : "";
  const off = loc.disconnectedBy === null ? "" : `\n既定では未接続（${loc.disconnectedBy}）`;
  return `${name}${arduino}\n${loc.connector} の ${loc.number} 番ピン\n${countLabel(loc, "top")}・${countLabel(loc, "bottom")}${fixed}${off}`;
};

/** 文字数から幅をおおまかに見積もり、列に収まらないときだけ詰める */
const fitLength = (chars: number, font: number): number | null => {
  const estimate = chars * font * 0.5;
  return estimate > LABEL_MAX ? LABEL_MAX : null;
};

/* ---------- 基板そのもの ---------- */

const mouseBites = (y: number): Child =>
  Array.from({ length: 13 }, (_, i) =>
    s("rect", { class: "bite", x: n(3 + i * 5.1), y: n(y - 0.45), width: 3.2, height: 0.9, rx: 0.45 }),
  );

const lqfp = (cx: number, cy: number, size: number, leads: number, label: readonly string[], cls: string): Child => {
  const half = size / 2;
  const pitch = size / (leads + 1);
  const lead = (i: number, side: number): Child => {
    const t = -half + pitch * (i + 1);
    const [x, y, w, hgt] =
      side === 0
        ? [t - 0.12, -half - 0.9, 0.24, 0.9]
        : side === 1
          ? [half, t - 0.12, 0.9, 0.24]
          : side === 2
            ? [t - 0.12, half, 0.24, 0.9]
            : [-half - 0.9, t - 0.12, 0.9, 0.24];
    return s("rect", { class: "lead", x: n(x), y: n(y), width: n(w), height: n(hgt) });
  };
  return s(
    "g",
    { class: cls, transform: `translate(${n(cx)} ${n(cy)})` },
    [0, 1, 2, 3].flatMap((side) => Array.from({ length: leads }, (_, i) => lead(i, side))),
    s("rect", { class: "chip-body", x: -half, y: -half, width: size, height: size, rx: 0.3 }),
    s("circle", { class: "chip-dot", cx: n(-half + 1.1), cy: n(-half + 1.1), r: 0.45 }),
    label.map((line, i) =>
      s(
        "text",
        { class: "chip-text", x: 0, y: n((i - (label.length - 1) / 2) * 1.6 + 0.5), "text-anchor": "middle" },
        line,
      ),
    ),
  );
};

const STLINK_CX = 35;
const STLINK_SIZE = 6.2;

/** USB コネクタは、表から見て ST-LINK のチップの真上からチップ 1.5 個分ほど右にある */
const USB_CX = STLINK_CX + STLINK_SIZE * 1.5;

type BoardButton = {
  readonly cx: number;
  readonly cy: number;
  readonly cap: "user" | "reset";
  readonly label: string;
  readonly title: string;
  readonly target: Target;
};

/** 押すと、つながっているピンを選ぶ（UM1724 7.7 節: B1 は PC13、B2 は NRST） */
const BOARD_BUTTONS: readonly BoardButton[] = [
  { cx: 23.5, cy: 28.6, cap: "user", label: "B1 USER", title: "B1 USER（PC13）", target: { kind: "pin", pin: "PC13" } },
  { cx: 46.5, cy: 28.6, cap: "reset", label: "B2 RESET", title: "B2 RESET（NRST）", target: { kind: "fixed", net: "RESET" } },
];

const button = (b: BoardButton, view: BoardView): Child => {
  const selected = view.selectedTarget !== null && targetKey(view.selectedTarget) === targetKey(b.target);
  return s(
    "g",
    {
      class: `button${selected ? " is-selected" : ""}`,
      onclick: () => view.onToggleTarget(b.target),
    },
    s("title", {}, `${b.title}\n押すとつながっているピンを表示します`),
    s("rect", { class: "button-ring", x: n(b.cx - 3.7), y: n(b.cy - 3.7), width: 7.4, height: 7.4, rx: 1 }),
    s("rect", { class: "button-body", x: n(b.cx - 3), y: n(b.cy - 3), width: 6, height: 6, rx: 0.6 }),
    s("circle", { class: `button-cap is-${b.cap}`, cx: n(b.cx), cy: n(b.cy), r: 1.9 }),
    s("text", { class: "silk silk-small", x: n(b.cx), y: n(b.cy + 4.9), "text-anchor": "middle" }, b.label),
  );
};

const boardBase = (view: BoardView): Child => {
  const { face } = view;
  const outline = s("rect", {
    class: "pcb",
    x: 0,
    y: 0,
    width: BOARD.width,
    height: BOARD.height,
    rx: 2.4,
  });
  const separation = s("g", { class: "separation" }, mouseBites(23.6));
  if (face === "bottom") {
    return [
      outline,
      separation,
      // 向きの手がかりとして、表側にある USB コネクタの位置を点線で示す
      s("rect", { class: "ghost", x: n(vx(USB_CX, face) - 4.4), y: -1.6, width: 8.8, height: 6.4, rx: 0.5 }),
      s("text", { class: "silk silk-small", x: n(vx(USB_CX, face)), y: 7.6, "text-anchor": "middle" }, "USB（表側）"),
      s("text", { class: "silk silk-watermark", x: BOARD.width / 2, y: 56, "text-anchor": "middle" }, "裏面"),
      s(
        "text",
        { class: "silk silk-small", x: BOARD.width / 2, y: 60.5, "text-anchor": "middle" },
        "左右が反転しています",
      ),
    ];
  }
  return [
    outline,
    separation,
    // ST-LINK 部
    s("rect", { class: "usb", x: USB_CX - 4.4, y: -1.6, width: 8.8, height: 6.4, rx: 0.5 }),
    s("rect", { class: "usb-mouth", x: USB_CX - 3, y: -1.6, width: 6, height: 1.6 }),
    s("text", { class: "silk silk-small", x: USB_CX, y: 7.6, "text-anchor": "middle" }, "USB"),
    lqfp(STLINK_CX, 15.2, STLINK_SIZE, 9, [], "chip is-stlink"),
    s("text", { class: "silk", x: 47.2, y: 16, "text-anchor": "start" }, "ST-LINK"),
    // ターゲット部
    BOARD_BUTTONS.map((b) => button(b, view)),
    lqfp(35, 55, 10, 16, ["STM32", "F446RET6"], "chip is-target"),
  ];
};

/* ---------- コネクタ ---------- */

const morphoBody = (side: Side, face: Face): Child => {
  const xs = [vx(side === "left" ? 2.9 : BOARD.width - 2.9, face), vx(side === "left" ? 2.9 + PITCH : BOARD.width - 2.9 - PITCH, face)];
  const x0 = Math.min(...xs) - PITCH / 2;
  return s("rect", {
    class: face === "top" ? "header is-male" : "header-footprint",
    x: n(x0),
    y: n(rowY(1) - PITCH / 2),
    width: n(PITCH * 2),
    height: n(PITCH * MORPHO_ROWS),
    rx: 0.3,
  });
};

const arduinoBody = (locs: readonly Location[], face: Face): Child => {
  const ys = locs.map((l) => l.y);
  const [first] = locs;
  if (first === undefined) return null;
  const x = vx(first.x, face);
  return s("rect", {
    class: face === "top" ? "header is-female" : "header-footprint",
    x: n(x - PITCH / 2),
    y: n(Math.min(...ys) - PITCH / 2),
    width: n(PITCH),
    height: n(Math.max(...ys) - Math.min(...ys) + PITCH),
    rx: 0.3,
  });
};

const byConnector = (id: Location["connector"]): readonly Location[] => LOCATIONS.filter((l) => l.connector === id);

const connectorTitle = (text: string, x: number, y: number, anchor: string): Child =>
  s("text", { class: "silk silk-connector", x: n(x), y: n(y), "text-anchor": anchor }, text);

const connectors = (face: Face): Child => {
  const morpho = (["left", "right"] as const).map((side) => morphoBody(side, face));
  const arduino = (["CN6", "CN8", "CN5", "CN9"] as const).map((id) => arduinoBody(byConnector(id), face));
  const titles = [
    connectorTitle("CN7", vx(4.17, face), rowY(1) - 2.4, "middle"),
    connectorTitle("CN10", vx(BOARD.width - 4.17, face), rowY(1) - 2.4, "middle"),
    connectorTitle("CN6", vx(ARDUINO_X.left, face), rowY(5) - 2.4, "middle"),
    // CN6 と取り違えないよう、CN8 と CN9 の名前は下端に置く
    connectorTitle("CN8", vx(ARDUINO_X.left, face), rowY(MORPHO_ROWS) + 2.75, "middle"),
    connectorTitle("CN5", vx(ARDUINO_X.right, face), rowY(1.4) - 2.4, "middle"),
    connectorTitle("CN9", vx(ARDUINO_X.right, face), rowY(MORPHO_ROWS) + 2.75, "middle"),
  ];
  return [morpho, arduino, titles];
};

/* ---------- ピン ---------- */

const pinShape = (loc: Location, face: Face): Child => {
  const x = vx(loc.x, face);
  const square = loc.number === 1;
  if (face === "bottom") {
    return s("g", {}, [
      square
        ? s("rect", { class: "pad", x: n(x - 0.85), y: n(loc.y - 0.85), width: 1.7, height: 1.7, rx: 0.15 })
        : s("circle", { class: "pad", cx: n(x), cy: n(loc.y), r: 0.85 }),
      loc.kind === "morpho"
        ? s("rect", { class: "pin", x: n(x - PIN / 2), y: n(loc.y - PIN / 2), width: PIN, height: PIN })
        : s("circle", { class: "solder", cx: n(x), cy: n(loc.y), r: 0.45 }),
    ]);
  }
  return loc.kind === "morpho"
    ? s("rect", { class: "pin", x: n(x - PIN / 2), y: n(loc.y - PIN / 2), width: PIN, height: PIN })
    : s("rect", { class: "socket", x: n(x - 0.55), y: n(loc.y - 0.55), width: 1.1, height: 1.1 });
};

const pins = (view: BoardView): Child =>
  LOCATIONS.map((loc) => {
    const marked = view.marks.has(loc.key);
    const selected = view.selected.has(loc.key);
    const x = vx(loc.x, view.face);
    return s(
      "g",
      {
        class: [
          "pin-site",
          `tone-${netTone(loc.net)}`,
          marked ? "is-hit" : "",
          selected ? "is-selected" : "",
          loc.disconnectedBy !== null ? "is-open" : "",
        ].join(" "),
        "data-key": loc.key,
        onclick: () => view.onToggle(loc),
      },
      s("title", {}, tooltip(loc)),
      s("circle", { class: "pin-halo", cx: n(x), cy: n(loc.y), r: 1.55 }),
      pinShape(loc, view.face),
      s("rect", {
        class: "pin-hitbox",
        x: n(x - PITCH / 2),
        y: n(loc.y - PITCH / 2),
        width: PITCH,
        height: PITCH,
      }),
    );
  });

/* ---------- 基板の外のラベル ---------- */

type LabelText = { readonly primary: string; readonly secondary: string | null; readonly number: string };

/** 信号名で絞り込んだときは信号名を主に、ピン名を副に出す */
const labelText = (loc: Location, mark: string | null | undefined): LabelText => {
  const name = netName(loc.net);
  return mark === undefined || mark === null
    ? { primary: name, secondary: null, number: String(loc.number) }
    : { primary: mark, secondary: name, number: String(loc.number) };
};

const gutterLabel = (loc: Location, view: BoardView): Child => {
  const side = viewSide(loc.side, view.face);
  const column = loc.column ?? "inner";
  const x = GUTTER[side][column];
  const { primary, secondary, number } = labelText(loc, view.marks.get(loc.key));
  const marked = view.marks.has(loc.key);
  const selected = view.selected.has(loc.key);
  // 主の名前を基板側（段数の目盛りの隣）に、ピン番号を外側に置く
  const parts =
    side === "left"
      ? [
          s("tspan", { class: "label-number", "font-size": FONT.labelNumber }, number),
          secondary === null
            ? null
            : s("tspan", { class: "label-secondary", "font-size": FONT.labelSecondary, dx: 0.8 }, secondary),
          s("tspan", { class: "label-primary", "font-size": FONT.label, dx: 0.8 }, primary),
        ]
      : [
          s("tspan", { class: "label-primary", "font-size": FONT.label }, primary),
          secondary === null
            ? null
            : s("tspan", { class: "label-secondary", "font-size": FONT.labelSecondary, dx: 0.8 }, secondary),
          s("tspan", { class: "label-number", "font-size": FONT.labelNumber, dx: 0.8 }, number),
        ];
  const chars = primary.length + (secondary?.length ?? 0) + number.length + 2;
  const fit = fitLength(chars, FONT.label);
  const width = Math.min(chars * FONT.label * 0.5, LABEL_MAX) + 1.2;
  return s(
    "g",
    {
      class: [
        "gutter-label",
        `tone-${netTone(loc.net)}`,
        marked ? "is-hit" : "",
        selected ? "is-selected" : "",
        loc.disconnectedBy !== null ? "is-open" : "",
      ].join(" "),
      "data-key": loc.key,
      onclick: () => view.onToggle(loc),
    },
    s("title", {}, tooltip(loc)),
    s("rect", {
      class: "label-chip",
      x: n(side === "left" ? x - width + 0.6 : x - 0.6),
      y: n(loc.y - LABEL_CHIP_HEIGHT / 2),
      width: n(width),
      height: LABEL_CHIP_HEIGHT,
      rx: 0.5,
    }),
    s(
      "text",
      {
        class: "label-text",
        "font-size": FONT.label,
        x: n(x),
        y: n(loc.y + baseline(FONT.label)),
        "text-anchor": side === "left" ? "end" : "start",
        ...(fit === null ? {} : { textLength: n(fit), lengthAdjust: "spacingAndGlyphs" }),
      },
      parts,
    ),
  );
};

const columnHeaders = (face: Face): Child =>
  (["left", "right"] as const).flatMap((physical) => {
    const side = viewSide(physical, face);
    const id = physical === "left" ? "CN7" : "CN10";
    const y = rowY(1) - 3.4;
    const anchor = side === "left" ? "end" : "start";
    return [
      s("text", { class: "gutter-title", x: GUTTER[side].outer, y: n(y - 2.6), "text-anchor": anchor }, id),
      s("text", { class: "gutter-head", x: GUTTER[side].outer, y: n(y), "text-anchor": anchor }, "外側の列"),
      s("text", { class: "gutter-head", x: GUTTER[side].inner, y: n(y), "text-anchor": anchor }, "内側の列"),
    ];
  });

/* ---------- 段数の目盛り ---------- */

/** 選んだ位置まで数え上げる目盛りの番号（1始まり）。数える向きの端から順に並ぶ */
const countedSteps = (target: number, from: CountFrom, total: number): ReadonlyMap<number, number> =>
  new Map(
    Array.from({ length: target }, (_, i) => {
      const step = i + 1;
      const position = from === "top" ? step : total + 1 - step;
      return [position, i] as const;
    }),
  );

type TickStyle = { readonly font: number; readonly pillWidth: number; readonly pillHeight: number };

const TICK_MORPHO: TickStyle = { font: FONT.tickMorpho, pillWidth: 2.9, pillHeight: 2.3 };
/** Arduino の目盛りはモルフォのヘッダーとの間が狭いので小さめにする */
const TICK_ARDUINO: TickStyle = { font: FONT.tickArduino, pillWidth: 2.4, pillHeight: 2 };

const rulerTick = (
  x: number,
  y: number,
  label: number,
  order: number | undefined,
  isTarget: boolean,
  animate: boolean,
  style: TickStyle,
): Child =>
  s(
    "g",
    {
      class: ["tick", order !== undefined ? "is-counted" : "", isTarget ? "is-target" : "", animate ? "is-animated" : ""]
        .filter((c) => c !== "")
        .join(" "),
      "--order": order ?? null,
    },
    isTarget
      ? s("rect", {
          class: "tick-pill",
          x: n(x - style.pillWidth / 2),
          y: n(y - style.pillHeight / 2),
          width: style.pillWidth,
          height: style.pillHeight,
          rx: n(style.pillHeight / 2),
        })
      : null,
    s(
      "text",
      { class: "tick-text", "font-size": style.font, x: n(x), y: n(y + baseline(style.font)), "text-anchor": "middle" },
      String(label),
    ),
  );

const morphoRuler = (physical: Side, view: BoardView): Child => {
  const side = viewSide(physical, view.face);
  const x = RULER_X[side];
  const id = physical === "left" ? "CN7" : "CN10";
  const target = LOCATIONS.find((l) => l.connector === id && view.selected.has(l.key));
  const targetRow = target === undefined ? null : target.fromTop;
  const steps =
    targetRow === null
      ? new Map<number, number>()
      : countedSteps(view.countFrom === "top" ? targetRow : MORPHO_ROWS + 1 - targetRow, view.countFrom, MORPHO_ROWS);
  return s(
    "g",
    { class: "ruler" },
    s("rect", {
      class: "ruler-band",
      x: n(x - 1.55),
      y: n(rowY(1) - 1.7),
      width: 3.1,
      height: n(rowY(MORPHO_ROWS) - rowY(1) + 3.4),
      rx: 1.55,
    }),
    Array.from({ length: MORPHO_ROWS }, (_, i) => {
      const row = i + 1;
      const label = view.countFrom === "top" ? row : MORPHO_ROWS + 1 - row;
      return rulerTick(x, rowY(row), label, steps.get(row), row === targetRow, view.animateCount, TICK_MORPHO);
    }),
  );
};

const arduinoRuler = (id: "CN5" | "CN6" | "CN8" | "CN9", view: BoardView): Child => {
  const locs = byConnector(id);
  const [first] = locs;
  if (first === undefined) return null;
  const side = viewSide(first.side, view.face);
  const x = vx(first.x, view.face) + (side === "left" ? -2.75 : 2.75);
  const total = locs.length;
  const target = locs.find((l) => view.selected.has(l.key));
  const steps =
    target === undefined
      ? new Map<number, number>()
      : countedSteps(view.countFrom === "top" ? target.fromTop : target.fromBottom, view.countFrom, total);
  return s(
    "g",
    { class: "ruler is-arduino" },
    locs.map((l) => {
      const label = view.countFrom === "top" ? l.fromTop : l.fromBottom;
      return rulerTick(x, l.y, label, steps.get(l.fromTop), l === target, view.animateCount, TICK_ARDUINO);
    }),
  );
};

/* ---------- 基板上のラベル（Arduino の呼び名） ---------- */

const arduinoLabels = (view: BoardView): Child =>
  LOCATIONS.filter((l) => l.kind === "arduino").map((l) => {
    const side = viewSide(l.side, view.face);
    const x = vx(l.x, view.face) + (side === "left" ? 2 : -2);
    return s(
      "g",
      {
        class: [
          "arduino-label",
          `tone-${netTone(l.net)}`,
          view.marks.has(l.key) ? "is-hit" : "",
          view.selected.has(l.key) ? "is-selected" : "",
        ].join(" "),
        onclick: () => view.onToggle(l),
      },
      s("title", {}, tooltip(l)),
      s(
        "text",
        { class: "silk silk-arduino", x: n(x), y: n(l.y + 0.62), "text-anchor": side === "left" ? "start" : "end" },
        l.arduinoName ?? "",
      ),
    );
  });

/* ---------- 選んだピンへの引き出し線 ---------- */

const leaders = (view: BoardView): Child =>
  LOCATIONS.filter((l) => l.kind === "morpho" && view.selected.has(l.key)).map((l) => {
    const side = viewSide(l.side, view.face);
    const from = GUTTER[side][l.column ?? "inner"] + (side === "left" ? 0.9 : -0.9);
    const to = vx(l.x, view.face) + (side === "left" ? -1.6 : 1.6);
    return s("line", { class: "leader", x1: n(from), y1: n(l.y), x2: n(to), y2: n(l.y) });
  });

/* ---------- 凡例 ---------- */

type LegendEntry = { readonly sample: string; readonly tone: string; readonly open: boolean; readonly text: string };

const LEGEND: readonly LegendEntry[] = [
  { sample: "+5V", tone: "power", open: false, text: "電源" },
  { sample: "GND", tone: "ground", open: false, text: "グラウンド" },
  { sample: "NC", tone: "nc", open: false, text: "未接続" },
  { sample: "PA2", tone: "io", open: true, text: "出荷時のソルダーブリッジでは、ここに信号が来ていない" },
];

const LEGEND_SAMPLE_FONT = 2;
const LEGEND_TEXT_FONT = 1.6;

const legend = (): Child => {
  const y = BOARD.height + 4.4;
  // 見本の幅は英数字で 1 文字 0.55 字分、説明は日本語で 1 文字 1 字分と見積もって左から並べる
  const placed = LEGEND.reduce<{ readonly x: number; readonly items: readonly Child[] }>(
    (acc, entry) => {
      const textX = acc.x + entry.sample.length * LEGEND_SAMPLE_FONT * 0.55 + 1.2;
      const item = s(
        "g",
        { class: `legend-item tone-${entry.tone}${entry.open ? " is-open" : ""}` },
        s(
          "text",
          { class: "label-text legend-sample", "font-size": LEGEND_SAMPLE_FONT, x: n(acc.x), y: n(y) },
          s("tspan", { class: "label-primary" }, entry.sample),
        ),
        s("text", { class: "legend-text", "font-size": LEGEND_TEXT_FONT, x: n(textX), y: n(y) }, entry.text),
      );
      return { x: textX + entry.text.length * LEGEND_TEXT_FONT + 4, items: [...acc.items, item] };
    },
    { x: VIEWBOX.x + 2, items: [] },
  );
  return s("g", { class: "legend" }, placed.items);
};

/* ---------- 入口 ---------- */

export const renderBoard = (view: BoardView): SVGSVGElement => {
  const hasMarks = view.marks.size > 0;
  return s(
    "svg",
    {
      class: ["board", `face-${view.face}`, hasMarks ? "has-marks" : "", view.selected.size > 0 ? "has-selection" : ""]
        .filter((c) => c !== "")
        .join(" "),
      viewBox: `${VIEWBOX.x} ${VIEWBOX.y} ${VIEWBOX.width} ${VIEWBOX.height}`,
      role: "img",
      "aria-label": `NUCLEO-F446RE の${view.face === "top" ? "表面" : "裏面"}。モルフォコネクタ CN7・CN10 と Arduino コネクタ CN5・CN6・CN8・CN9 のピン配置`,
    },
    s("g", { class: "layer-board" }, boardBase(view), connectors(view.face)),
    s("g", { class: "layer-leaders" }, leaders(view)),
    s("g", { class: "layer-pins" }, pins(view)),
    s(
      "g",
      { class: "layer-rulers" },
      morphoRuler("left", view),
      morphoRuler("right", view),
      (["CN6", "CN8", "CN5", "CN9"] as const).map((id) => arduinoRuler(id, view)),
    ),
    s("g", { class: "layer-arduino" }, arduinoLabels(view)),
    s(
      "g",
      { class: "layer-gutters" },
      columnHeaders(view.face),
      LOCATIONS.filter((l) => l.kind === "morpho").map((l) => gutterLabel(l, view)),
    ),
    legend(),
  );
};
