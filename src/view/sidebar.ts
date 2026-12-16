import { FIXED_NETS, PIN_NOTES, type Note } from "../data/board";
import { ioStructure, mcuPin, type IoStructure, type McuPinName } from "../data/mcu";
import { CATEGORY_LABEL, CATEGORY_ORDER, categoryOf, type Category } from "../domain/categories";
import { arduinoNamesOfPin, type Location } from "../domain/locations";
import { locationsOf, targetKey, type Hit, type SearchResult, type Target } from "../domain/search";
import type { CountFrom } from "../domain/state";
import { h, type Child } from "./dom";

export type SidebarHandlers = {
  readonly onToggle: (target: Target) => void;
  readonly onQuery: (query: string) => void;
  readonly onReveal: (location: Location) => void;
};

const EXAMPLES: readonly string[] = ["PA5", "D13", "CN7-21", "TIM2_CH1", "CAN", "TX", "LED"];
const MAX_SIGNAL_HITS = 80;

const targetName = (t: Target): string => targetKey(t);

const afLabel = (af: number | null): string => (af === null ? "アナログ" : `AF${af}`);

const queryButton = (query: string, handlers: SidebarHandlers, cls = "query-chip"): HTMLButtonElement =>
  h("button", { type: "button", class: cls, onclick: () => handlers.onQuery(query) }, query);

/* ---------- 検索結果 ---------- */

/** 場所ごとに要素を分け、CN10-9 のような 1 か所の途中で折り返さないようにする */
const locationSummary = (t: Target): readonly HTMLElement[] =>
  locationsOf(t).map((l) => h("span", { class: "loc" }, `${l.connector}-${l.number}`));

/** 場所が 3 か所以上ある GND などは、タイル 1 枚に収まらないので行の幅いっぱいに広げる */
const WIDE_TILE_LOCATIONS = 3;

const targetRow = (hit: Extract<Hit, { kind: "target" }>, selected: Target | null, handlers: SidebarHandlers) => {
  const isSelected = selected !== null && targetKey(selected) === targetKey(hit.target);
  const arduino = hit.target.kind === "pin" ? arduinoNamesOfPin(hit.target.pin) : [];
  const wide = locationsOf(hit.target).length >= WIDE_TILE_LOCATIONS;
  // 検索語が LED のような別名だったときは、何に当たったかを Arduino の呼び名と並べて示す
  const via = hit.via !== null && !arduino.some((a) => hit.via?.endsWith(a)) ? [hit.via] : [];
  const aka = [...arduino, ...via];
  return h(
    "li",
    { class: wide ? "result-tile is-wide" : "result-tile" },
    h(
      "button",
      {
        type: "button",
        class: `result-target${isSelected ? " is-selected" : ""}`,
        "aria-pressed": isSelected ? "true" : "false",
        onclick: () => handlers.onToggle(hit.target),
      },
      h("span", { class: "result-name" }, targetName(hit.target)),
      h("span", { class: "result-aka" }, aka.join(" ")),
      h("span", { class: "result-where" }, ...locationSummary(hit.target)),
    ),
  );
};

const signalRow = (hit: Extract<Hit, { kind: "signal" }>, selected: Target | null, handlers: SidebarHandlers) =>
  h(
    "li",
    { class: `result-signal cat-${hit.category}` },
    h("span", { class: "signal-name" }, h("span", { class: "cat-dot", "aria-hidden": "true" }), hit.signal),
    h(
      "span",
      { class: "signal-pins" },
      hit.pins.map((p) => {
        const isSelected = selected?.kind === "pin" && selected.pin === p.pin;
        return h(
          "button",
          {
            type: "button",
            class: `signal-pin${isSelected ? " is-selected" : ""}`,
            "aria-pressed": isSelected ? "true" : "false",
            onclick: () => handlers.onToggle({ kind: "pin", pin: p.pin }),
          },
          p.pin,
          h("span", { class: "af" }, afLabel(p.af)),
        );
      }),
    ),
  );

const connectorRow = (hit: Extract<Hit, { kind: "connector" }>) =>
  h("li", { class: "result-connector" }, `${hit.connector} のピンをすべて表示しています`);

