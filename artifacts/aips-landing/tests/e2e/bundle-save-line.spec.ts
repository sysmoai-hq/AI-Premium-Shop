import { test, expect } from "@playwright/test";

// The two bundle listings that publish no fixed price must not carry a "Save ৳N" savings line, in the static page
// (what a crawler reads) or in the React page (what a visitor sees).

const BUNDLES = ["/product/freelancer-bundle-bangladesh", "/product/student-package-bangladesh"];
const SAVE_LINE = /\bsave\s+(?:৳|bdt|tk\.?|taka)?\s*[\d০-৯]/i;

for (const path of BUNDLES) {
  test(`${path}: no savings line in the served HTML`, async ({ request }) => {
    // The built static page (what a crawler reads); `/index.html` bypasses the single-page-app fallback.
    const response = await request.get(`${path}/index.html`);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain("<h1>");
    expect(html).not.toMatch(SAVE_LINE);
  });

  test(`${path}: no savings line on the rendered page; the listing still says it publishes no fixed price`, async ({ page }) => {
    await page.goto(path, { waitUntil: "load" });
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByText(/Confirm the exact access model/i).first()).toBeVisible();
    const text = await page.locator("#main-content").innerText();
    expect(text).not.toMatch(SAVE_LINE);
    expect(text).toMatch(/price/i);
  });
}
