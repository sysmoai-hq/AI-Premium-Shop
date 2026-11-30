import { expect, test } from "@playwright/test";

test("phone-sized catalogue reaches the first product on the first screen", async ({ page }) => {
  await page.setViewportSize({ width: 412, height: 839 });
  await page.goto("/products", { waitUntil: "networkidle" });

  await expect(page.getByRole("heading", { level: 1, name: "Find the AI tool that fits your work" })).toBeVisible();
  const firstCard = page.locator("main article").first();
  await expect(firstCard).toBeVisible();
  const box = await firstCard.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.y).toBeLessThan(839);

  // Category links stay reachable in one scrollable row.
  const categories = page.getByRole("region", { name: "Browse by category" }).getByRole("link");
  expect(await categories.count()).toBeGreaterThan(5);
  await expect(page.getByRole("searchbox", { name: "Search products" })).toBeVisible();
});

test("desktop catalogue keeps its introduction", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/products", { waitUntil: "networkidle" });
  await expect(page.getByText("Current public catalog")).toBeVisible();
  await expect(page.getByText(/public plan records\. Prices are shown in BDT/)).toBeVisible();
});
