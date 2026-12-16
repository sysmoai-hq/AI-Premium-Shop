import { expect, test } from "@playwright/test";

const BLOCKED = [
  "30-day warranty", "30 day warranty", "replacement guarantee", "instant delivery", "5-15 min", "5–15 min", "5-30 min", "5–30 min",
  "trusted by", "best seller", "bestseller", "% off", "authorized reseller", "official reseller", "official distributor", "exclusive promotional rate",
  "lifetime support", "guaranteed activation", "guaranteed delivery",
];

const CLAUDE_DESCRIPTION = "Claude AI pricing in Bangladesh: compare the AI Premium Shop Claude Pro subscription, Anthropic's $20/month Pro reference, bKash/Nagad and buying checks.";
const GOOGLE_DESCRIPTION = "Gemini Pro (Google AI Pro) price in Bangladesh: the current AI Premium Shop listing in BDT, bKash or Nagad payment, Google's plan facts and FAQ.";

function assertBlockedAbsent(text: string) {
  const lower = text.toLowerCase();
  for (const phrase of BLOCKED) expect(lower).not.toContain(phrase.toLowerCase());
}

test("Claude Pro V2 removes shared Anthropic commerce and separates provider references", async ({ page }) => {
  await page.goto("/claude-pro-bangladesh", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1, name: "Claude Pro subscription and pricing in Bangladesh, paid via bKash" })).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", CLAUDE_DESCRIPTION);
  const main = page.getByRole("main");
  const text = await main.innerText();
  expect(text).toContain("$20/month or $200/year");
  expect(text).toContain("$100/month for Max; $200/month for Ultra (formerly Max 20x)");
  expect(text).toContain("bKash");
  expect(text).toContain("Nagad");
  expect(text).toMatch(/৳[0-9,]+\/month/);
  expect(text.toLowerCase()).toContain("shared anthropic account rows are not published");
  expect(text.toLowerCase()).not.toContain("premium shared");
  expect(text.toLowerCase()).not.toContain("starter shared");
  expect(text.toLowerCase()).not.toContain("shared access");
  await expect(page.getByRole("link", { name: /Anthropic — Consumer Terms of Service/i })).toBeVisible();
  assertBlockedAbsent(text);
});

test("Google AI Pro V2 keeps legacy canonical, offers no shared listing and keeps the family sharing caveat", async ({ page }) => {
  await page.goto("/gemini-advanced-bangladesh", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1, name: "Gemini Pro (Google AI Pro) Price in Bangladesh" })).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", GOOGLE_DESCRIPTION);
  const main = page.getByRole("main");
  const text = await main.innerText();
  expect(text).toContain("$19.99/month on the current Google One plan page");
  expect(text).toContain("bKash");
  expect(text).toContain("Nagad");
  expect(text).toMatch(/৳[0-9,]+\/month/);
  expect(text.toLowerCase()).toContain("legacy gemini advanced");
  expect(text.toLowerCase()).toContain("compute-based");
  expect(text.toLowerCase()).toContain("select ai benefits");
  expect(text.toLowerCase()).toContain("must not be assumed");
  expect(text.toLowerCase()).toContain("google family sharing");
  expect(text.toLowerCase()).toContain("provider-authorized resale");
  expect(text.toLowerCase()).not.toContain("shared listing");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://aipremiumshop.com/gemini-advanced-bangladesh");
  assertBlockedAbsent(text);
});

test("Claude crawler artifact matches V2 evidence and contains no shared offer", async ({ request }) => {
  const response = await request.get("/claude-pro-bangladesh/index.html");
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  const lower = html.toLowerCase();
  expect(html).toContain("<title>Claude Pro Subscription in Bangladesh via bKash | AI Premium Shop</title>");
  expect(html).toContain(`<meta name="description" content="${CLAUDE_DESCRIPTION}" />`);
  expect(html).toContain('rel="canonical" href="https://aipremiumshop.com/claude-pro-bangladesh"');
  expect(html).toContain("$20/month or $200/year");
  expect(lower).toContain("anthropic consumer terms");
  expect(lower).toContain("shared anthropic account rows are not published");
  expect(lower).not.toContain("premium shared");
  expect(lower).not.toContain("starter shared");
  expect(lower).not.toContain("shared access");
  expect(lower).not.toContain('"@type":"faqpage"');
  assertBlockedAbsent(html);
});

test("Google AI Pro crawler artifact preserves exact canonical and sharing caveat", async ({ request }) => {
  const response = await request.get("/gemini-advanced-bangladesh/index.html");
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  const lower = html.toLowerCase();
  expect(html).toContain("<title>Gemini Pro (Google AI Pro) Price in Bangladesh | AI Premium Shop</title>");
  expect(html).toContain(`<meta name="description" content="${GOOGLE_DESCRIPTION}" />`);
  expect(html).toContain('rel="canonical" href="https://aipremiumshop.com/gemini-advanced-bangladesh"');
  expect(html).toContain("$19.99/month on the current Google One plan page");
  expect(lower).toContain("legacy gemini advanced");
  expect(lower).toContain("must not be assumed");
  expect(lower).toContain("google family sharing");
  expect(lower).toContain("provider-authorized resale");
  expect(lower).toContain("compute-based");
  expect(lower).not.toContain('"@type":"faqpage"');
  assertBlockedAbsent(html);
});

test("GO4 sitemap lastmod changes only the two material Tier-A routes", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBeTruthy();
  const xml = await response.text();
  for (const slug of ["claude-pro-bangladesh", "gemini-advanced-bangladesh"]) {
    const escaped = slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const block = xml.match(new RegExp(`<url>\\s*<loc>https://aipremiumshop\\.com/${escaped}<\\/loc>[\\s\\S]*?<\\/url>`));
    expect(block, `${slug} sitemap block`).not.toBeNull();
    expect(block?.[0]).toContain("<lastmod>2026-09-07</lastmod>");
  }
  expect(xml).not.toContain("<changefreq>");
  expect(xml).not.toContain("<priority>");
});

for (const [path, id, count] of [["/claude-pro-bangladesh", "claude-pro-faq", 12], ["/gemini-advanced-bangladesh", "google-ai-pro-faq", 7]] as const) {
  test(`${path} answers buyer questions with the listed price and no shared wording`, async ({ page }) => {
    await page.goto(path);
    const section = page.locator(`section[aria-labelledby="${id}"]`);
    await expect(section.locator("h3")).toHaveCount(count);
    await expect(section).toContainText("bKash");
    await expect(section).toContainText(/৳[0-9,]+\/month/);
    await expect(section).not.toContainText("{price}");
    await expect(section).not.toContainText(/shared/i);
  });
}
