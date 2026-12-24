/** 公開する全ページの URL。一覧のページを先頭に、ボードのページを続ける */
export const pageUrls = (origin: string, base: string, boardDirs: readonly string[]): readonly string[] =>
  ["", ...boardDirs.map((dir) => `${dir}/`)].map((path) => new URL(`${base}${path}`, origin).href);

/**
 * sitemap.xml の中身。
 * 正しい更新日はビルド環境の Git の履歴からは分からないことがあるので、lastmod は書かない
 */
export const renderSitemap = (urls: readonly string[]): string =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url><loc>${url.replaceAll("&", "&amp;")}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");
