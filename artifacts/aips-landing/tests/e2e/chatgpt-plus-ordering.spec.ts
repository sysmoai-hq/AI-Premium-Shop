import { expect, test } from "@playwright/test";

test("ChatGPT Plus page explains how ordering works in five steps", async ({ page }) => {
  await page.goto("/chatgpt-plus-bangladesh");

  const section = page.locator('section[aria-labelledby="chatgpt-plus-ordering"]');
  await expect(section.getByRole("heading", { name: "How ordering works with AI Premium Shop" })).toBeVisible();

  const steps = section.locator("ol > li");
  await expect(steps).toHaveCount(5);
  await expect(steps.nth(1)).toContainText("Message us on WhatsApp");
  await expect(steps.nth(2)).toContainText("bKash, Nagad, Rocket, Upay or bank transfer");
  await expect(steps.nth(4)).toContainText("shows as Plus");
});
