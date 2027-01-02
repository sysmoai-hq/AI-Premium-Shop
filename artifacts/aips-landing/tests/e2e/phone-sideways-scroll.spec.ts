import { expect, test, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

// Blog guides and the Tier A brand pages print text from data files, and that
// text sometimes holds a web address with no space in it. A word that long
// cannot wrap by default, so on a phone it pushed the page body wider than the
// screen and the page scrolled sideways. These pages are checked on every build
// because their text is edited often.
const PHONE = { width: 360, height: 800 };
// Every page is measured on a small phone, the common Android width and a recent iPhone.
const WIDTHS = [320, 360, 390];
const read = (file: string) => JSON.parse(fs.readFileSync(path.join(process.cwd(), file), "utf8"));
const posts: { slug: string; sections?: unknown[] }[] = read("data/blog-guides.json").posts;
const tierA: Record<string, { path: string }> = read("data/tier-a-money-page-v2.json").routes;

const blogRoutes = posts.map((post) => `/blog/${post.slug}`);
const tierARoutes = Object.values(tierA).map((route) => route.path);
const ROUTES = [...tierARoutes, ...blogRoutes];
const BATCH = 7;

// A long address like the ones that broke the pages; no space, so it cannot wrap by default.
const LONG_ADDRESS = `support.example.com/${"very-long-help-page-name/".repeat(4)}answer/17422238`;

// How far the page body (#main-content) sticks out past the right edge of the
// screen, in pixels; 0 or less means it fits. The site header is not part of
// this number. Its menu button already runs off a 320px screen, and off a 360px
// one when the machine shows a wider font; that is a separate problem, and it
// must neither hide nor fake a result here.
const bodySpill = (page: Page) =>
  page.evaluate(() => {
    const body = document.querySelector("#main-content")!;
    const right = body.getBoundingClientRect().left + body.clientLeft + body.scrollWidth;
    return Math.round(right - document.documentElement.clientWidth);
  });

// The site's own web fonts may load, as on a real phone and as in the other
// layout checks of this suite. Without them the text is drawn in whichever font
// the test machine happens to have, so the same page measures differently on
// different machines. Every other outside request is blocked.
async function phone(page: Page) {
  await page.setViewportSize(PHONE);
  await page.route(/^https?:\/\/(?!(localhost|fonts\.googleapis\.com|fonts\.gstatic\.com)[:/])/, (route) => route.abort());
}

async function open(page: Page, route: string) {
  await page.goto(route, { waitUntil: "networkidle" });
  // The React app has replaced the crawler HTML, so the layout measured is the one a visitor sees.
  await expect(page.locator("#prerender-shell")).toHaveCount(0);
  await expect(page.locator("#main-content")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

async function resize(page: Page, width: number) {
  await page.setViewportSize({ width, height: PHONE.height });
  // Two frames, so anything that reacts to the new width has been drawn.
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(null)))));
}

test("the lists this check reads are not empty", () => {
  expect(blogRoutes.length).toBeGreaterThan(0);
  expect(tierARoutes).toEqual(expect.arrayContaining(["/claude-pro-bangladesh", "/gemini-advanced-bangladesh"]));
});

for (let start = 0; start < ROUTES.length; start += BATCH) {
  const batch = ROUTES.slice(start, start + BATCH);
  test(`the body of brand and guide pages ${start + 1} to ${start + batch.length} of ${ROUTES.length} fits a phone screen`, async ({ page }) => {
    test.setTimeout(120_000);
    await phone(page);
    const wide: string[] = [];
    for (const route of batch) {
      await page.setViewportSize(PHONE);
      await open(page, route);
      for (const width of WIDTHS) {
        await resize(page, width);
        const extra = await bodySpill(page);
        if (extra > 0) wide.push(`${route} at ${width}px: the page body is ${extra}px wider than the screen`);
      }
    }
    expect(wide).toEqual([]);
  });
}

for (const route of tierARoutes) {
  test(`${route}: a long web address wraps inside its quick-answer card`, async ({ page }) => {
    await phone(page);
    await open(page, route);
    const cards = page.locator('section[aria-label$="quick answer"] article');
    await expect(cards).toHaveCount(3);
    // In the large line a web address may wrap after each of its slashes, and nothing else may:
    // a price such as "$200/year" stays in one piece.
    const lines = await cards.evaluateAll((elements) => elements.map((element) => {
      const line = element.querySelectorAll("p")[1];
      const addresses = (line.textContent ?? "").split(/\s+/).filter((word) => /^[("']?[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}\//i.test(word));
      return { text: line.textContent, addressSlashes: addresses.join("").split("/").length - 1, breaks: line.querySelectorAll("wbr").length };
    }));
    for (const line of lines) expect(line.breaks, line.text ?? "").toBe(line.addressSlashes);

    // Put the address in the large line of every card, whatever the page says today.
    await cards.evaluateAll((elements, address) => {
      for (const element of elements) element.querySelectorAll("p")[1].textContent = `Billed by the provider; the price is on ${address}`;
    }, LONG_ADDRESS);

    expect(await bodySpill(page)).toBeLessThanOrEqual(0);
    const boxes = await cards.evaluateAll((elements) => elements.map((element) => ({
      right: Math.round(element.getBoundingClientRect().right),
      spills: element.scrollWidth - element.clientWidth,
    })));
    for (const box of boxes) {
      expect(box.right).toBeLessThanOrEqual(PHONE.width);
      expect(box.spills).toBeLessThanOrEqual(0);
    }

    // Side by side on a desktop, the address must not run out of its card into the next one.
    await resize(page, 1280);
    const desktop = await cards.evaluateAll((elements) => elements.map((element) => element.scrollWidth - element.clientWidth));
    expect(Math.max(...desktop)).toBeLessThanOrEqual(0);
  });
}

test("a blog guide wraps a long web address in a paragraph, a bullet and an answer", async ({ page }) => {
  const post = posts.find((candidate) => candidate.sections?.length);
  expect(post, "a guide with article sections").toBeTruthy();
  await phone(page);
  await open(page, `/blog/${post!.slug}`);
  const article = page.locator("#main-content");
  // Whatever the guide says today, add the address as body text in the places guides use.
  await article.evaluate((element, address) => {
    for (const tag of ["p", "li"]) {
      const added = document.createElement(tag);
      added.textContent = `Source: ${address}`;
      const sample = element.querySelector(`[data-testid="blog-article"] ${tag}`) ?? element.querySelector(tag);
      (sample?.parentElement ?? element).appendChild(added);
    }
    const heading = element.querySelector("h1");
    if (heading) heading.textContent = `${heading.textContent} ${address}`;
  }, LONG_ADDRESS);
  expect(await bodySpill(page)).toBeLessThanOrEqual(0);
});
