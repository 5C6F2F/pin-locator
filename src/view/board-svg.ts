import type { Control, LocationKey, Net, Port, Target } from "../data/board";
import { targetKey, type BoardModel } from "../domain/board-model";
import { geometryOf, rowCount, type Location } from "../domain/locations";
import { isQuery, type CountFrom } from "../domain/state";
import {
  PITCH,
  gutterX,
  rowY,
  viewX,
  type Area,
  type BoardLayout,
  type ConnectorGeometry,
  type ControlLook,
  type Face,
  type Side,
} from "../layouts/layout";
import { n, s, type Child } from "./dom";
import { silk } from "./parts";

export type BoardView = {
  readonly model: BoardModel;
  readonly face: Face;
  readonly countFrom: CountFrom;
  readonly query: string;
  readonly marks: ReadonlyMap<LocationKey, string | null>;
  readonly selected: ReadonlySet<LocationKey>;
  readonly selectedTarget: Target | null;
  readonly animateCount: boolean;
  readonly onToggle: (location: Location) => void;
  readonly onToggleTarget: (target: Target) => void;
  readonly onToggleQuery: (query: string) => void;
};

/* ---------- 文字と間隔（mm） ---------- */

/** 文字の大きさ（mm）。スマホでも読めるよう、ピンの間隔 2.54 mm に収まる範囲で大きめにする */
const FONT = {
  label: 2.35,
  labelSecondary: 1.85,
  labelNumber: 1.65,
  tickLarge: 1.6,
  tickSmall: 1.5,
} as const;

/** 文字の縦の中心を行の中心に合わせるための、ベースラインのずれ（大文字と数字の高さの半分） */
const baseline = (font: number): number => font * 0.35;

const LABEL_MAX = 18;
const LABEL_CHIP_HEIGHT = 2.36;
const PIN = 0.9;

const flip = (side: Side): Side => (side === "left" ? "right" : "left");
const viewSide = (side: Side, face: Face): Side => (face === "top" ? side : flip(side));

/** 表面の図での x を、いま見ている面での x にする */
const vx = (view: BoardView, x: number): number => viewX(view.model.board.layout, x, view.face);
const layoutOf = (view: BoardView): BoardLayout => view.model.board.layout;

/* ---------- ラベルの中身 ---------- */

export const netName = (net: Net): string => {
  switch (net.kind) {
    case "io":
      return [net.pin, ...(net.shared ?? [])].join("/");
    case "fixed":
      return net.net;
    case "nc":
      return "NC";
  }
};

const netTone = (model: BoardModel, net: Net): string =>
  net.kind === "fixed" ? (model.board.fixedNets[net.net]?.tone ?? "control") : net.kind;

export const countLabel = (loc: Location, from: CountFrom): string => {
  const unit = loc.unit === "row" ? "段目" : "番目";
  return from === "top" ? `上から${loc.fromTop}${unit}` : `下から${loc.fromBottom}${unit}`;
};

const tooltip = (model: BoardModel, loc: Location): string => {
  const name = netName(loc.net);
  const arduino = loc.arduinoName !== null && loc.arduinoName !== name ? `（${loc.arduinoName}）` : "";
  const fixed = loc.net.kind === "fixed" ? `\n${model.board.fixedNets[loc.net.net]?.summary ?? ""}` : "";
  const off = loc.disconnectedBy === null ? "" : `\n出荷時は未接続（${loc.disconnectedBy}）`;
  return `${name}${arduino}\n${loc.connector} の ${loc.number} 番ピン\n${countLabel(loc, "top")}・${countLabel(loc, "bottom")}${fixed}${off}`;
};

/** 文字数から幅をおおまかに見積もり、列に収まらないときだけ詰める */
const fitLength = (chars: number, font: number): number | null => {
  const estimate = chars * font * 0.5;
  return estimate > LABEL_MAX ? LABEL_MAX : null;
};

