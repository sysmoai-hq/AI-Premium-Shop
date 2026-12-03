import { test, expect, type Page } from "@playwright/test";

// /products on a phone: each category shows its first plans and a "Show all" button instead of one very long page.
// From 768 px up nothing is hidden. Every plan stays in the page.

const visibleCardsPerSection = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('section[aria-labelledby^="catalog-"]')].map((section) => ({
      id: section.getAttribute("aria-labelledby"),
      total: section.querySelectorAll("article").length,
      visible: [...section.querySelectorAll<HTMLElement>("article")].filter((a) => a.offsetParent !== null).length,
    })),
  );

test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("each category shows at most six plans and a Show all button; the page is much shorter", async ({ page }) => {
    await page.goto("/products", { waitUntil: "load" });
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("button", { name: /^Show all \d+ plans in / }).first()).toBeVisible();
    const sections = await visibleCardsPerSection(page);
    expect(sections.length).toBeGreaterThanOrEqual(8);
    for (const s of sections) expect(s.visible).toBeLessThanOrEqual(6);
    // every plan is still in the page
    expect(sections.reduce((n, s) => n + s.total, 0)).toBeGreaterThan(250);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    expect(height).toBeLessThan(35000); // was about 89,000 px
  });

  test("Show all reveals the rest of that category", async ({ page }) => {
    await page.goto("/products", { waitUntil: "load" });
    const button = page.getByRole("button", { name: /^Show all \d+ plans in AI Assistant & Chat$/ });
    await expect(button).toBeVisible();
    const total = Number((await button.innerText()).match(/\d+/)![0]);
    await button.click();
    await expect(button).toHaveCount(0);
    const section = page.locator('section[aria-labelledby="catalog-ai-assistant"]');
    await expect.poll(async () => section.evaluate((s) => [...s.querySelectorAll<HTMLElement>("article")].filter((a) => a.offsetParent !== null).length)).toBe(total);
  });

  test("a search shows every match (no collapsing, no button)", async ({ page }) => {
    await page.goto("/products?q=video", { waitUntil: "load" });
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("button", { name: /^Show all \d+ plans in / })).toHaveCount(0);
    for (const s of await visibleCardsPerSection(page)) expect(s.visible).toBe(s.total);
  });
});

test("desktop: nothing is hidden and there is no Show all button", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/products", { waitUntil: "load" });
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("button", { name: /^Show all \d+ plans in / })).toHaveCount(0);
  for (const s of await visibleCardsPerSection(page)) expect(s.visible).toBe(s.total);
});
