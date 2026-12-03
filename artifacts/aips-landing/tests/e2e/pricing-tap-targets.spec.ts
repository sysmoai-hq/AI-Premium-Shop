import { test, expect } from "@playwright/test";

// The order ("Confirm") buttons in the /pricing table are at least 44 px tall.

test("pricing table order buttons are at least 44 px tall", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/pricing", { waitUntil: "load" });
  const buttons = page.locator("table a", { hasText: "Confirm" });
  await expect(buttons.first()).toBeVisible();
  const heights = await buttons.evaluateAll((nodes) => nodes.slice(0, 40).map((n) => n.getBoundingClientRect().height));
  expect(heights.length).toBeGreaterThan(5);
  for (const h of heights) expect(h).toBeGreaterThanOrEqual(43.5);
});
