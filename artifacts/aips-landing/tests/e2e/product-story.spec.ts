import { test, expect } from "@playwright/test";

// One product page template (/product/:slug): the buying-flow block keeps its heading and step text and gains a
// labelled drawn scene and the staggered reveal. Prices, plan names and access labels are not touched.

const PRODUCT = "/product/chatgpt-plus-bangladesh";

test.describe("product page story additions", () => {
  test("keeps the heading and steps, shows the scene (no printed badge) on wider screens", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await page.goto(PRODUCT, { waitUntil: "load" });
    await expect(page.locator("h1")).toHaveCount(1);
    const heading = page.getByRole("heading", { name: "How the current buying flow works" });
    await heading.scrollIntoViewIfNeeded();
    const section = heading.locator("xpath=ancestor::section[1]");
    await expect(section.locator("figure")).toBeVisible();
    await expect(section.locator("figure figcaption")).toHaveCount(0);
    // One small muted line says the drawn person is fictional (shown with the scene, from 640 px).
    await expect(section.getByText(/fictional characters/)).toBeVisible();
    const steps = section.locator(".aips-steps > .aips-step");
    expect(await steps.count()).toBeGreaterThanOrEqual(3);
    await expect(steps.first()).toHaveCSS("opacity", "1");
    await expect(steps.first().locator("h3")).not.toBeEmpty();
  });

  test("the scene is hidden on a phone and nothing is wider than the screen", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto(PRODUCT, { waitUntil: "load" });
    const heading = page.getByRole("heading", { name: "How the current buying flow works" });
    await heading.scrollIntoViewIfNeeded();
    const section = heading.locator("xpath=ancestor::section[1]");
    await expect(section.locator("figure")).toBeHidden();
    const tooWide = await page.evaluate(() => {
      const limit = document.documentElement.clientWidth + 1;
      return [...document.querySelectorAll<HTMLElement>(".aips-steps, .aips-steps *")].filter((el) => el.getBoundingClientRect().right > limit).length;
    });
    expect(tooWide).toBe(0);
  });

  test("reduced motion shows the steps at once", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(PRODUCT, { waitUntil: "load" });
    const first = page.locator(".aips-steps > .aips-step").first();
    await first.scrollIntoViewIfNeeded();
    await expect(first).toHaveCSS("opacity", "1");
    // The site's global reduced-motion rule shortens transitions to a hair above zero.
    expect(await first.evaluate((el) => parseFloat(getComputedStyle(el).transitionDuration))).toBeLessThan(0.01);
    await context.close();
  });
});