export const renderResults = (
  result: SearchResult,
  query: string,
  selected: Target | null,
  handlers: SidebarHandlers,
): HTMLElement => {
  if (result.status === "empty") {
    return h(
      "div",
      { class: "results is-empty" },
      h("p", {}, "ピン名、Arduino の番号、コネクタの位置、機能の名前で探せます。"),
      h("div", { class: "examples" }, EXAMPLES.map((q) => queryButton(q, handlers))),
    );
  }
  if (result.status === "none") {
    return h(
      "div",
      { class: "results is-none" },
      h("p", {}, `「${query.trim()}」に当てはまるピンはありません。`),
      h("p", { class: "muted" }, "PA5、D13、CN7-21、CAN1 のように入力してください。"),
    );
  }
  const signals = result.hits.filter((x): x is Extract<Hit, { kind: "signal" }> => x.kind === "signal");
  const others = result.hits.filter((x) => x.kind !== "signal");
  const shown = signals.slice(0, MAX_SIGNAL_HITS);
  const pinCount = new Set(signals.flatMap((x) => x.pins.map((p) => p.pin))).size;
  return h(
    "div",
    { class: "results" },
    others.length > 0
      ? h(
          "ul",
          { class: "result-list is-targets" },
          others.map((hit) =>
            hit.kind === "target" ? targetRow(hit, selected, handlers) : hit.kind === "connector" ? connectorRow(hit) : null,
          ),
        )
      : null,
    signals.length > 0
      ? h(
          "section",
          { class: "signal-results" },
          h("p", { class: "result-count" }, `${signals.length} 個の信号、${pinCount} 本のピン`),
          h("ul", { class: "result-list" }, shown.map((hit) => signalRow(hit, selected, handlers))),
          signals.length > shown.length
            ? h("p", { class: "muted" }, `ほか ${signals.length - shown.length} 個。もう少し絞り込んでください。`)
            : null,
        )
      : null,
  );
};

/* ---------- 詳細 ---------- */

type Hint = { readonly term: string; readonly isKey: boolean; readonly text: string };

/** 何も選んでいないときに出す操作の手引き */
const HINTS: readonly Hint[] = [
  { term: "/", isKey: true, text: "検索欄へ移る" },
  { term: "Enter", isKey: true, text: "いちばん上の候補を選ぶ" },
  { term: "Esc", isKey: true, text: "検索語を消す" },
  { term: "金色の丸", isKey: false, text: "検索に当てはまったピン" },
  { term: "青い丸", isKey: false, text: "選んでいるピン。もう一度押すと選択を外す" },
];

const IO_LABEL: Readonly<Record<IoStructure, string>> = {
  FT: "5 V トレラント（FT）",
  FTf: "5 V トレラント・I2C Fm+ 対応（FTf）",
  TTa: "5 V 非対応（TTa、最大 4.0 V）",
};

const noteList = (notes: readonly Note[]): Child =>
  notes.length === 0
    ? null
    : h(
        "section",
        { class: "detail-section" },
        h("h3", {}, "ボード上の配線"),
        h(
          "ul",
          { class: "notes" },
          notes.map((note) => h("li", { class: `note is-${note.tone}` }, note.text)),
        ),
      );

const countCell = (value: number, unit: Location["unit"]): string => `${value}${unit === "row" ? "段目" : "番目"}`;

const locationTable = (locations: readonly Location[], countFrom: CountFrom, handlers: SidebarHandlers): Child =>
  h(
    "section",
    { class: "detail-section" },
    h("h3", {}, "場所"),
    h(
      "table",
      { class: "where" },
      h(
        "thead",
        {},
        h(
          "tr",
          {},
          h("th", { scope: "col" }, "コネクタ"),
          h("th", { scope: "col", class: "num" }, "ピン"),
          h("th", { scope: "col", class: `num${countFrom === "top" ? " is-active" : ""}` }, "上から"),
          h("th", { scope: "col", class: `num${countFrom === "bottom" ? " is-active" : ""}` }, "下から"),
          h("th", { scope: "col" }, "列・呼び名"),
        ),
      ),
      h(
        "tbody",
        {},
        locations.map((l) =>
          h(
            "tr",
            { class: l.disconnectedBy === null ? "" : "is-open" },
            h(
              "th",
              { scope: "row" },
              h("button", { type: "button", class: "reveal", onclick: () => handlers.onReveal(l) }, l.connector),
            ),
            h("td", { class: "num" }, String(l.number)),
            h("td", { class: `num${countFrom === "top" ? " is-active" : ""}` }, countCell(l.fromTop, l.unit)),
            h("td", { class: `num${countFrom === "bottom" ? " is-active" : ""}` }, countCell(l.fromBottom, l.unit)),
            h(
              "td",
              {},
              l.column === "outer" ? "外側" : l.column === "inner" ? "内側" : `Arduino ${l.arduinoName ?? ""}`,
              l.disconnectedBy === null ? null : h("span", { class: "open-note" }, `既定では未接続（${l.disconnectedBy}）`),
            ),
          ),
        ),
      ),
    ),
  );

