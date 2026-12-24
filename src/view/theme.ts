import { choicePreference } from "./preference";
import { onRadioChange, syncRadios } from "./radios";

/** キーは public/theme-init.js と合わせる */
const THEME = choicePreference("配色", "nucleo-pin-locator:theme", ["system", "light", "dark"]);
type ThemeChoice = ReturnType<typeof THEME.read>;

const applyTheme = (choice: ThemeChoice): void => {
  const root = document.documentElement;
  if (choice === "system") {
    delete root.dataset["theme"];
  } else {
    root.dataset["theme"] = choice;
  }
};

/** 保存された配色を反映し、配色の切り替えを使えるようにする */
export const setUpThemeControl = (): void => {
  const theme = THEME.read();
  applyTheme(theme);
  syncRadios("theme", theme);
  onRadioChange("theme", (value) => {
    const choice = THEME.parse(value);
    if (choice === null) return;
    applyTheme(choice);
    THEME.save(choice);
  });
};
