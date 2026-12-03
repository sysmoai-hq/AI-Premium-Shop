import { test, expect } from "@playwright/test";

// The drawn story blocks on the home pages: they must render in both languages, label every drawing as an
// illustration, add no retired or protected wording, stay inside a 320 px screen and obey reduced motion.

const ROUTES = [
  { path: "/", h1: /Find the right AI/i, note: /fictional characters. This is not a customer review/ },
  { path: "/bn", h1: /প্রিমিয়াম/, note: /কাল্পনিক/ },
];

for (const route of ROUTES) {
  test.describe(`home story blocks at ${route.path}`, () => {
    test("renders the hero scene, the segment cards and the who-is-behind block; no badge is printed on a picture", async ({ page }) => {
      await page.goto(route.path, { waitUntil: "load" });
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toContainText(route.h1);

      await expect(page.getByTestId("homepage-hero-scene")).toBeVisible();
      const segments = page.getByTestId("home-segments");
      await segments.scrollIntoViewIfNeeded();
      await expect(segments.locator("li")).toHaveCount(6);
      await expect(segments.locator("figure")).toHaveCount(6);
      // Pictures carry alt text, not a printed badge; one small muted line says the drawn people are fictional.
      await expect(segments.locator("figcaption")).toHaveCount(0);
      await expect(segments.locator("img[alt]")).toHaveCount(6);
      await expect(segments.getByText(route.note)).toBeVisible();
      await expect(page.getByTestId("homepage-hero-scene").locator("figcaption")).toHaveCount(0);
      // The blocks load late (own chunk); they must really fade in, not stay at opacity 0.
      await expect(segments.locator("li").first()).toHaveCSS("opacity", "1");
      for (const href of await segments.locator("a").evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href")))) {
        expect(href).toMatch(/^\//);
      }

      const behind = page.getByTestId("home-who-behind");
      await behind.scrollIntoViewIfNeeded();
      await expect(behind.locator("figcaption")).toHaveCount(0);
      await expect(behind.locator("img[alt]")).toHaveCount(1);
      await expect(behind.locator("> div").first()).toHaveCSS("opacity", "1");
      // Only wording the site already uses: no placeholder, no name or city field.
      await expect(behind).not.toContainText(/\{\{|OWNER_NAME|CITY/);
    });

    test("adds no retired plan wording and no new numeric claim", async ({ page }) => {
      await page.goto(route.path, { waitUntil: "load" });
      for (const id of ["home-segments", "home-who-behind"]) {
        const block = page.getByTestId(id);
        await block.scrollIntoViewIfNeeded();
        const text = await block.innerText();
        expect(text).not.toMatch(/\bshared\b|শেয়ার্ড|guarantee|unlimited|official|instant|cheapest/i);
        expect(text).not.toMatch(/\d/);
      }
    });

    test("the story blocks fit a 320 px screen (the /bn header menu button is a known, separate overflow)", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 720 });
      await page.goto(route.path, { waitUntil: "load" });
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < height; y += 600) {
        await page.mouse.wheel(0, 600);
        await page.waitForTimeout(60);
      }
      const widest = await page.evaluate(() => {
        const limit = document.documentElement.clientWidth + 1;
        const nodes = [...document.querySelectorAll<HTMLElement>("[data-testid=homepage-hero-scene], [data-testid=home-segments], [data-testid=home-how-it-works], [data-testid=home-who-behind]")];
        return nodes.flatMap((block) => [block, ...block.querySelectorAll<HTMLElement>("*")]).filter((el) => el.getBoundingClientRect().right > limit).length;
      });
      expect(widest).toBe(0);
    });

    test("reduced motion switches the hero animation off and shows the finished checklist", async ({ browser }) => {
      const context = await browser.newContext({ reducedMotion: "reduce" });
      const page = await context.newPage();
      await page.goto(route.path, { waitUntil: "load" });
      await expect(page.getByTestId("homepage-hero-scene")).toBeVisible();
      const states = await page.evaluate(() => {
        const name = (selector: string) => {
          const el = document.querySelector(selector);
          return el ? getComputedStyle(el).animationName : "missing";
        };
        return { scene: name(".aips-hero-scene"), lamp: name(".aips-hero-scene .lamp"), tick: name(".aips-hero-scene .tick") };
      });
      expect(states).toEqual({ scene: "none", lamp: "none", tick: "none" });
      await context.close();
    });
  });
}

test("home story: the /bn hero keeps its own heading and the page has one H1 only", async ({ page }) => {
  await page.goto("/bn", { waitUntil: "load" });
  await expect(page.locator("h1")).toHaveCount(1);
});
