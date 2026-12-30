import { test, expect } from "@playwright/test";

// Phones: sections far below the screen are skipped until the visitor scrolls near them (content-visibility: auto).
// This must not move the page, hide text, or catch fixed/sticky pieces inside a skipped section.

const ROUTES = ["/", "/bn", "/services"];

test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  for (const route of ROUTES) {
    test(`${route}: later sections are skippable, the first is not, nothing fixed or sticky sits inside them`, async ({ page }) => {
      await page.goto(route, { waitUntil: "load" });
      await page.waitForSelector("#root main section");
      const r = await page.evaluate(() => {
        const secs = [...document.querySelectorAll("#root main section")] as HTMLElement[];
        const auto = secs.filter((s) => getComputedStyle(s).contentVisibility === "auto");
        const trapped: string[] = [];
        for (const s of auto) for (const el of s.querySelectorAll("*")) {
          const pos = getComputedStyle(el).position;
          if (pos === "fixed" || pos === "sticky") trapped.push(`${pos} ${el.tagName}`);
        }
        return { total: secs.length, auto: auto.length, firstIsAuto: getComputedStyle(secs[0]).contentVisibility === "auto", trapped };
      });
      expect(r.auto).toBeGreaterThanOrEqual(2);
      expect(r.firstIsAuto).toBe(false);
      expect(r.trapped).toEqual([]);
    });

    test(`${route}: scrolling to the bottom shifts nothing and the page height settles`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.addInitScript(() => {
        (window as unknown as { __cls: number }).__cls = 0;
        new PerformanceObserver((list) => {
          for (const e of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) if (!e.hadRecentInput) (window as unknown as { __cls: number }).__cls += e.value;
        }).observe({ type: "layout-shift", buffered: true });
      });
      await page.goto(route, { waitUntil: "load" });
      await page.waitForSelector("#root main section");
      await page.waitForTimeout(1500);
      await page.evaluate(() => { (window as unknown as { __cls: number }).__cls = 0; });
      const height = () => page.evaluate(() => document.documentElement.scrollHeight);
      const top = await height();
      for (let y = 0; y <= top; y += 600) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(60); }
      await page.waitForTimeout(600);
      const settled = await height();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(400);
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForTimeout(600);
      expect(Math.abs((await height()) - settled)).toBeLessThanOrEqual(2);
      expect(await page.evaluate(() => (window as unknown as { __cls: number }).__cls)).toBeLessThan(0.02);
    });
  }

  test("the text of a skipped section is still in the page (find-in-page, screen readers)", async ({ page }) => {
    await page.goto("/services", { waitUntil: "load" });
    await page.waitForSelector("#root main section");
    const lastText = await page.evaluate(() => {
      const auto = ([...document.querySelectorAll("#root main section")] as HTMLElement[]).filter((s) => getComputedStyle(s).contentVisibility === "auto");
      const last = auto[auto.length - 1];
      return { count: auto.length, chars: (last?.textContent || "").trim().length };
    });
    expect(lastText.count).toBeGreaterThan(0);
    expect(lastText.chars).toBeGreaterThan(40);
  });
});

test.describe("desktop", () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  for (const route of ROUTES) {
    test(`${route}: nothing is skippable from 768 px up`, async ({ page }) => {
      await page.goto(route, { waitUntil: "load" });
      await page.waitForSelector("#root main section");
      const auto = await page.evaluate(() => [...document.querySelectorAll("#root main section")].filter((s) => getComputedStyle(s).contentVisibility === "auto").length);
      expect(auto).toBe(0);
    });
  }
});