/* ---------- 基板そのもの ---------- */

/** 押すと、つながっているピンを選ぶ */
const BUTTON_LOOK: ControlLook = { size: 6, label: "below" };

const button = (b: Control, cx: number, cy: number, { size, label }: ControlLook, view: BoardView): Child => {
  const half = size / 2;
  const ring = half + size * 0.115;
  const selected = view.selectedTarget !== null && targetKey(view.selectedTarget) === targetKey(b.target);
  return s(
    "g",
    {
      class: `button${selected ? " is-selected" : ""}`,
      onclick: () => view.onToggleTarget(b.target),
    },
    s("title", {}, `${b.title}\n押すとつながっているピンを表示します`),
    s("rect", { class: "button-ring", x: n(cx - ring), y: n(cy - ring), width: n(ring * 2), height: n(ring * 2), rx: 1 }),
    s("rect", { class: "button-body", x: n(cx - half), y: n(cy - half), width: size, height: size, rx: n(size / 10) }),
    s("circle", { class: `button-cap is-${b.look}`, cx: n(cx), cy: n(cy), r: n(size * 0.317) }),
    label === "below"
      ? silk(b.label, cx, cy + half + 1.9, "middle", true)
      : silk(b.label, cx + ring + 0.5, cy + 0.53, "start", true),
  );
};

/** 押すと、つながっているピンをすべて光らせる */
const port = ({ title, query }: Port, area: Area, drawing: Child, view: BoardView): Child =>
  s(
    "g",
    {
      class: `button${isQuery(view, query) ? " is-selected" : ""}`,
      onclick: () => view.onToggleQuery(query),
    },
    s("title", {}, `${title}\n押すとつながっているピンを表示します`),
    drawing,
    s("rect", { class: "button-ring", x: n(area.x), y: n(area.y), width: n(area.width), height: n(area.height), rx: 1 }),
  );

const partOf = <T extends { readonly id: string }>(parts: readonly T[], id: string, boardName: string): T => {
  const part = parts.find((p) => p.id === id);
  if (part === undefined) throw new Error(`部品 ${id} が ${boardName} のデータにありません`);
  return part;
};

const boardBase = (view: BoardView): Child => {
  const { face, model } = view;
  const layout = layoutOf(view);
  const outline = s("rect", { class: "pcb", x: 0, y: 0, width: layout.size.width, height: layout.size.height, rx: 2.4 });
  const slots = s("g", { class: "separation" }, layout.drawSlots());
  const center = layout.size.width / 2;
  if (face === "bottom") {
    const usbX = vx(view, layout.usbX);
    const { watermark } = layout;
    return [
      outline,
      slots,
      // 向きの手がかりとして、表側にある USB コネクタの位置を点線で示す
      s("rect", { class: "ghost", x: n(usbX - 4.4), y: -1.6, width: 8.8, height: 6.4, rx: 0.5 }),
      s("text", { class: "silk silk-small", x: n(usbX), y: 7.6, "text-anchor": "middle" }, "USB（表側）"),
      s(
        "text",
        { class: "silk silk-watermark", x: center, y: watermark.y, "--size": `${watermark.size}px`, "text-anchor": "middle" },
        "裏面",
      ),
      watermark.note.map((line, i) =>
        s(
          "text",
          {
            class: "silk silk-note",
            x: center,
            y: n(watermark.y + watermark.size * 0.643 + i * watermark.noteSize * 1.4),
            "--size": `${watermark.noteSize}px`,
            "text-anchor": "middle",
          },
          line,
        ),
      ),
    ];
  }
  return [
    outline,
    slots,
    layout.drawParts({
      marking: model.board.mcu.marking,
      control: (id, cx, cy, look = BUTTON_LOOK) =>
        button(partOf(model.board.controls, id, model.board.name), cx, cy, look, view),
      port: (id, area, drawing) => port(partOf(model.board.ports, id, model.board.name), area, drawing, view),
    }),
  ];
};

