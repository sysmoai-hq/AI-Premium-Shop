import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

// Every English page that has a Bangla version named it in its hreflang tags,
// but none linked it: the Bangla pages link back to English, the English pages
// had nothing. Now the HTML a crawler reads and the page a visitor sees each
// carry one link to the Bangla version, taken from the same table as hreflang.
const pairs = JSON.parse(
  readFileSync(new URL("../../src/lib/hreflang-pairs.json", import.meta.url), "utf8"),
) as Record<string, string>;
const isBangla = (route: string) => route === "/bn" || route.endsWith("-bn");
const english = Object.keys(pairs).filter((route) => !isBangla(route));
const fileOf = (route: string) => (route === "/" ? "/index.html" : `${route}/index.html`);
const staticLink = /<p data-nojs-lang><a href="([^"]+)" hreflang="bn-BD" lang="bn">([^<]+)<\/a><\/p>/g;
const PHONE = { width: 390, height: 844 };

// One page per template that serves a paired English page.
const TEMPLATES = [
  "/chatgpt-plus-bangladesh",
  "/claude-pro-bangladesh",
  "/canva-pro-bangladesh",
  "/product/figma-bangladesh",
  "/best-ai-for-students",
  "/guides/educators",
];

test("the served HTML of every English page links its Bangla version, once", async ({ request }) => {
  expect(english.length).toBeGreaterThan(100);
  const labels = new Set<string>();
  for (const route of english) {
    const served = await (await request.get(fileOf(route))).text();
    const links = [...served.matchAll(staticLink)];
    expect(links.map((m) => m[1]), route).toEqual([pairs[route]]);
    labels.add(links[0][2]);
  }
  // One wording everywhere, written in Bangla.
  expect([...labels]).toHaveLength(1);
  expect([...labels][0]).toMatch(/^[\u0980-\u09FF ]+$/);
});

test("every Bangla version that is linked is served, in Bangla", async ({ request }) => {
  for (const route of english) {
    const response = await request.get(fileOf(pairs[route]));
    expect(response.status(), pairs[route]).toBe(200);
    expect(await response.text(), pairs[route]).toContain('<html lang="bn-BD"');
  }
});

test("Bangla pages and pages without a Bangla version get no such link in the served HTML", async ({ request }) => {
  for (const route of ["/pricing", "/chatgpt-go-bangladesh", "/bn", "/chatgpt-plus-bangladesh-bn"]) {
    expect(pairs[route] === undefined || isBangla(route), route).toBe(true);
    expect(await (await request.get(fileOf(route))).text(), route).not.toContain("data-nojs-lang");
  }
});

for (const route of TEMPLATES) {
  test(`after the app loads, ${route} shows the link under the header on a phone`, async ({ page, request }) => {
    expect(english, "still a paired English page").toContain(route);
    const served = await (await request.get(fileOf(route))).text();
    const label = [...served.matchAll(staticLink)][0][2];

    await page.setViewportSize(PHONE);
    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.locator("#prerender-shell")).toHaveCount(0);

    const strip = page.getByTestId("bangla-version-link");
    await expect(strip).toHaveCount(1);
    const link = strip.getByRole("link");
    await expect(link).toHaveCount(1);
    await expect(link).toBeVisible();
    // Same words and same target as in the served HTML.
    await expect(link).toHaveText(label);
    await expect(link).toHaveAttribute("href", pairs[route]);
    await expect(link).toHaveAttribute("hreflang", "bn-BD");
    await expect(link).toHaveAttribute("lang", "bn");

    // A full-size tap target, inside the screen, below the header and above the page title.
    const box = (await link.boundingBox())!;
    const header = (await page.locator("header").first().boundingBox())!;
    const title = (await page.locator("main h1").first().boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(44);
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(PHONE.width);
    expect(box.y).toBeGreaterThanOrEqual(header.y + header.height - 1);
    expect(box.y + box.height).toBeLessThanOrEqual(title.y);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
}

test("the link opens the Bangla version, which has no such link and links back to English", async ({ page }) => {
  const route = "/product/figma-bangladesh";
  await page.setViewportSize(PHONE);
  await page.goto(route, { waitUntil: "networkidle" });
  await page.getByTestId("bangla-version-link").getByRole("link").click();
  await expect(page).toHaveURL(new RegExp(`${pairs[route]}$`));
  await expect(page.locator("html")).toHaveAttribute("lang", "bn-BD");
  await expect(page.locator("h1").first()).toBeVisible();
  await expect(page.getByTestId("bangla-version-link")).toHaveCount(0);
  await expect(page.locator(`a[href="${route}"]`).first()).toBeVisible();
});

test("Bangla pages and pages without a Bangla version show no link after the app loads", async ({ page }) => {
  for (const route of ["/pricing", "/chatgpt-go-bangladesh", "/chatgpt-plus-bangladesh-bn"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.locator("#prerender-shell")).toHaveCount(0);
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.getByTestId("bangla-version-link"), route).toHaveCount(0);
  }
});

test("the homepage, which has its own layout, still links the Bangla homepage after the app loads", async ({ page }) => {
  expect(pairs["/"]).toBe("/bn");
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("#prerender-shell")).toHaveCount(0);
  await expect(page.locator('a[href="/bn"]').first()).toBeAttached();
});
