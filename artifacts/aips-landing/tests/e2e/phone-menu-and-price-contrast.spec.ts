import { test, expect } from "@playwright/test";
import { contrastRatio, readableAccent } from "../../src/lib/readableAccent";

// Phone, first visit (cookie notice showing): the menu's order button is reachable. Brand pages: the hero price is readable.

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test("first visit: the menu's 'Confirm current details' button clears the cookie notice and can be tapped", async ({ page }) => {
  await page.goto("/chatgpt-plus-bangladesh", { waitUntil: "load" });
  await expect(page.getByText(/We use cookies/)).toBeVisible();
  await page.getByRole("button", { name: /toggle menu/i }).first().tap();
  // The menu panel comes before the page content in the DOM, so its button is the first match.
  const order = page.getByRole("link", { name: /Confirm current details/ }).first();
  await order.scrollIntoViewIfNeeded();
  const geometry = await page.evaluate(() => {
    const btn = [...document.querySelectorAll("a")].find((e) => /Confirm current details/.test(e.innerText || ""))!;
    const cookie = [...document.querySelectorAll("section")].find((s) => /We use cookies/.test(s.innerText || ""))!;
    const r = btn.getBoundingClientRect();
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { bottom: r.bottom, cookieTop: cookie.getBoundingClientRect().top, tappable: !!top && (btn === top || btn.contains(top)) };
  });
  expect(geometry.bottom).toBeLessThanOrEqual(geometry.cookieTop + 0.5);
  expect(geometry.tappable).toBe(true);
});

for (const slug of ["midjourney-bangladesh", "elevenlabs-bangladesh", "supergrok-bangladesh", "notion-business-bangladesh", "runway-bangladesh"]) {
  test(`/${slug}: the hero price line is readable (contrast at least 4.5:1)`, async ({ page }) => {
    await page.goto(`/${slug}`, { waitUntil: "load" });
    const price = page.getByText(/^(Published plans from|Current price on request)/).first();
    await expect(price).toBeVisible();
    const colour = await price.evaluate((el) => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = 1;
      const g = cv.getContext("2d", { willReadFrequently: true })!;
      g.fillStyle = getComputedStyle(el).color;
      g.fillRect(0, 0, 1, 1);
      const d = g.getImageData(0, 0, 1, 1).data;
      return "#" + [d[0], d[1], d[2]].map((n) => n.toString(16).padStart(2, "0")).join("");
    });
    expect(contrastRatio(colour)!).toBeGreaterThanOrEqual(4.5);
  });
}

test("readableAccent keeps readable brand colours and replaces near-black ones", () => {
  expect(readableAccent("#10a37f")).toBe("#10a37f");
  expect(readableAccent("#111827")).toBe("#f4b942");
  expect(readableAccent("#000000")).toBe("#f4b942");
  expect(readableAccent(null)).toBe("#f4b942");
});
