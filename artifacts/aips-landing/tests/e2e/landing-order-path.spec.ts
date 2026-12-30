import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

// The pages people reach from Google but did not order from: the home page and the guides. Each must show a price,
// the order steps and a WhatsApp button with a short Bangla message, without scrolling for the first two.

const phone = { width: 390, height: 844 };
// A phone browser's own bars take part of the 844 px viewport.
const VISIBLE_HEIGHT = 700;

const messagesOn = (page: Page) => page.locator('a[href*="wa.me/8801865385348"]').evaluateAll((links) =>
  links.map((link) => new URL((link as HTMLAnchorElement).href).searchParams.get("text") ?? ""));

const pricing = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "../../ops/ssot/pricing-v2.json"), "utf8")) as { rules: { id: string; fixed_bdt?: number }[] };
const goPrice = `৳${pricing.rules.find((rule) => rule.id === "chatgpt-go")!.fixed_bdt!.toLocaleString("en-US")}`;

test("home page: a price and the WhatsApp button are on the first phone screen", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto("/", { waitUntil: "networkidle" });

  const button = page.getByTestId("homepage-hero-whatsapp");
  await expect(button).toBeVisible();
  await expect.poll(async () => {
    const box = await button.boundingBox();
    return box ? box.y + box.height : Number.POSITIVE_INFINITY;
  }).toBeLessThanOrEqual(VISIBLE_HEIGHT);
  await expect(page.getByTestId("hero-quick-links")).toContainText(/৳[\d,]+/);

  const steps = page.getByTestId("order-steps");
  await expect(steps).toHaveCount(1);
  await expect(steps).toContainText("bKash, Nagad, Rocket, Upay");
  // The home page lists bundles and setup services too, so it must not promise the buyer's own account for all of them.
  await expect(steps).not.toContainText("নিজের account-এ");
  await expect(steps.getByRole("link", { name: "সমস্যা হলে কী হয়" })).toHaveAttribute("href", "/refund-policy");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("home page: no WhatsApp button opens an empty chat, and no maintainer wording is shown", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const messages = await messagesOn(page);
  expect(messages.length).toBeGreaterThan(3);
  for (const text of messages) expect(text).toContain("হ্যালো AI Premium Shop");
  await expect(page.locator("body")).not.toContainText(/public projection|public state|approved payment path|commercial or trust fact/i);
});

for (const { slug, name, price } of [
  { slug: "chatgpt-premium-mod-apk-bangladesh", name: "ChatGPT Go", price: goPrice },
  { slug: "cartesia-ai-bangladesh-guide", name: "Cartesia Pro", price: /৳[\d,]+/ },
  { slug: "buy-claude-pro-bangladesh", name: "Claude Pro", price: /৳[\d,]+/ },
]) {
  test(`/blog/${slug}: price on the button, order steps and a short Bangla message`, async ({ page }) => {
    await page.setViewportSize(phone);
    await page.goto(`/blog/${slug}`);

    await expect(page.getByTestId("blog_intro_prices")).toContainText(name);
    await expect(page.getByTestId("blog_intro_prices")).toContainText(price);
    await expect(page.getByTestId("order-steps")).toHaveCount(1);
    await expect(page.getByTestId("order-steps")).toContainText("নিজের account-এ");

    const text = new URL((await page.getByTestId("blog_intro_whatsapp").getAttribute("href")) as string).searchParams.get("text") ?? "";
    expect(text).toContain(`আমি ${name} নিতে চাই`);
    expect(text).toMatch(/৳[\d,]+/);
    expect(text).toContain(`/blog/${slug}`);
    expect((await messagesOn(page)).filter((message) => /^Hi[, ]/.test(message))).toEqual([]);
  });
}

test("a guide without one product shows no price and no order steps", async ({ page }) => {
  await page.goto("/blog/ai-voice-music-tools-bangladesh");
  await expect(page.getByTestId("blog_intro_whatsapp")).toBeVisible();
  await expect(page.getByTestId("blog_intro_prices")).toHaveCount(0);
  await expect(page.getByTestId("order-steps")).toHaveCount(0);
  const text = new URL((await page.getByTestId("blog_intro_whatsapp").getAttribute("href")) as string).searchParams.get("text") ?? "";
  expect(text).toContain("টাকা দেওয়ার আগে");
  expect(text).not.toContain("৳");
});
