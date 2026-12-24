import "@fontsource/barlow-semi-condensed/latin-500.css";
import "@fontsource/barlow-semi-condensed/latin-600.css";
import "./styles/main.css";
import "./styles/home.css";

import { NUCLEO_F207ZG } from "../nucleo-f207zg/board";
import { NUCLEO_F446RE } from "../nucleo-f446re/board";
import { NUCLEO_G431KB } from "../nucleo-g431kb/board";
import { NUCLEO_H723ZG } from "../nucleo-h723zg/board";
import { NUCLEO_H753ZI } from "../nucleo-h753zi/board";
import { createBoardModel } from "./domain/board-model";
import { renderFigure } from "./view/board-svg";
import { loadJapaneseFont } from "./view/fonts";
import { setUpThemeControl } from "./view/theme";

const BOARDS = [NUCLEO_G431KB, NUCLEO_F446RE, NUCLEO_F207ZG, NUCLEO_H723ZG, NUCLEO_H753ZI];

loadJapaneseFont();
setUpThemeControl();

document.querySelectorAll<HTMLElement>("[data-board]").forEach((holder) => {
  const board = BOARDS.find((b) => b.slug === holder.dataset["board"]);
  if (board === undefined) {
    throw new Error(`ボード ${holder.dataset["board"] ?? ""} が src/home.ts の BOARDS にありません`);
  }
  holder.replaceChildren(renderFigure(createBoardModel(board)));
});
