import { expect, test } from "@playwright/test";

// The home page is the busiest entry point and used to hold no path to the AI services pages.
test("home page links to /services from the menu and the footer on a laptop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "AI services" })).toHaveAttribute("href", "/services");
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "AI services" })).toHaveAttribute("href", "/services");
});

test("home page phone menu offers the AI services page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const link = page.getByRole("link", { name: /AI services/ }).first();
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", "/services");
});
