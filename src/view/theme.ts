export type ThemeChoice = "system" | "light" | "dark";

/** public/theme-init.js と同じキーを使う */
const STORAGE_KEY = "nucleo-pin-locator:theme";

export const isThemeChoice = (value: string): value is ThemeChoice =>
  value === "system" || value === "light" || value === "dark";

export const readTheme = (): ThemeChoice => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY) ?? "system";
    return isThemeChoice(stored) ? stored : "system";
  } catch (error: unknown) {
    // ストレージが使えない環境（プライベートブラウズの一部など）ではシステムの設定に従う
    console.warn("配色の設定を読み込めませんでした", error);
    return "system";
  }
};

export const applyTheme = (choice: ThemeChoice): void => {
  const root = document.documentElement;
  if (choice === "system") {
    delete root.dataset["theme"];
  } else {
    root.dataset["theme"] = choice;
  }
};

export const saveTheme = (choice: ThemeChoice): void => {
  try {
    if (choice === "system") {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, choice);
    }
  } catch (error: unknown) {
    console.warn("配色の設定を保存できませんでした。この画面を開いている間だけ反映します", error);
  }
};
