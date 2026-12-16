import { defineConfig } from "vitest/config";

export default defineConfig({
  // 5c6f2f.com/nucleo-f446re-pin-locator/ で配信する。wrangler.jsonc の assets.base_path と合わせる
  base: "/nucleo-f446re-pin-locator/",
  build: {
    target: "es2023",
    outDir: "dist",
    emptyOutDir: true,
    // CSP（public/_headers）で data: のフォントを禁じているので、小さなファイルも埋め込まない
    assetsInlineLimit: 0,
  },
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
