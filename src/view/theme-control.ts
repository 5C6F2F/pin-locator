import { applyTheme, isThemeChoice, readTheme, saveTheme } from "./theme";

export const syncRadios = (name: string, value: string): void => {
  document.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`).forEach((radio) => {
    radio.checked = radio.value === value;
  });
};

/** 保存された配色を反映し、配色の切り替えを使えるようにする */
export const setUpThemeControl = (): void => {
  const theme = readTheme();
  applyTheme(theme);
  syncRadios("theme", theme);
  document.querySelectorAll<HTMLInputElement>('input[name="theme"]').forEach((radio) =>
    radio.addEventListener("change", () => {
      if (!isThemeChoice(radio.value)) return;
      applyTheme(radio.value);
      saveTheme(radio.value);
    }),
  );
};
