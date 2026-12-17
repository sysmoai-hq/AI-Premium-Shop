import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect, type Page } from "@playwright/test";

// The AI tools directory: every price shown must be a price of this build's
// public catalog, closed products must never be offered, and the pages must
// work with and without JavaScript, on a phone too.

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (file: string) => JSON.parse(fs.readFileSync(path.join(APP, file), "utf8"));
type Record = { slug: string; name: string; price?: number | null; requestPrice?: boolean };
const taka = (amount: number) => `৳${amount.toLocaleString("en-US")}`;

const catalog: Record[] = read("data/public-products.json").products;
const map: { [slug: string]: { plan?: string[]; closed: boolean } } = read("data/ai-directory/aips-map.json").tools;
const meta = read("data/ai-directory/meta.json");
const pricedPlans = (slug: string) =>
  catalog.filter((r) => map[slug]?.plan?.includes(r.slug) && !r.requestPrice && Number(r.price) > 0);

function collectPageErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  return errors;
}

// `vite preview` has no /api/*: the assistant's readiness check would log a 404.
test.beforeEach(async ({ page }) => {
  await page.route("**/api/concierge", (r) => r.fulfill({ json: { ok: true, ready: false } }));
});

test("hub lists every category and need, and search finds a tool with its shop price", async ({ page }) => {
  const errors = collectPageErrors(page);
  await page.goto("/ai-tools", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1, name: "AI Tools Directory" })).toBeVisible();
  const main = page.locator("main");
  await expect(main.locator('a[href^="/ai-tools/category/"]').first()).toBeVisible();
  for (const category of meta.categories) {
    await expect(main.locator(`a[href="/ai-tools/category/${category.key}"]`)).toHaveCount(1);
  }
  for (const need of meta.needs) await expect(main.locator(`a[href="/ai-tools/need/${need.key}"]`)).toHaveCount(1);

  await page.getByRole("searchbox").fill("chatgpt");
  const row = main.locator('a[href="/ai-tools/category/assistants#chatgpt"]').first();
  await expect(row).toContainText(taka(Math.min(...pricedPlans("chatgpt").map((r) => Number(r.price)))));
  expect(errors).toEqual([]);
});