/* ---------- コネクタ ---------- */

const locationsOn = (view: BoardView, geometry: ConnectorGeometry): readonly Location[] =>
  view.model.locations.filter((l) => l.connector === geometry.id);

const connectorBody = (view: BoardView, geometry: ConnectorGeometry): Child => {
  const locs = locationsOn(view, geometry);
  const xs = locs.map((l) => vx(view, l.x));
  const ys = locs.map((l) => l.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return s("rect", {
    class: view.face === "top" && geometry.body !== "holes" ? `header is-${geometry.body}` : "header-footprint",
    x: n(x0 - PITCH / 2),
    y: n(y0 - PITCH / 2),
    width: n(x1 - x0 + PITCH),
    height: n(y1 - y0 + PITCH),
    rx: 0.3,
  });
};

const connectors = (view: BoardView): Child => [
  layoutOf(view).connectors.map((g) => connectorBody(view, g)),
  layoutOf(view).connectors.map((g) =>
    s(
      "text",
      { class: "silk silk-connector", x: n(vx(view, g.title.x)), y: n(g.title.y), "text-anchor": "middle" },
      g.id,
    ),
  ),
];

/* ---------- ピン ---------- */

const pinShape = (loc: Location, view: BoardView): Child => {
  const x = vx(view, loc.x);
  const { body } = geometryOf(layoutOf(view), loc.connector);
  const square = loc.number === 1;
  if (view.face === "bottom" || body === "holes") {
    return s("g", {}, [
      square
        ? s("rect", { class: "pad", x: n(x - 0.85), y: n(loc.y - 0.85), width: 1.7, height: 1.7, rx: 0.15 })
        : s("circle", { class: "pad", cx: n(x), cy: n(loc.y), r: 0.85 }),
      body === "male"
        ? s("rect", { class: "pin", x: n(x - PIN / 2), y: n(loc.y - PIN / 2), width: PIN, height: PIN })
        : s("circle", { class: "solder", cx: n(x), cy: n(loc.y), r: 0.45 }),
    ]);
  }
  return body === "male"
    ? s("rect", { class: "pin", x: n(x - PIN / 2), y: n(loc.y - PIN / 2), width: PIN, height: PIN })
    : s("rect", { class: "socket", x: n(x - 0.55), y: n(loc.y - 0.55), width: 1.1, height: 1.1 });
};

const pins = (view: BoardView): Child =>
  view.model.locations.map((loc) => {
    const marked = view.marks.has(loc.key);
    const selected = view.selected.has(loc.key);
    const x = vx(view, loc.x);
    return s(
      "g",
      {
        class: [
          "pin-site",
          `tone-${netTone(view.model, loc.net)}`,
          marked ? "is-hit" : "",
          selected ? "is-selected" : "",
          loc.disconnectedBy !== null ? "is-open" : "",
        ].join(" "),
        "data-key": loc.key,
        onclick: () => view.onToggle(loc),
      },
      s("title", {}, tooltip(view.model, loc)),
      s("circle", { class: "pin-halo", cx: n(x), cy: n(loc.y), r: 1.55 }),
      pinShape(loc, view),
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
  const x = gutterX(layoutOf(view), side, column);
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
        `tone-${netTone(view.model, loc.net)}`,
        marked ? "is-hit" : "",
        selected ? "is-selected" : "",
        loc.disconnectedBy !== null ? "is-open" : "",
      ].join(" "),
      "data-key": loc.key,
      onclick: () => view.onToggle(loc),
    },
    s("title", {}, tooltip(view.model, loc)),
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

const gutterHeaders = (view: BoardView): Child =>
  layoutOf(view)
    .connectors.filter((g) => g.gutter)
    .flatMap((g) => {
      const layout = layoutOf(view);
      const side = viewSide(g.side, view.face);
      const y = rowY(layout, 1 + g.rowOffset) - 3.4;
      const anchor = side === "left" ? "end" : "start";
      const outermost = gutterX(layout, side, g.grid.columns === 2 ? "outer" : "inner");
      return [
        s("text", { class: "gutter-title", x: outermost, y: n(g.grid.columns === 2 ? y - 2.6 : y), "text-anchor": anchor }, g.id),
        ...(g.grid.columns === 2
          ? [
              s("text", { class: "gutter-head", x: outermost, y: n(y), "text-anchor": anchor }, "外側の列"),
              s(
                "text",
                { class: "gutter-head", x: gutterX(layout, side, "inner"), y: n(y), "text-anchor": anchor },
                "内側の列",
              ),
            ]
          : []),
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

const TICK_LARGE: TickStyle = { font: FONT.tickLarge, pillWidth: 2.9, pillHeight: 2.3 };
/** 基板上の目盛りはモルフォのヘッダーとの間が狭いので小さめにする */
const TICK_SMALL: TickStyle = { font: FONT.tickSmall, pillWidth: 2.4, pillHeight: 2 };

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

const ruler = (geometry: ConnectorGeometry, view: BoardView): Child => {
  const layout = layoutOf(view);
  const locs = locationsOn(view, geometry);
  const rows = rowCount(geometry, locs.length);
  const y = (row: number): number => rowY(layout, geometry.rowOffset + row);
  const x = vx(view, geometry.ruler.x);
  const style = geometry.ruler.size === "large" ? TICK_LARGE : TICK_SMALL;
  const target = locs.find((l) => view.selected.has(l.key));
  const steps =
    target === undefined
      ? new Map<number, number>()
      : countedSteps(view.countFrom === "top" ? target.fromTop : target.fromBottom, view.countFrom, rows);
  return s(
    "g",
    { class: geometry.gutter ? "ruler" : "ruler is-arduino" },
    geometry.gutter
      ? s("rect", {
          class: "ruler-band",
          x: n(x - 1.55),
          y: n(y(1) - 1.7),
          width: 3.1,
          height: n(y(rows) - y(1) + 3.4),
          rx: 1.55,
        })
      : null,
    Array.from({ length: rows }, (_, i) => {
      const row = i + 1;
      const label = view.countFrom === "top" ? row : rows + 1 - row;
      return rulerTick(x, y(row), label, steps.get(row), row === target?.fromTop, view.animateCount, style);
    }),
  );
};

/* ---------- 基板上のラベル（Arduino の呼び名） ---------- */

const arduinoLabels = (view: BoardView): Child => {
  const layout = layoutOf(view);
  return view.model.locations.map((l) => {
    const { nameX } = geometryOf(layout, l.connector);
    if (nameX === null || l.arduinoName === null) return null;
    return s(
      "g",
      {
        class: [
          "arduino-label",
          `tone-${netTone(view.model, l.net)}`,
          view.marks.has(l.key) ? "is-hit" : "",
          view.selected.has(l.key) ? "is-selected" : "",
        ].join(" "),
        onclick: () => view.onToggle(l),
      },
      s("title", {}, tooltip(view.model, l)),
      s(
        "text",
        {
          class: "silk silk-arduino",
          x: n(vx(view, nameX[l.column ?? "inner"])),
          y: n(l.y + layout.nameFont * 0.354),
          "text-anchor": viewSide(l.side, view.face) === "left" ? "start" : "end",
        },
        l.arduinoName,
      ),
    );
  });
};

/* ---------- 選んだピンへの引き出し線 ---------- */

const leaders = (view: BoardView): Child =>
  view.model.locations.map((l) => {
    const layout = layoutOf(view);
    if (!view.selected.has(l.key) || !geometryOf(layout, l.connector).gutter) return null;
    const side = viewSide(l.side, view.face);
    const from = gutterX(layout, side, l.column ?? "inner") + (side === "left" ? 0.9 : -0.9);
    const to = vx(view, l.x) + (side === "left" ? -1.6 : 1.6);
    return s("line", { class: "leader", x1: n(from), y1: n(l.y), x2: n(to), y2: n(l.y) });
  });

/* ---------- 凡例 ---------- */

type LegendEntry = { readonly sample: string; readonly tone: string; readonly open: boolean; readonly text: string };

const LEGEND: readonly LegendEntry[] = [
  { sample: "+5V", tone: "power", open: false, text: "電源" },
  { sample: "GND", tone: "ground", open: false, text: "グラウンド" },
  { sample: "NC", tone: "nc", open: false, text: "未接続" },
  { sample: "PA2", tone: "io", open: true, text: "出荷時は未接続" },
];

const LEGEND_SAMPLE_FONT = 2;
const LEGEND_TEXT_FONT = 1.6;

const legend = (layout: BoardLayout): Child => {
  const y = layout.legendY;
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
    { x: layout.viewBox.x + 2, items: [] },
  );
  return s("g", { class: "legend" }, placed.items);
};

/* ---------- 入口 ---------- */

export const renderBoard = (view: BoardView): SVGSVGElement => {
  const { board, locations } = view.model;
  const { layout } = board;
  const { viewBox } = layout;
  const hasMarks = view.marks.size > 0;
  return s(
    "svg",
    {
      class: ["board", `face-${view.face}`, hasMarks ? "has-marks" : "", view.selected.size > 0 ? "has-selection" : ""]
        .filter((c) => c !== "")
        .join(" "),
      viewBox: `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`,
      role: "img",
      "aria-label": `${board.name} の${view.face === "top" ? "表面" : "裏面"}。コネクタ ${board.connectors.map((c) => c.id).join("・")} のピン配置`,
      "--vb-w": viewBox.width,
      "--vb-h": viewBox.height,
      "--name-size": `${layout.nameFont}px`,
      "--scale-min": layout.minScale.wide,
      "--scale-min-narrow": layout.minScale.narrow,
    },
    s("g", { class: "layer-board" }, boardBase(view), connectors(view)),
    s("g", { class: "layer-leaders" }, leaders(view)),
    s("g", { class: "layer-pins" }, pins(view)),
    s("g", { class: "layer-rulers" }, layout.connectors.map((g) => ruler(g, view))),
    s("g", { class: "layer-arduino" }, arduinoLabels(view)),
    s(
      "g",
      { class: "layer-gutters" },
      gutterHeaders(view),
      locations.filter((l) => geometryOf(layout, l.connector).gutter).map((l) => gutterLabel(l, view)),
    ),
    legend(layout),
  );
};

/* ---------- 一覧に並べる図 ---------- */

/** 基板の外まではみ出すコネクタの分の余白（mm）。home.css の .shelf-figure と合わせる */
const FIGURE_MARGIN = { x: 1, top: 2, bottom: 4.5 } as const;

/** ラベルのない、基板だけの図 */
export const renderFigure = (model: BoardModel): SVGSVGElement => {
  const { width, height } = model.board.layout.size;
  const view: BoardView = {
    model,
    face: "top",
    countFrom: "top",
    query: "",
    marks: new Map(),
    selected: new Set(),
    selectedTarget: null,
    animateCount: false,
    onToggle: () => undefined,
    onToggleTarget: () => undefined,
    onToggleQuery: () => undefined,
  };
  return s(
    "svg",
    {
      class: "board face-top",
      viewBox: `${-FIGURE_MARGIN.x} ${-FIGURE_MARGIN.top} ${width + FIGURE_MARGIN.x * 2} ${height + FIGURE_MARGIN.top + FIGURE_MARGIN.bottom}`,
      "aria-hidden": "true",
    },
    s("g", { class: "layer-board" }, boardBase(view), connectors(view)),
    s("g", { class: "layer-pins" }, pins(view)),
  );
};
