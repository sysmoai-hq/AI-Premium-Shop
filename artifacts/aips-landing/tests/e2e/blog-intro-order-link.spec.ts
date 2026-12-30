import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

// The two posts with Google clicks (Search Console, 28 days to 2026-12-01),
// plus one short guide with a long title, plus the mod APK guide: the page with
// the most visits from Google in Cloudflare Web Analytics (30 days to 2026-12-25).
const posts = [
  "/blog/pay-ai-tools-bkash-bangladesh",
  "/blog/claude-code-price-bangladesh",
  "/blog/cartesia-ai-bangladesh-guide",
  "/blog/buy-ai-tools-without-international-card-bangladesh",
  "/blog/chatgpt-premium-mod-apk-bangladesh",
];

// A phone browser's own bars take part of the 844 px viewport.
const VISIBLE_HEIGHT = 700;

for (const path of posts) {
  test(`${path} shows an order link on the first phone screen`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);

    const link = page.getByTestId("blog_intro_whatsapp");
    await expect(link).toBeVisible();
    await expect
      .poll(async () => {
        const box = await link.boundingBox();
        return box ? box.y + box.height : Number.POSITIVE_INFINITY;
      })
      .toBeLessThanOrEqual(VISIBLE_HEIGHT);

    // On a first visit the cookie banner is up: the link must still be tappable.
    await expect
      .poll(() => link.evaluate((element) => {
        const box = element.getBoundingClientRect();
        const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
        return element === hit || element.contains(hit);
      }))
      .toBe(true);
    // Layout reports sub-pixel heights (CI measured 43.99997 for a 44 px box), so compare the rounded height.
    expect(Math.round((await link.boundingBox())!.height)).toBeGreaterThanOrEqual(44);

    const href = new URL((await link.getAttribute("href")) as string);
    expect(href.hostname).toBe("wa.me");
    expect(href.pathname).toBe("/8801865385348");
    expect(href.searchParams.get("text")).toContain("টাকা দেওয়ার আগে");
    expect(href.searchParams.get("text")).toContain(path);
  });
}

test("the intro link reports one whatsapp_click with its own location", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/blog/pay-ai-tools-bkash-bangladesh", { waitUntil: "networkidle" });
  await expect(page.getByTestId("blog_intro_whatsapp")).toBeVisible();
  // The sitewide listener is installed only after cookie consent.
  await page.getByRole("button", { name: "Accept" }).click();
  await expect(page.getByRole("button", { name: "Accept" })).toHaveCount(0);

  const calls = await page.evaluate(() => {
    const seen: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args) => seen.push(args);
    document.addEventListener("click", (event) => event.preventDefault(), { capture: true });
    document.querySelector<HTMLAnchorElement>('[data-testid="blog_intro_whatsapp"]')?.click();
    return seen;
  });

  expect(calls).toEqual([
    [
      "event",
      "whatsapp_click",
      {
        product_name: "unknown",
        page_path: "/blog/pay-ai-tools-bkash-bangladesh",
        button_location: "blog_intro_whatsapp",
      },
    ],
  ]);
});

test("a post about one product also links to its price page from the intro", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/blog/cartesia-ai-bangladesh-guide");
  await expect(page.getByTestId("blog_intro_prices")).toHaveAttribute("href", "/product/cartesia-bangladesh");

  // The bKash guide leads to ChatGPT Plus and the Claude Code guide to the Claude plans (2026-12-29).
  await page.goto("/blog/pay-ai-tools-bkash-bangladesh");
  await expect(page.getByTestId("blog_intro_prices")).toHaveAttribute("href", "/chatgpt-plus-bangladesh");
  await page.goto("/blog/claude-code-price-bangladesh");
  await expect(page.getByTestId("blog_intro_prices")).toHaveAttribute("href", "/claude-pro-bangladesh");

  // A guide without one product keeps only the WhatsApp link.
  await page.goto("/blog/buy-ai-tools-without-international-card-bangladesh");
  await expect(page.getByTestId("blog_intro_whatsapp")).toBeVisible();
  await expect(page.getByTestId("blog_intro_prices")).toHaveCount(0);
});

test("the mod APK guide quotes the governed ChatGPT Go price and links to its price page", async ({ page, request }) => {
  // The price comes from the pricing source of truth, so this test follows a price change
  // instead of pinning a number; the article validator makes the article follow it too.
  const pricing = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "../../ops/ssot/pricing-v2.json"), "utf8")) as { rules: { id: string; fixed_bdt?: number }[] };
  const monthly = pricing.rules.find((rule) => rule.id === "chatgpt-go")!.fixed_bdt!;
  const price = `BDT ${monthly.toLocaleString("en-US")} per month`;
  const slug = "chatgpt-premium-mod-apk-bangladesh";

  // What a crawler reads: the price in the article and in the FAQ structured data, and a link to the price page.
  const html = await (await request.get(`/blog/${slug}/index.html`)).text();
  expect(html.split(price).length - 1).toBeGreaterThanOrEqual(3);
  expect(html).toContain('<a href="/chatgpt-go-bangladesh">View current plans and prices</a>');

  // What a phone visitor sees.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/blog/${slug}`);
  await expect(page.getByTestId("blog_intro_prices")).toHaveAttribute("href", "/chatgpt-go-bangladesh");
  const article = page.getByTestId("blog-article");
  await expect(article).toContainText(price);
  await expect(article.getByRole("link", { name: "View plans and prices" })).toHaveAttribute("href", "/chatgpt-go-bangladesh");
});
