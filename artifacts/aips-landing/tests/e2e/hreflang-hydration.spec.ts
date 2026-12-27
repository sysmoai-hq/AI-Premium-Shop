import { expect, test, type Page } from "@playwright/test";

const SITE = "https://aipremiumshop.com";

async function alternates(page: Page) {
  return page.evaluate(() =>
    Object.fromEntries(
      [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((el) => [
        el.getAttribute("hreflang"),
        el.getAttribute("href"),
      ]),
    ),
  );
}

// The prerendered HTML carries the right English/Bangla pair (or none). After
// React hydrates, SEOHead used to drop the pair on "/" and the English guide
// pages and add an x-default pointing at the homepage on every other page.
test("hydration keeps the homepage's English/Bangla pair", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  expect(await alternates(page)).toEqual({
    "en-BD": `${SITE}/`,
    "bn-BD": `${SITE}/bn`,
    "x-default": `${SITE}/`,
  });
});

test("hydration keeps an English guide's Bangla pair", async ({ page }) => {
  await page.goto("/best-ai-for-students", { waitUntil: "networkidle" });
  expect(await alternates(page)).toEqual({
    "en-BD": `${SITE}/best-ai-for-students`,
    "bn-BD": `${SITE}/students-bn`,
    "x-default": `${SITE}/best-ai-for-students`,
  });
});

test("a Bangla page's x-default is its English pair, not the homepage", async ({ page }) => {
  await page.goto("/students-bn", { waitUntil: "networkidle" });
  expect(await alternates(page)).toEqual({
    "en-BD": `${SITE}/best-ai-for-students`,
    "bn-BD": `${SITE}/students-bn`,
    "x-default": `${SITE}/best-ai-for-students`,
  });
});

test("a page without a Bangla pair gets no hreflang after hydration", async ({ page }) => {
  // /chatgpt-plus-bangladesh and /midjourney-bangladesh gained Bangla pairs
  // (/<slug>-bn); ChatGPT Go has none.
  await page.goto("/chatgpt-go-bangladesh", { waitUntil: "networkidle" });
  expect(await alternates(page)).toEqual({});
});

test("a product page with a Bangla buyer page gets the pair after hydration", async ({ page }) => {
  await page.goto("/chatgpt-plus-bangladesh", { waitUntil: "networkidle" });
  expect(await alternates(page)).toEqual({
    "en-BD": `${SITE}/chatgpt-plus-bangladesh`,
    "bn-BD": `${SITE}/chatgpt-plus-bangladesh-bn`,
    "x-default": `${SITE}/chatgpt-plus-bangladesh`,
  });
});

test("a Bangla buyer page whose English page was retired has no hreflang and no English link", async ({ page }) => {
  // /replit-bangladesh redirects to /products, so /replit-bangladesh-bn is
  // published without a language pair (enRoute null in data/bn-tool-pages.json).
  await page.goto("/replit-bangladesh-bn", { waitUntil: "networkidle" });
  await expect(page.locator("h1").first()).toContainText("Replit");
  expect(await alternates(page)).toEqual({});
  await expect(page.locator('a[href="/replit-bangladesh"]')).toHaveCount(0);
});
