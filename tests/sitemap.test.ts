import { describe, expect, it } from "vitest";
import { pageUrls, renderSitemap } from "../build/sitemap";

describe("sitemap", () => {
  const urls = pageUrls("https://example.com", "/tools/pin-locator/", ["nucleo-a", "nucleo-b"]);

  it("一覧とボードのページを、末尾に / の付いた絶対 URL で並べる", () => {
    expect(urls).toEqual([
      "https://example.com/tools/pin-locator/",
      "https://example.com/tools/pin-locator/nucleo-a/",
      "https://example.com/tools/pin-locator/nucleo-b/",
    ]);
  });

  it("URL を 1 つずつ loc に入れる", () => {
    const xml = renderSitemap(urls);
    expect([...xml.matchAll(/<url><loc>([^<]+)<\/loc><\/url>/g)].map((m) => m[1])).toEqual(urls);
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns=')).toBe(true);
  });

  it("& を XML の書き方に直す", () => {
    expect(renderSitemap(["https://example.com/?a=1&b=2"])).toContain("<loc>https://example.com/?a=1&amp;b=2</loc>");
  });
});
