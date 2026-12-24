/** ブラウザーに覚えさせる表示の設定。値は決まった候補のどれかで、先頭が既定値 */
export type Preference<T extends string> = {
  readonly parse: (value: string) => T | null;
  readonly read: () => T;
  readonly save: (value: T) => void;
};

export const preference = <const T extends string>(
  label: string,
  key: string,
  choices: readonly [T, ...T[]],
): Preference<T> => {
  const [fallback] = choices;
  const parse = (value: string): T | null => choices.find((choice) => choice === value) ?? null;
  return {
    parse,
    read: () => {
      try {
        return parse(window.localStorage.getItem(key) ?? fallback) ?? fallback;
      } catch (error: unknown) {
        // ストレージが使えない環境（プライベートブラウズの一部など）では既定値にする
        console.warn(`${label}の設定を読み込めませんでした`, error);
        return fallback;
      }
    },
    save: (value) => {
      try {
        if (value === fallback) {
          window.localStorage.removeItem(key);
        } else {
          window.localStorage.setItem(key, value);
        }
      } catch (error: unknown) {
        console.warn(`${label}の設定を保存できませんでした。この画面を開いている間だけ反映します`, error);
      }
    },
  };
};
