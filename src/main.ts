import "@fontsource/barlow-semi-condensed/latin-500.css";
import "@fontsource/barlow-semi-condensed/latin-600.css";
import "./styles/main.css";

import { locationsOf, search, type Hit, type Target } from "./domain/search";
import type { Location } from "./domain/locations";
import {
  reduce,
  sameTarget,
  stateFromSearchParams,
  stateToSearchParams,
  type Action,
  type AppState,
} from "./domain/state";
import { renderBoard } from "./view/board-svg";
import { byId, h } from "./view/dom";
import { renderDetail, renderResults, type SidebarHandlers } from "./view/sidebar";
import { applyTheme, isThemeChoice, readTheme, saveTheme } from "./view/theme";

// PWM ではなく TIM にしておくと、続けて 1 を打てば TIM1 に絞り込める
const FILTERS: readonly string[] = ["TIM", "UART", "SPI", "I2C", "CAN", "ADC", "DAC", "USB"];
const NARROW = window.matchMedia("(max-width: 980px)");
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

const stage = byId("stage", HTMLElement);
const input = byId("q", HTMLInputElement);
const clear = byId("clear", HTMLButtonElement);
const form = byId("search-form", HTMLFormElement);
const filters = byId("filters", HTMLDivElement);
const results = byId("results", HTMLDivElement);
const detail = byId("detail", HTMLDivElement);
const detailScroll = byId("detail-scroll", HTMLDivElement);

const targetOfLocation = (loc: Location): Target => {
  switch (loc.net.kind) {
    case "io":
      return { kind: "pin", pin: loc.net.pin };
    case "fixed":
      return { kind: "fixed", net: loc.net.net };
    case "nc":
      return { kind: "nc" };
  }
};

const firstTarget = (hits: readonly Hit[]): Target | null => {
  const [first] = hits;
  if (first === undefined) return null;
  switch (first.kind) {
    case "target":
      return first.target;
    case "signal": {
      const [pin] = first.pins;
      return pin === undefined ? null : { kind: "pin", pin: pin.pin };
    }
    case "connector":
      return null;
  }
};

/* ---------- 基板の該当ピンを見える位置へ ---------- */

const pinElement = (location: Location): SVGElement | null => {
  const el = stage.querySelector(`.pin-site[data-key="${location.key}"]`);
  return el instanceof SVGElement ? el : null;
};

/** 図の枠の中だけをスクロールしてピンを中央に寄せる。ページ全体は動かさない */
const centerInStage = (location: Location): void => {
  const el = pinElement(location);
  if (el === null || (stage.scrollWidth <= stage.clientWidth && stage.scrollHeight <= stage.clientHeight)) return;
  const pin = el.getBoundingClientRect();
  const box = stage.getBoundingClientRect();
  stage.scrollTo({
    left: stage.scrollLeft + pin.left + pin.width / 2 - (box.left + box.width / 2),
    top: stage.scrollTop + pin.top + pin.height / 2 - (box.top + box.height / 2),
    behavior: REDUCED_MOTION.matches ? "auto" : "smooth",
  });
};

const flash = (location: Location): void => {
  const el = pinElement(location);
  if (el === null) return;
  el.classList.remove("is-flash");
  // 再生し直すためにレイアウトを確定させてからクラスを付け直す
  void el.getBoundingClientRect();
  el.classList.add("is-flash");
};

/** 詳細の表から呼ぶ。図が画面の外ならページも動かす */
const reveal = (location: Location): void => {
  if (NARROW.matches) {
    stage.scrollIntoView({ block: "nearest", behavior: REDUCED_MOTION.matches ? "auto" : "smooth" });
  }
  centerInStage(location);
  flash(location);
};

/* ---------- 状態の保持と描画 ---------- */

type Store = {
  readonly get: () => AppState;
  readonly dispatch: (action: Action) => void;
};

const createStore = (initial: AppState, onChange: (next: AppState, prev: AppState | null) => void): Store => {
  let current = initial;
  onChange(current, null);
  return {
    get: () => current,
    dispatch: (action) => {
      const prev = current;
      current = reduce(prev, action);
      onChange(current, prev);
    },
  };
};

const syncUrl = (state: AppState): void => {
  const params = stateToSearchParams(state).toString();
  const next = `${window.location.pathname}${params === "" ? "" : `?${params}`}`;
  if (next !== `${window.location.pathname}${window.location.search}`) {
    window.history.replaceState(null, "", next);
  }
};

