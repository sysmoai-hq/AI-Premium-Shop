import { test, expect } from "@playwright/test";

// No product page may show a delivery window ("Delivery in 12h", "Delivery in 24h", "Delivery in 2-4 hours") that the
// owner has not approved. The approved line ("Delivery timing confirmed on WhatsApp before you pay") stays.

const DELIVERY_WINDOW = /\b(?:delivery|delivered|activation|activated|setup)\s+(?:in|within)\s+(?:\d|custom\b|a\s+few\b|minutes?\b|hours?\b|seconds?\b)/i;

// One page for each wording that used to appear in the catalog data.
const PAGES = [
  "/product/clickup-ai-bangladesh", // Delivery in 12h
  "/product/airtable-ai-bangladesh",
  "/product/student-package-bangladesh",
];

for (const path of PAGES) {
  test(`${path}: no unapproved delivery window is shown`, async ({ page }) => {
    await page.goto(path, { waitUntil: "load" });
    await expect(page.locator("h1")).toHaveCount(1);
    // wait for the React page (the static copy has no badges)
    await expect(page.getByText(/Before you pay|Confirm the exact access model/i).first()).toBeVisible();
    const text = await page.locator("#main-content").innerText();
    expect(text).not.toMatch(DELIVERY_WINDOW);
    expect(text).not.toMatch(/\b\d+\s*(?:min|mins|minutes|hrs?|hours?|h)\s+delivery\b/i);
  });
}
