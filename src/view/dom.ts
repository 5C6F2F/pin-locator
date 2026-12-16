type AttrValue = string | number | boolean | null | undefined;
type Handler = (event: Event) => void;

export type Attrs = {
  readonly [name: string]: AttrValue | Handler;
};

export type Child = Node | string | number | null | undefined | false | readonly Child[];

const SVG_NS = "http://www.w3.org/2000/svg";

const append = (parent: Node, child: Child): void => {
  if (child === null || child === undefined || child === false) return;
  if (Array.isArray(child)) {
    (child as readonly Child[]).forEach((c) => append(parent, c));
    return;
  }
  parent.appendChild(child instanceof Node ? child : document.createTextNode(String(child)));
};

const applyAttrs = (el: Element, attrs: Attrs): void => {
  Object.entries(attrs).forEach(([name, value]) => {
    if (typeof value === "function") {
      el.addEventListener(name.replace(/^on/, ""), value);
    } else if (name.startsWith("--")) {
      // CSP で style 属性を禁じているので、カスタムプロパティは CSSOM から設定する
      if (value !== null && value !== undefined && value !== false && (el instanceof HTMLElement || el instanceof SVGElement)) {
        el.style.setProperty(name, String(value));
      }
    } else if (value === true) {
      el.setAttribute(name, "");
    } else if (value !== false && value !== null && value !== undefined) {
      el.setAttribute(name, String(value));
    }
  });
};

/** HTML 要素を作る。on で始まる属性に関数を渡すとイベントリスナーになる */
export const h = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: readonly Child[]
): HTMLElementTagNameMap[K] => {
  const el = document.createElement(tag);
  applyAttrs(el, attrs);
  children.forEach((c) => append(el, c));
  return el;
};

/** SVG 要素を作る */
export const s = <K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: readonly Child[]
): SVGElementTagNameMap[K] => {
  const el = document.createElementNS(SVG_NS, tag);
  applyAttrs(el, attrs);
  children.forEach((c) => append(el, c));
  return el;
};

/** 小数を SVG 属性向けに丸める */
export const n = (value: number): string => (Math.round(value * 100) / 100).toString();

export const byId = <T extends HTMLElement>(id: string, type: new () => T): T => {
  const el = document.getElementById(id);
  if (!(el instanceof type)) {
    throw new Error(`#${id} が見つからないか、想定した要素ではありません`);
  }
  return el;
};
