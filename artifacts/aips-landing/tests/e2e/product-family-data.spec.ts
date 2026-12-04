import { test, expect } from "@playwright/test";

// A product page downloads only its own product family, never the whole catalog.
// (Until December 2026 it imported data/products.json: one chunk of about 670 kB for every product page.)

function trackScripts(page: import("@playwright/test").Page): string[] {
  const scripts: string[] = [];
  page.on("response", (response) => {
    const url = new URL(response.url());
    if (url.pathname.startsWith("/assets/") && url.pathname.endsWith(".js")) scripts.push(url.pathname);
  });
  return scripts;
}

test("a product page loads its own family chunk and no whole-catalog chunk", async ({ page }) => {
  const scripts = trackScripts(page);
  await page.goto("/product/qodo-bangladesh", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1, name: /Qodo/i })).toBeVisible();
  await expect(page.locator("#main-content")).toContainText("Published price from");

  expect(scripts.filter((path) => /\/assets\/products-[A-Za-z0-9_-]+\.js$/.test(path))).toEqual([]);
  expect(scripts.filter((path) => /\/assets\/qodo-bangladesh-[A-Za-z0-9_-]+\.js$/.test(path))).toHaveLength(1);
  // No other family is downloaded for this page.
  expect(scripts.filter((path) => /\/assets\/(?:relevance-ai|chatbase-ai-chatbot|lalal)-bangladesh-/.test(path))).toEqual([]);
});

test("going from one product to another loads the second family and shows its plans", async ({ page }) => {
  const scripts = trackScripts(page);
  await page.goto("/product/qodo-bangladesh", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1, name: /Qodo/i })).toBeVisible();

  // Client-side navigation through a "related products" card (same category), not a full page load.
  const related = page.locator('#main-content a[href^="/product/"]').first();
  const href = await related.getAttribute("href");
  expect(href).toBeTruthy();
  const slug = href!.replace("/product/", "");
  await related.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: /Qodo/i })).toHaveCount(0);
  expect(scripts.filter((path) => path.includes(`/assets/${slug}-`))).toHaveLength(1);
  expect(scripts.filter((path) => /\/assets\/products-[A-Za-z0-9_-]+\.js$/.test(path))).toEqual([]);
});

test("the pricing table and a product that is not in the catalog still work without the whole catalog", async ({ page }) => {
  const scripts = trackScripts(page);
  await page.goto("/pricing", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#main-content")).toContainText("ChatGPT Plus");

  await page.goto("/product/this-product-does-not-exist-bangladesh", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1, name: "Product Not Found" })).toBeVisible();
  expect(scripts.filter((path) => /\/assets\/products-[A-Za-z0-9_-]+\.js$/.test(path))).toEqual([]);
});
