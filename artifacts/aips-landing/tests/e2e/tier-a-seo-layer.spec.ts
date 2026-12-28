import { test, expect } from "@playwright/test";

function schemaNodes(raw: string[]) {
  return raw.flatMap((value) => {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return [];
    }
  });
}

function types(node: any): string[] {
  const value = node?.["@type"];
  return Array.isArray(value) ? value : value ? [value] : [];
}

async function jsonLd(page: import("@playwright/test").Page) {
  return schemaNodes(await page.locator('script[type="application/ld+json"]').allTextContents());
}

for (const route of [
  "/chatgpt-plus-bangladesh",
  "/claude-pro-bangladesh",
  "/gemini-advanced-bangladesh",
  "/midjourney-bangladesh",
  // Tier-A routes that also render a product guide: still exactly one Product node.
  "/perplexity-pro-bangladesh",
  "/github-copilot-bangladesh",
  "/grammarly-premium-bangladesh",
  "/supergrok-bangladesh",
]) {
  test(`${route} has hydrated Tier-A Product + Breadcrumb schema without protected merchant fields`, async ({ page }) => {
    await page.goto(route);
    const links = page.locator("[data-tier-a-internal-links]");
    await expect(links).toBeVisible();
    await expect(links.getByRole("heading", { name: "Compare related AI tools" })).toBeVisible();
    expect(await links.locator('a[href^="/"]').count()).toBeGreaterThanOrEqual(3);

    await expect(page.locator('script[data-tier-a-static="true"]')).toHaveCount(0);
    await expect(page.locator('script[data-tier-a-runtime="true"]')).toHaveCount(2);

    const nodes = await jsonLd(page);
    const products = nodes.filter((node) => types(node).includes("Product"));
    const breadcrumbs = nodes.filter((node) => types(node).includes("BreadcrumbList"));
    expect(products).toHaveLength(1);
    expect(breadcrumbs).toHaveLength(1);
    expect(products[0].url).toBe(`https://aipremiumshop.com${route}`);
    const productText = JSON.stringify(products[0]);
    expect(productText).not.toMatch(/"availability"|"shippingDetails"|"hasMerchantReturnPolicy"|"priceValidUntil"|"aggregateRating"|"review"|"dateModified"/i);
    if (products[0].offers) {
      expect(["Offer", "AggregateOffer"]).toContain(types(products[0].offers)[0]);
      expect(products[0].offers.priceCurrency).toBe("BDT");
    }
  });
}

for (const route of ["/suno-ai-bangladesh", "/elevenlabs-bangladesh", "/opus-clip-bangladesh"]) {
  test(`${route} renders its product guide with one Product node and FAQ schema`, async ({ page }) => {
    await page.goto(route);
    await expect(page.getByTestId("product-guide")).toBeVisible();
    const nodes = await jsonLd(page);
    expect(nodes.filter((node) => types(node).includes("Product"))).toHaveLength(1);
    expect(nodes.filter((node) => types(node).includes("FAQPage"))).toHaveLength(1);
  });
}

test("Suno search title and description state the subscription price for Bangladesh", async ({ page }) => {
  await page.goto("/suno-ai-bangladesh");
  await expect(page).toHaveTitle("Suno AI Subscription Price in Bangladesh (BD) | AI Premium Shop");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Pro is BDT 1,690 and Premier BDT 5,190 a month/);
  await expect(page.getByTestId("product-guide")).toContainText("1,690");
});

test("Midjourney keeps only governed commerce while blocked shared tiers stay absent", async ({ page }) => {
  await page.goto("/midjourney-bangladesh");
  await expect(page.locator("[data-tier-a-internal-links]")).toBeVisible();
  await expect(page.getByText(/Pro Shared|Premium Shared/i)).toHaveCount(0);
  const nodes = await jsonLd(page);
  const products = nodes.filter((node) => types(node).includes("Product"));
  expect(products).toHaveLength(1);
  expect(products[0].offers).toBeTruthy();
  expect(JSON.stringify(products[0])).not.toMatch(/authorized reseller|provider-authorized|aggregateRating|review/i);
});

test("Higgsfield remains inquiry-only and publishes only SSOT-approved payment methods", async ({ page }) => {
  await page.goto("/product/higgsfield-ai-bangladesh");
  await expect(page.getByText("Enquiry only — no payment is taken on this site.")).toBeVisible();
  await expect(page.locator("[data-tier-a-internal-links]")).toBeVisible();
  await expect(page.locator('script[data-tier-a-static="true"]')).toHaveCount(0);
  await expect(page.locator('script[data-tier-a-runtime="true"]')).toHaveCount(0);

  const bodyText = await page.locator("body").innerText();
  // Every SSOT-approved method is named (owner decision 2026-11-27 added Rocket, Upay and bank transfer).
  for (const method of [/bKash/i, /Nagad/i, /Rocket/i, /Upay/i, /bank transfer/i]) expect(bodyText).toMatch(method);
  expect(bodyText).not.toMatch(/\bUSDT\b|crypto/i);

  const nodes = await jsonLd(page);
  const products = nodes.filter((node) => types(node).includes("Product"));
  const breadcrumbs = nodes.filter((node) => types(node).includes("BreadcrumbList"));
  const faqPages = nodes.filter((node) => types(node).includes("FAQPage"));
  expect(products).toHaveLength(1);
  expect(breadcrumbs).toHaveLength(1);
  expect(products[0].offers).toBeUndefined();
  const schemaText = JSON.stringify(nodes);
  expect(schemaText).not.toMatch(/"availability"|"aggregateRating"|"review"/i);
  expect(schemaText).not.toMatch(/\bUSDT\b|crypto/i);
  expect(faqPages).toHaveLength(1);
  expect(schemaText).toMatch(/bKash/i);
  expect(schemaText).toMatch(/Nagad/i);
});
