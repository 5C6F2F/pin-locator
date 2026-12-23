import type { Note, NoteIcon } from "../data/board";
import { h } from "./dom";
import { icon } from "./icons";

/**
 * 短い名前のボタンに、詳しい説明を吹き出しで付ける。
 * 説明はボタンの中に読み上げ用としても入れておき、吹き出しはそこから文字を写す。
 */
export const tipButton = (name: NoteIcon, label: string, text: string, tone: Note["tone"]): HTMLButtonElement =>
  h(
    "button",
    { type: "button", class: `tip-button is-${tone}` },
    icon(name),
    h("span", { class: "tip-label" }, label),
    h("span", { class: "tip-text visually-hidden" }, text),
  );

const GAP = 6;
const MARGIN = 8;
/** ボタンから吹き出しへポインターを移す間、消さずに待つ時間 */
const HIDE_DELAY_MS = 120;

const buttonOf = (target: EventTarget | null): HTMLElement | null =>
  target instanceof Element ? target.closest<HTMLElement>(".tip-button") : null;

const isTouch = (event: Event): boolean => event instanceof PointerEvent && event.pointerType === "touch";

/** 吹き出しを用意する。詳細欄は描き直されるので、個々のボタンではなく document で受ける */
export const setUpTips = (): void => {
  const bubble = h("div", { class: "tip-bubble", popover: "manual", "aria-hidden": "true" });
  document.body.append(bubble);
  let owner: HTMLElement | null = null;
  let timer = 0;

  const hide = (): void => {
    window.clearTimeout(timer);
    owner = null;
    if (bubble.matches(":popover-open")) bubble.hidePopover();
  };

  const show = (button: HTMLElement): void => {
    window.clearTimeout(timer);
    if (owner === button && bubble.matches(":popover-open")) return;
    owner = button;
    bubble.textContent = button.querySelector(".tip-text")?.textContent ?? "";
    if (!bubble.matches(":popover-open")) bubble.showPopover();
    const anchor = button.getBoundingClientRect();
    const size = bubble.getBoundingClientRect();
    const left = Math.max(MARGIN, Math.min(anchor.left, document.documentElement.clientWidth - size.width - MARGIN));
    const below = anchor.bottom + GAP;
    const top = below + size.height + MARGIN <= window.innerHeight ? below : Math.max(MARGIN, anchor.top - GAP - size.height);
    bubble.style.setProperty("--tip-x", `${left}px`);
    bubble.style.setProperty("--tip-y", `${top}px`);
  };

  document.addEventListener("pointerover", (event) => {
    if (isTouch(event)) return;
    const button = buttonOf(event.target);
    if (button !== null) show(button);
    else if (event.target === bubble) window.clearTimeout(timer);
  });
  document.addEventListener("pointerout", (event) => {
    if (isTouch(event) || owner === null) return;
    if (buttonOf(event.target) === null && event.target !== bubble) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(hide, HIDE_DELAY_MS);
  });
  document.addEventListener("focusin", (event) => {
    const button = buttonOf(event.target);
    if (button === null) hide();
    else if (button.matches(":focus-visible")) show(button);
  });
  document.addEventListener("click", (event) => {
    const button = buttonOf(event.target);
    if (button === null || (isTouch(event) && button === owner)) {
      if (event.target !== bubble) hide();
      return;
    }
    show(button);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hide();
  });
  // スクロールするとボタンとずれるので消す。capture で、中の枠のスクロールも受ける
  document.addEventListener("scroll", hide, { capture: true, passive: true });
  window.addEventListener("resize", hide);
};
