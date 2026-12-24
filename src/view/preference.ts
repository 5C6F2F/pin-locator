/** ブラウザーに覚えさせる表示の設定 */
export type Preference<T extends string | number> = {
  /** 使えない値は null */
  readonly parse: (value: string) => T | null;
  readonly read: () => T;
  readonly save: (value: T) => void;
};

type PreferenceOptions<T extends string | number> = {
  readonly label: string;
  readonly key: string;
  readonly fallback: T;
  readonly parse: (value: string) => T | null;
};

export const preference = <T extends string | number>({
  label,
  key,
  fallback,
  parse,
}: PreferenceOptions<T>): Preference<T> => {
  return {
    parse,
    read: () => {
      try {
        return parse(window.localStorage.getItem(key) ?? "") ?? fallback;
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
          window.localStorage.setItem(key, String(value));
        }
      } catch (error: unknown) {
        console.warn(`${label}の設定を保存できませんでした。この画面を開いている間だけ反映します`, error);
      }
    },
  };
};

/** 決まった候補から選ぶ設定。先頭が既定値 */
export const choicePreference = <const T extends string>(
  label: string,
  key: string,
  choices: readonly [T, ...T[]],
): Preference<T> =>
  preference({
    label,
    key,
    fallback: choices[0],
    parse: (value) => choices.find((choice) => choice === value) ?? null,
  });
