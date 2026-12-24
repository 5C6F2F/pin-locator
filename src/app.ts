import "@fontsource/barlow-semi-condensed/latin-500.css";
import "@fontsource/barlow-semi-condensed/latin-600.css";
import "./styles/main.css";

import type { BoardDefinition, Target } from "./data/board";
import { createBoardModel, sameTarget, targetOfLocation, type BoardModel } from "./domain/board-model";
import { search, type Hit } from "./domain/search";
import { reduce, stateFromSearchParams, stateToSearchParams, type Action, type AppState } from "./domain/state";
import { renderBoard } from "./view/board-svg";
import { byId, h } from "./view/dom";
import { loadJapaneseFont } from "./view/fonts";
import { onRadioChange, syncRadios } from "./view/radios";
import { renderDetail, renderResults, type SidebarHandlers } from "./view/sidebar";
import { REDUCED_MOTION } from "./view/media";
import { createStage, type Stage } from "./view/stage";
import { setUpThemeControl } from "./view/theme";
import { setUpTips } from "./view/tip";

const input = byId("q", HTMLInputElement);
const clear = byId("clear", HTMLButtonElement);
const form = byId("search-form", HTMLFormElement);
const filters = byId("filters", HTMLDivElement);
const results = byId("results", HTMLDivElement);
const detail = byId("detail", HTMLDivElement);
const detailScroll = byId("detail-scroll", HTMLDivElement);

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

/* ---------- 状態の保持と描画 ---------- */

type Store = {
  readonly get: () => AppState;
  readonly dispatch: (action: Action) => void;
};

const createStore = (
  initial: AppState,
  step: (state: AppState, action: Action) => AppState,
  onChange: (next: AppState, prev: AppState | null) => void,
): Store => {
  let current = initial;
  onChange(current, null);
  return {
    get: () => current,
    dispatch: (action) => {
      const prev = current;
      current = step(prev, action);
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

const render =
  (model: BoardModel, stage: Stage, handlers: () => SidebarHandlers) =>
  (state: AppState, prev: AppState | null): void => {
    const result = search(model, state.query);
    const selectedLocations = state.selected === null ? [] : model.locationsOf(state.selected);
    const selected = new Set(selectedLocations.map((l) => l.key));
    const selectionChanged = prev === null || !sameTarget(prev.selected, state.selected);
    const animateCount = !REDUCED_MOTION.matches && (selectionChanged || prev.countFrom !== state.countFrom);

    stage.draw(
      renderBoard({
        model,
        face: state.face,
        countFrom: state.countFrom,
        query: state.query,
        marks: result.marks,
        selected,
        selectedTarget: state.selected,
        animateCount,
        onToggle: (loc) => handlers().onToggle(targetOfLocation(loc)),
        onToggleTarget: (target) => handlers().onToggle(target),
        onToggleQuery: (query) => handlers().onToggleQuery(query),
      }),
      model.locations.filter((l) => result.marks.has(l.key) || selected.has(l.key)),
    );
    if (selectionChanged) window.requestAnimationFrame(() => stage.bringIntoView(selectedLocations));

    results.replaceChildren(renderResults(model, result, state.query, state.selected, handlers()));
    detail.replaceChildren(renderDetail(model, state.selected, state.countFrom, handlers()));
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

export const startApp = (board: BoardDefinition): void => {
  loadJapaneseFont();
  setUpThemeControl();
  setUpTips();
  const model = createBoardModel(board);
  const stage = createStage({ layout: board.layout, locations: model.locations });

  filters.replaceChildren(
    ...board.filters.map((f) =>
      h("button", { type: "button", class: "filter", value: f, "aria-pressed": "false", onclick: () => store.dispatch({ type: "query", query: f }) }, f),
    ),
  );

  const handlers = (): SidebarHandlers => ({
    onToggle: (target) => store.dispatch({ type: "toggle", target }),
    onToggleQuery: (query) => store.dispatch({ type: "toggleQuery", query }),
    onQuery: (query) => {
      store.dispatch({ type: "query", query });
      input.focus({ preventScroll: true });
    },
    onReveal: stage.reveal,
  });

  const store = createStore(
    stateFromSearchParams(model, new URLSearchParams(window.location.search)),
    (state, action) => reduce(model, state, action),
    render(model, stage, handlers),
  );

  input.addEventListener("input", () => store.dispatch({ type: "query", query: input.value }));
  clear.addEventListener("click", () => {
    store.dispatch({ type: "query", query: "" });
    input.focus();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const target = firstTarget(search(model, store.get().query).hits);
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
    const typing = active?.matches('textarea, input:not([type="radio"], [type="range"])') ?? false;
    if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      input.focus();
      input.select();
    }
  });

  onRadioChange("face", (value) => store.dispatch({ type: "face", face: value === "bottom" ? "bottom" : "top" }));
  onRadioChange("count", (value) =>
    store.dispatch({ type: "countFrom", countFrom: value === "bottom" ? "bottom" : "top" }),
  );
};
