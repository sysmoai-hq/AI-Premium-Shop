import { test, expect } from "@playwright/test";

// /services keeps its copy; the drawn hero scene, the stepped order block and "Who is behind this" are added.

test.describe("services page story additions", () => {
  test("keeps its H1 and shows the hero scene and who-is-behind block", async ({ page }) => {
    await page.goto("/services", { waitUntil: "load" });
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText("AI services: setup, training, automation and websites");
    const scene = page.getByTestId("homepage-hero-scene");
    await expect(scene).toBeVisible();
    // No badge is printed on the picture; one small muted line says the drawn people are fictional.
    await expect(scene.locator("figcaption")).toHaveCount(0);
    await expect(page.getByText(/fictional characters. This is not a customer review/)).toBeVisible();
    const behind = page.getByTestId("home-who-behind");
    await behind.scrollIntoViewIfNeeded();
    await expect(behind.locator("figcaption")).toHaveCount(0);
    await expect(behind.locator("> div").first()).toHaveCSS("opacity", "1");
  });

  test("service cards and the four order steps reveal and keep their text", async ({ page }) => {
    await page.goto("/services", { waitUntil: "load" });
    const steps = page.locator("ol.aips-steps > li");
    await expect(steps).toHaveCount(4);
    await steps.first().scrollIntoViewIfNeeded();
    await expect(steps.first()).toContainText("Tell us on WhatsApp what you need.");
    await expect(steps.first()).toHaveCSS("opacity", "1");
    const card = page.locator("article").first();
    await card.scrollIntoViewIfNeeded();
    await expect(card).toHaveCSS("opacity", "1");
  });

  test("the page content fits a 320 px screen (the header menu button is a known, separate overflow)", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto("/services", { waitUntil: "load" });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 600) {
      await page.mouse.wheel(0, 600);
      await page.waitForTimeout(60);
    }
    const tooWide = await page.evaluate(() => {
      const limit = document.documentElement.clientWidth + 1;
      return [...document.querySelectorAll<HTMLElement>("#main-content, #main-content *")].filter((el) => el.getBoundingClientRect().right > limit).length;
    });
    expect(tooWide).toBe(0);
  });
});
