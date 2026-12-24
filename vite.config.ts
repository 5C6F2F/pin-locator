import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import { pageUrls, renderSitemap } from "./build/sitemap.ts";

const ROOT = import.meta.dirname;
const ORIGIN = "https://5c6f2f.com";
/** 5c6f2f.com/tools/pin-locator/ で配信する。wrangler.jsonc の assets.base_path と合わせる */
const BASE = "/tools/pin-locator/";

/** nucleo- で始まり、ページのあるディレクトリ。ボードを足してもここは直さなくてよい */
const BOARD_DIRS: readonly string[] = readdirSync(ROOT, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name.startsWith("nucleo-"))
  .map((entry) => entry.name)
  .filter((name) => existsSync(join(ROOT, name, "index.html")))
  .toSorted();

const PAGES: Readonly<Record<string, string>> = Object.fromEntries([
  ["index", join(ROOT, "index.html")],
  ...BOARD_DIRS.map((name) => [name, join(ROOT, name, "index.html")] as const),
]);

const INCLUDE = /<!--\s*include\s+([\w./-]+)((?:\s+\w+="[^"]*")*)\s*-->/g;
const VARIABLE = /\{\{(\w+)\}\}/g;

const expandIncludes = (html: string): string =>
  html.replace(INCLUDE, (_match, file: string, attrs: string) => {
    const values = new Map([...attrs.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1] ?? "", m[2] ?? ""]));
    const body = readFileSync(join(ROOT, "templates", file), "utf-8").replace(VARIABLE, (_m, name: string) => {
      const value = values.get(name);
      if (value === undefined) throw new Error(`templates/${file} の {{${name}}} に入れる値がありません`);
      return value;
    });
    return expandIncludes(body);
  });

/** `<!-- include board-app.html name="…" -->` を templates/ の中身に置き換え、{{name}} に値を入れる */
const htmlIncludes = (): Plugin => ({
  name: "html-includes",
  transformIndexHtml: { order: "pre", handler: expandIncludes },
});

/** 全ページの URL を書いた sitemap.xml を出力に加える */
const sitemap = (): Plugin => ({
  name: "sitemap",
  apply: "build",
  generateBundle() {
    this.emitFile({ type: "asset", fileName: "sitemap.xml", source: renderSitemap(pageUrls(ORIGIN, BASE, BOARD_DIRS)) });
  },
});

export default defineConfig({
  base: BASE,
  plugins: [htmlIncludes(), sitemap()],
  build: {
    target: "es2023",
    outDir: "dist",
    emptyOutDir: true,
    // CSP（public/_headers）で data: のフォントを禁じているので、小さなファイルも埋め込まない
    assetsInlineLimit: 0,
    rolldownOptions: { input: PAGES },
  },
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
