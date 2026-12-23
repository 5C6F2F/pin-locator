import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";

const ROOT = import.meta.dirname;

/** トップページと、nucleo- で始まるディレクトリのページ。ボードを足してもここは直さなくてよい */
const pages = (): Readonly<Record<string, string>> => {
  const boards = readdirSync(ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.startsWith("nucleo-"))
    .map((entry) => entry.name)
    .filter((name) => existsSync(join(ROOT, name, "index.html")));
  return Object.fromEntries([
    ["index", join(ROOT, "index.html")],
    ...boards.map((name) => [name, join(ROOT, name, "index.html")] as const),
  ]);
};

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

export default defineConfig({
  // 5c6f2f.com/tools/pin-locator/ で配信する。wrangler.jsonc の assets.base_path と合わせる
  base: "/tools/pin-locator/",
  plugins: [htmlIncludes()],
  build: {
    target: "es2023",
    outDir: "dist",
    emptyOutDir: true,
    // CSP（public/_headers）で data: のフォントを禁じているので、小さなファイルも埋め込まない
    assetsInlineLimit: 0,
    rolldownOptions: { input: pages() },
  },
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
