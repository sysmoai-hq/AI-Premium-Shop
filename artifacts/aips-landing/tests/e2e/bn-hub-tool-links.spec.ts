import { readFileSync } from "node:fs";
import { expect, test, type Locator } from "@playwright/test";

// The Bangla tool pages were in the sitemap but had no link from inside the site:
// /bn linked only the audience pages, and a tool page links back to /bn and to its
// English page. /bn now lists every one of them, in the static HTML a crawler
// reads and in the page a visitor sees.
type Entry = { route: string; tool: string };
const read = (file: string) => JSON.parse(readFileSync(new URL(`../../${file}`, import.meta.url), "utf8"));
const { pages } = read("src/generated/bnToolIndex.json") as { pages: Entry[] };
const built = read("src/generated/bnToolPages.json") as { pages: Entry[] };
const copy = read("data/bn-homepage.json").toolPages as { h2: string; intro: string; more: string };
const PHONE = { width: 390, height: 844 };
// Scrolled to the middle of the screen, a link is clear of the fixed header and
// the floating chat button before it is clicked.
const centre = (target: Locator) => target.evaluate((el) => el.scrollIntoView({ block: "center" }));

test("the list names every Bangla tool page the build made, once each", () => {
  expect(pages.length).toBeGreaterThan(0);
  expect(pages.map((p) => p.route)).toEqual(built.pages.map((p) => p.route));
  expect(new Set(pages.map((p) => p.route)).size).toBe(pages.length);
});

test("the static /bn page links every Bangla tool page", async ({ request }) => {
  const served = await (await request.get("/bn/index.html")).text();
  expect(served).toContain(`<h2>${copy.h2}</h2>`);
  for (const p of pages) expect(served, p.route).toContain(`<a href="${p.route}">`);
});

test("after the app loads, /bn still has every link, the first ones in view and the rest folded", async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto("/bn", { waitUntil: "networkidle" });
  await expect(page.locator("#prerender-shell")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 2, name: copy.h2, exact: true })).toBeVisible();

  // Links in a closed <details> are not drawn but are still in the page.
  const links = page.getByTestId("bn-tool-links").locator("a");
  await expect(links).toHaveCount(pages.length);
  expect(await links.evaluateAll((els) => els.map((el) => el.getAttribute("href")))).toEqual(pages.map((p) => p.route));
  expect(await links.evaluateAll((els) => els.map((el) => el.textContent?.trim()))).toEqual(pages.map((p) => p.tool));
  await expect(links.first()).toBeVisible();

  const fold = page.getByTestId("bn-tool-links").locator("details");
  if (await fold.count()) {
    const summary = fold.locator("summary");
    await expect(summary).toHaveText(copy.more);
    await expect(links.last()).toBeHidden();
    expect((await summary.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await centre(summary);
    await summary.click();
    await expect(links.last()).toBeVisible();
  }

  // Every link is a full-size tap target and none runs off the side of a phone.
  const boxes = await links.evaluateAll((els) => els.map((el) => {
    const r = el.getBoundingClientRect();
    return { left: r.left, right: r.right, height: r.height };
  }));
  expect(Math.min(...boxes.map((b) => b.height))).toBeGreaterThanOrEqual(44);
  expect(Math.min(...boxes.map((b) => b.left))).toBeGreaterThanOrEqual(0);
  expect(Math.max(...boxes.map((b) => b.right))).toBeLessThanOrEqual(PHONE.width);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
});

for (const [which, pick] of [["first", (list: Entry[]) => list[0]], ["last", (list: Entry[]) => list[list.length - 1]]] as const) {
  test(`the ${which} link in the list opens that tool's Bangla page`, async ({ page }) => {
    const target = pick(pages);
    await page.setViewportSize(PHONE);
    await page.goto("/bn", { waitUntil: "networkidle" });
    const link = page.locator(`[data-testid="bn-tool-links"] a[href="${target.route}"]`);
    if (!(await link.isVisible())) {
      const summary = page.getByTestId("bn-tool-links").locator("summary");
      await centre(summary);
      await summary.click();
    }
    await centre(link);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${target.route}$`));
    await expect(page.locator("h1")).toContainText(target.tool);
  });
}

test("every listed page is served as a Bangla page", async ({ request }) => {
  for (const p of pages) {
    const res = await request.get(`${p.route}/index.html`);
    expect(res.status(), p.route).toBe(200);
    expect(await res.text(), p.route).toContain('<html lang="bn-BD"');
  }
});