const functionList = (pin: McuPinName, handlers: SidebarHandlers): Child => {
  const signals = mcuPin(pin).signals;
  const grouped = CATEGORY_ORDER.map((cat): readonly [Category, typeof signals] => [
    cat,
    signals.filter((sig) => categoryOf(sig.name) === cat),
  ]).filter(([, list]) => list.length > 0);
  return h(
    "section",
    { class: "detail-section" },
    h("h3", {}, "機能"),
    grouped.length === 0
      ? h("p", { class: "muted" }, "GPIO のほかに使える機能はありません。")
      : h(
          "dl",
          { class: "functions" },
          grouped.map(([cat, list]) => [
            h("dt", { class: `cat-${cat}` }, h("span", { class: "cat-dot", "aria-hidden": "true" }), CATEGORY_LABEL[cat]),
            h(
              "dd",
              {},
              list.map((sig) =>
                h(
                  "button",
                  {
                    type: "button",
                    class: `fn cat-${cat}`,
                    title: `${sig.name} を持つピンを探す`,
                    onclick: () => handlers.onQuery(sig.name),
                  },
                  sig.name,
                  h("span", { class: "af" }, afLabel(sig.af)),
                ),
              ),
            ),
          ]),
        ),
  );
};

export const renderDetail = (
  selected: Target | null,
  countFrom: CountFrom,
  handlers: SidebarHandlers,
): HTMLElement => {
  if (selected === null) {
    return h(
      "div",
      { class: "detail is-empty" },
      h("p", { class: "hint-title" }, "基板のピンか検索結果を選ぶと、ここに場所と機能が出ます。"),
      h(
        "dl",
        { class: "hints" },
        HINTS.flatMap((hint) => [h("dt", {}, hint.isKey ? h("kbd", {}, hint.term) : hint.term), h("dd", {}, hint.text)]),
      ),
    );
  }
  const locations = locationsOf(selected);
  switch (selected.kind) {
    case "pin": {
      const pin = mcuPin(selected.pin);
      const arduino = arduinoNamesOfPin(selected.pin);
      const io = ioStructure(selected.pin);
      return h(
        "div",
        { class: "detail" },
        h(
          "header",
          { class: "detail-head" },
          h("h2", { class: "detail-name" }, pin.name),
          arduino.map((a) => h("span", { class: "badge is-arduino" }, a)),
          h(
            "p",
            { class: "detail-meta" },
            h("span", {}, `LQFP64 の ${pin.lqfp64} 番ピン`),
            h("span", { class: `detail-io is-${io.toLowerCase()}` }, IO_LABEL[io]),
          ),
        ),
        locationTable(locations, countFrom, handlers),
        noteList(PIN_NOTES[selected.pin] ?? []),
        functionList(selected.pin, handlers),
      );
    }
    case "fixed": {
      const info = FIXED_NETS[selected.net];
      return h(
        "div",
        { class: "detail" },
        h(
          "header",
          { class: "detail-head" },
          h("h2", { class: "detail-name" }, selected.net),
          h("p", { class: "detail-meta" }, info.summary),
        ),
        locationTable(locations, countFrom, handlers),
        noteList(info.notes),
      );
    }
    case "nc":
      return h(
        "div",
        { class: "detail" },
        h(
          "header",
          { class: "detail-head" },
          h("h2", { class: "detail-name" }, "NC"),
          h("p", { class: "detail-meta" }, "どこにもつながっていないピンです。"),
        ),
        locationTable(locations, countFrom, handlers),
      );
  }
};