test("a category page shows exactly the catalog plans of a tool and opens at the linked card", async ({ page }) => {
  const errors = collectPageErrors(page);
  await page.goto("/ai-tools/category/assistants#chatgpt", { waitUntil: "networkidle" });
  const card = page.locator("article#chatgpt");
  await expect(card).toBeInViewport();
  const plans = pricedPlans("chatgpt");
  expect(plans.length).toBeGreaterThan(0);
  for (const plan of plans) await expect(card.getByRole("link", { name: new RegExp(taka(Number(plan.price))) }).first()).toBeVisible();
  await expect(card.getByRole("heading", { name: "Limits to know" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("a product its maker has closed is labelled and never priced", async ({ page }) => {
  const closed = Object.entries(map).filter(([, entry]) => entry.closed && entry.plan?.length);
  expect(closed.length).toBeGreaterThan(0);
  const [slug, entry] = closed[0];
  await page.goto(`/ai-tools/category/${(entry as { category?: string }).category}`, { waitUntil: "networkidle" });
  const card = page.locator(`article#${slug}`);
  await expect(card).toContainText("No longer available from the provider");
  await expect(card).not.toContainText("৳");
  await expect(card.locator('a[href^="https://wa.me/"]')).toHaveCount(0);
});

test("a product the shop does not offer is never badged as in the catalog", async ({ page }) => {
  const reference = new Set<string>(read("data/informational-products.json").products.map((p: { slug: string }) => p.slug));
  const found = Object.entries(map).find(
    ([, entry]) => !entry.closed && entry.plan?.length && entry.plan.every((family) => reference.has(family)) && !(entry as { service?: string[] }).service?.length,
  );
  expect(found).toBeTruthy();
  const [slug, entry] = found!;
  await page.goto(`/ai-tools/category/${(entry as { category?: string }).category}`, { waitUntil: "networkidle" });
  const card = page.locator(`article#${slug}`);
  await expect(card).toContainText("Not currently offered");
  await expect(card).not.toContainText("In our catalog");
  await expect(card).not.toContainText("৳");
});

test("setup help is shown as a service, not as a subscription", async ({ page }) => {
  const entry = map["hubspot"] as unknown as { category: string; service?: string[] };
  expect(entry.service).toContain("hubspot-starter-bangladesh");
  await page.goto(`/ai-tools/category/${entry.category}`, { waitUntil: "networkidle" });
  await expect(page.locator("article#hubspot")).toContainText("Setup service available");
});

// A lost space between two class names silently drops both styles.
for (const [route, sibling] of [["/", "/pricing"], ["/pricing", "/blog"]]) {
  test(`the directory link in the header of ${route} looks like its neighbours`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(route, { waitUntil: "networkidle" });
    const look = (href: string) =>
      page.locator(`header nav[aria-label="Primary"] a[href="${href}"]`).filter({ visible: true }).evaluate((el) => {
        const style = getComputedStyle(el);
        return [style.fontSize, style.color, style.paddingLeft].join(" | ");
      });
    expect(await look("/ai-tools")).toBe(await look(sibling));
  });
}

test("filters and the Bangla switch change what is shown", async ({ page }) => {
  await page.goto("/ai-tools/category/assistants", { waitUntil: "networkidle" });
  const cards = page.locator("main article");
  const all = await cards.count();
  await page.getByLabel("Only tools with our prices").check();
  const priced = await cards.count();
  expect(priced).toBeGreaterThan(0);
  expect(priced).toBeLessThan(all);
  await page.getByRole("button", { name: "বাংলা", exact: true }).click();
  await expect(page.locator("article#chatgpt")).toContainText("যেসব কাজে ভালো");
});

test("a need page links each tool to its full record", async ({ page }) => {
  const errors = collectPageErrors(page);
  const need = meta.needs.find((item: { key: string }) => item.key === "study");
  await page.goto(`/ai-tools/need/${need.key}`, { waitUntil: "networkidle" });
  await expect(page.locator('main li a[href^="/ai-tools/category/"]')).toHaveCount(need.count);
  expect(errors).toEqual([]);
});

test("crawlers get the full static page, and it is in the sitemap", async ({ request }) => {
  // The local preview server needs the file name; production serves the same file at the folder address.
  const html = await (await request.get("/ai-tools/category/assistants/index.html")).text();
  for (const plan of pricedPlans("chatgpt")) expect(html).toContain(taka(Number(plan.price)));
  expect(html).toContain('<link rel="canonical" href="https://aipremiumshop.com/ai-tools/category/assistants" />');
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>https://aipremiumshop.com/ai-tools</loc>");
  expect(sitemap.match(/<loc>https:\/\/aipremiumshop\.com\/ai-tools\//g)).toHaveLength(meta.categories.length + meta.needs.length);
});

for (const route of ["/", "/products", "/ai-tools", "/ai-tools/category/assistants", "/ai-tools/need/study"]) {
  test(`${route} fits a phone screen`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto(route, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

for (const width of [1024, 1280]) {
  test(`the desktop header fits at ${width}px and offers the directory`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const route of ["/", "/pricing"]) {
      await page.goto(route, { waitUntil: "networkidle" });
      const link = page.locator('header nav[aria-label="Primary"] a[href="/ai-tools"]');
      await expect(link).toBeVisible();
      const box = await link.boundingBox();
      expect(box!.height).toBeLessThan(48);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${route} scrolls sideways at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test("an unknown directory address is not a real page", async ({ page }) => {
  await page.goto("/ai-tools/category/does-not-exist", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).not.toContainText("AI Tools Directory");
});
