/**
 * 日本語フォントの @font-face は文字の範囲ごとに分かれていて CSS だけで 200 KB を超える。
 * 最初の描画を待たせないよう後から読み込み、届くまではシステムのフォントで表示する。
 */
export const loadJapaneseFont = (): void => {
  Promise.all([import("@fontsource/biz-udpgothic/400.css"), import("@fontsource/biz-udpgothic/700.css")]).catch(
    (error: unknown) => {
      console.warn("日本語フォントを読み込めませんでした。システムのフォントで表示します", error);
    },
  );
};