const syncRadios = (name: string, value: string): void => {
  document.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`).forEach((radio) => {
    radio.checked = radio.value === value;
  });
};

const render =
  (handlers: () => SidebarHandlers) =>
  (state: AppState, prev: AppState | null): void => {
    const result = search(state.query);
    const selected = new Set(state.selected === null ? [] : locationsOf(state.selected).map((l) => l.key));
    const selectionChanged = prev === null || !sameTarget(prev.selected, state.selected);
    const animateCount = !REDUCED_MOTION.matches && (selectionChanged || prev.countFrom !== state.countFrom);
    const scroll = { left: stage.scrollLeft, top: stage.scrollTop };

    stage.replaceChildren(
      renderBoard({
        face: state.face,
        countFrom: state.countFrom,
        marks: result.marks,
        selected,
        selectedTarget: state.selected,
        animateCount,
        onToggle: (loc) => handlers().onToggle(targetOfLocation(loc)),
        onToggleTarget: (target) => handlers().onToggle(target),
      }),
    );
    stage.scrollLeft = scroll.left;
    stage.scrollTop = scroll.top;

    // 狭い画面では図の一部しか見えないので、選んだピンを枠の中央へ寄せる
    const [firstLocation] = state.selected === null ? [] : locationsOf(state.selected);
    if (selectionChanged && firstLocation !== undefined) {
      window.requestAnimationFrame(() => centerInStage(firstLocation));
    }

    results.replaceChildren(renderResults(result, state.query, state.selected, handlers()));
    detail.replaceChildren(renderDetail(state.selected, state.countFrom, handlers()));
    if (selectionChanged) detailScroll.scrollTop = 0;

    if (input.value !== state.query) input.value = state.query;
    syncRadios("face", state.face);
    syncRadios("count", state.countFrom);
    filters.querySelectorAll<HTMLButtonElement>("button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.value === state.query.trim().toUpperCase()));
    });
    syncUrl(state);
  };

/* ---------- 起動 ---------- */

/**
 * 日本語フォントの @font-face は文字の範囲ごとに分かれていて CSS だけで 200 KB を超える。
 * 最初の描画を待たせないよう後から読み込み、届くまではシステムのフォントで表示する。
 */
const loadJapaneseFont = (): void => {
  Promise.all([import("@fontsource/biz-udpgothic/400.css"), import("@fontsource/biz-udpgothic/700.css")]).catch(
    (error: unknown) => {
      console.warn("日本語フォントを読み込めませんでした。システムのフォントで表示します", error);
    },
  );
};

const start = (): void => {
  loadJapaneseFont();
  const theme = readTheme();
  applyTheme(theme);
  syncRadios("theme", theme);

  filters.replaceChildren(
    ...FILTERS.map((f) =>
      h("button", { type: "button", class: "filter", value: f, "aria-pressed": "false", onclick: () => store.dispatch({ type: "query", query: f }) }, f),
    ),
  );

  const handlers = (): SidebarHandlers => ({
    onToggle: (target) => store.dispatch({ type: "toggle", target }),
    onQuery: (query) => {
      store.dispatch({ type: "query", query });
      input.focus({ preventScroll: true });
    },
    onReveal: reveal,
  });

  const store = createStore(stateFromSearchParams(new URLSearchParams(window.location.search)), render(handlers));

  input.addEventListener("input", () => store.dispatch({ type: "query", query: input.value }));
  clear.addEventListener("click", () => {
    store.dispatch({ type: "query", query: "" });
    input.focus();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const target = firstTarget(search(store.get().query).hits);
    if (target !== null) store.dispatch({ type: "select", target });
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && input.value !== "") {
      event.preventDefault();
      store.dispatch({ type: "query", query: "" });
    }
  });
  document.addEventListener("keydown", (event) => {
    const active = document.activeElement;
    const typing = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement;
    if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      input.focus();
      input.select();
    }
  });

  document.querySelectorAll<HTMLInputElement>('input[name="face"]').forEach((radio) =>
    radio.addEventListener("change", () =>
      store.dispatch({ type: "face", face: radio.value === "bottom" ? "bottom" : "top" }),
    ),
  );
  document.querySelectorAll<HTMLInputElement>('input[name="count"]').forEach((radio) =>
    radio.addEventListener("change", () =>
      store.dispatch({ type: "countFrom", countFrom: radio.value === "bottom" ? "bottom" : "top" }),
    ),
  );
  document.querySelectorAll<HTMLInputElement>('input[name="theme"]').forEach((radio) =>
    radio.addEventListener("change", () => {
      if (!isThemeChoice(radio.value)) return;
      applyTheme(radio.value);
      saveTheme(radio.value);
    }),
  );
};

start();
