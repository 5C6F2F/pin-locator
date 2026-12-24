import type { Target } from "../data/board";
import type { Face } from "../layouts/layout";
import { sameTarget, targetKey, type BoardModel } from "./board-model";
import { normalize, parseTargetKey, search } from "./search";

export type CountFrom = "top" | "bottom";

export type AppState = {
  readonly query: string;
  readonly selected: Target | null;
  readonly face: Face;
  readonly countFrom: CountFrom;
};

export type Action =
  | { readonly type: "query"; readonly query: string }
  /** 図のコネクタを押して検索する。もう一度押したら検索語を消す */
  | { readonly type: "toggleQuery"; readonly query: string }
  | { readonly type: "select"; readonly target: Target | null }
  /** クリックで選ぶ。選んでいるものをもう一度クリックしたら外す */
  | { readonly type: "toggle"; readonly target: Target }
  | { readonly type: "face"; readonly face: Face }
  | { readonly type: "countFrom"; readonly countFrom: CountFrom };

export const INITIAL_STATE: AppState = { query: "", selected: null, face: "top", countFrom: "top" };

/** 検索結果がピンや電源1つだけなら、それを選んだ状態にする */
const autoSelect = (model: BoardModel, query: string, current: Target | null): Target | null => {
  const { hits } = search(model, query);
  const [only] = hits;
  return hits.length === 1 && only?.kind === "target" ? only.target : current;
};

export const isQuery = (state: Pick<AppState, "query">, query: string): boolean =>
  normalize(state.query) === normalize(query);

export const reduce = (model: BoardModel, state: AppState, action: Action): AppState => {
  switch (action.type) {
    case "query":
      return { ...state, query: action.query, selected: autoSelect(model, action.query, state.selected) };
    case "toggleQuery":
      return reduce(model, state, { type: "query", query: isQuery(state, action.query) ? "" : action.query });
    case "select":
      return { ...state, selected: action.target };
    case "toggle":
      return { ...state, selected: sameTarget(state.selected, action.target) ? null : action.target };
    case "face":
      return { ...state, face: action.face };
    case "countFrom":
      return { ...state, countFrom: action.countFrom };
  }
};

/* ---------- URL との対応 ---------- */

export const stateFromSearchParams = (model: BoardModel, params: URLSearchParams): AppState => {
  const query = params.get("q") ?? "";
  const pin = params.get("pin");
  return {
    query,
    selected: pin === null ? autoSelect(model, query, null) : parseTargetKey(model, pin),
    face: params.get("face") === "bottom" ? "bottom" : "top",
    countFrom: params.get("count") === "bottom" ? "bottom" : "top",
  };
};

export const stateToSearchParams = (state: AppState): URLSearchParams => {
  const entries: readonly (readonly [string, string])[] = [
    ...(state.query === "" ? [] : [["q", state.query] as const]),
    ...(state.selected === null ? [] : [["pin", targetKey(state.selected)] as const]),
    ...(state.face === "top" ? [] : [["face", state.face] as const]),
    ...(state.countFrom === "top" ? [] : [["count", state.countFrom] as const]),
  ];
  return new URLSearchParams(entries.map(([k, v]) => [k, v]));
};
