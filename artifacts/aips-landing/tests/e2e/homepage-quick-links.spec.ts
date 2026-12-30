import { expect, test } from "@playwright/test";

const LINKS: Array<[string, string]> = [
  ["ChatGPT Plus", "/chatgpt-plus-bangladesh"],
  ["ChatGPT Business", "/chatgpt-business-bangladesh"],
  ["Gemini", "/gemini-advanced-bangladesh"],
  ["Claude Pro", "/claude-pro-bangladesh"],
  ["Perplexity Pro", "/perplexity-pro-bangladesh"],
];

test("phone-sized homepage offers direct tool links on the first screen", async ({ page, request }) => {
  await page.setViewportSize({ width: 412, height: 839 });
  await page.goto("/", { waitUntil: "networkidle" });

  const nav = page.getByTestId("hero-quick-links");
  await expect(nav).toBeVisible();
  const box = await nav.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.y + box!.height).toBeLessThan(839);

  for (const [label, href] of LINKS) {
    const link = nav.locator(`a[href="${href}"]`);
    await expect(link).toContainText(label);
    await expect(link).toContainText(/৳[\d,]+/);
    expect((await request.get(href)).status()).toBe(200);
  }
  await expect(nav.locator('a[href="/chatgpt-business-bangladesh"]')).toContainText("/user");

  // The row must not widen the hero column: the headline and the main button stay inside the screen.
  for (const target of [page.locator("h1").first(), page.getByRole("link", { name: /Find my AI tool/ }).first()]) {
    const targetBox = await target.boundingBox();
    expect(targetBox).not.toBeNull();
    expect(targetBox!.x + targetBox!.width).toBeLessThanOrEqual(412);
  }

  // The row scrolls inside itself and never widens the page.
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
