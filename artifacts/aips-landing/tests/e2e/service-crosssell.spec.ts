import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

// Subscription readers are sent to the AI services. Blog posts and /products carry one compact Bangla strip with four
// business services; product pages carry the setup strip, plus the team workshop on business-type plans.
// Every price shown must be the one in data/services.json.

const services = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/services.json"), "utf8")) as {
  services: { slug: string; name: string; priceBdt: number }[];
};
const price = (slug: string) => {
  const service = services.services.find((item) => item.slug === slug);
  expect(service, `${slug} is published in services.json`).toBeTruthy();
  return `BDT ${Number(service!.priceBdt).toLocaleString("en-US")}`;
};

const CROSS_SELL = ["ai-customer-support-assistant", "lead-automation-setup", "custom-ai-agent-workflow-build", "business-website-pro"];
const STRIP_PAGES = [
  { path: "/blog/pay-ai-tools-bkash-bangladesh", location: "blog_service_crosssell" },
  { path: "/products", location: "products_service_crosssell" },
];

async function captureAnalytics(page: Page, selector: string) {
  return page.evaluate((target) => {
    const seen: unknown[][] = [];
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (...args) => seen.push(args);
    (window as unknown as { fbq: () => void }).fbq = () => {};
    document.addEventListener("click", (event) => event.preventDefault(), { capture: true });
    document.querySelector<HTMLAnchorElement>(target)?.click();
    return seen;
  }, selector);
}

for (const { path: pagePath, location } of STRIP_PAGES) {
  test.describe(pagePath, () => {
    test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

    test("one Bangla services strip, four services with prices from services.json, fits a phone", async ({ page }) => {
      await page.goto(pagePath, { waitUntil: "load" });
      const strip = page.getByTestId("service-crosssell");
      await expect(strip).toHaveCount(1);
      await expect(strip.getByRole("heading", { name: "ব্যবসার জন্য AI সেবা" })).toBeVisible();

      const cards = strip.locator("a[data-service-slug]");
      await expect(cards).toHaveCount(CROSS_SELL.length);
      for (const slug of CROSS_SELL) {
        const card = strip.locator(`a[data-service-slug="${slug}"]`);
        await expect(card).toHaveAttribute("href", `/services/${slug}`);
        await expect(card).toContainText(price(slug));
      }
      await expect(strip.getByRole("link", { name: /সব সেবা/ })).toHaveAttribute("href", "/services");

      // Nothing in the strip pushes the page sideways, and the WhatsApp button is a real tap target.
      await strip.scrollIntoViewIfNeeded();
      const overflow = await strip.evaluate((el) => [...el.querySelectorAll<HTMLElement>("*")].some((child) => child.getBoundingClientRect().right > window.innerWidth + 1));
      expect(overflow, "no element of the strip runs past the screen edge").toBe(false);
      const button = await strip.getByTestId("service-crosssell-whatsapp").boundingBox();
      expect(button && button.height >= 44, "WhatsApp button is at least 44 px tall").toBe(true);
    });

    test("a service click sends service_crosssell_click; WhatsApp sends whatsapp_click", async ({ page }) => {
      await page.goto(pagePath, { waitUntil: "load" });
      await expect(page.getByTestId("service-crosssell")).toBeVisible();

      const card = await captureAnalytics(page, '[data-testid="service-crosssell"] a[data-service-slug="lead-automation-setup"]');
      expect(card).toEqual([
        ["event", "service_crosssell_click", { service_slug: "lead-automation-setup", page_path: pagePath, button_location: location }],
      ]);

      const whatsapp = await captureAnalytics(page, '[data-testid="service-crosssell-whatsapp"]');
      expect(whatsapp).toEqual([
        ["event", "whatsapp_click", { product_name: "business-ai-services", page_path: pagePath, button_location: location }],
      ]);
      const href = new URL((await page.getByTestId("service-crosssell-whatsapp").getAttribute("href")) as string);
      expect(href.hostname).toBe("wa.me");
      expect(href.pathname).toBe("/8801865385348");
    });
  });
}

// Business-type plans get the team workshop next to setup + training; personal tools do not.
const TEAM_PAGES = ["/product/google-workspace-ai-admin-setup-bangladesh", "/product/claude-pro-bangladesh", "/chatgpt-business-bangladesh"];

for (const pagePath of TEAM_PAGES) {
  test(`${pagePath}: setup strip also offers the team workshop at the published price`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(pagePath);
    const strip = page.getByTestId("service-upsell");
    await expect(strip).toHaveCount(1);
    const team = strip.getByTestId("service-upsell-team");
    await expect(team).toBeVisible();
    await expect(team).toHaveAttribute("href", "/services/team-ai-training-workshop");
    await expect(team).toContainText(price("team-ai-training-workshop"));
  });
}

test("a personal tool's product page has no team workshop link", async ({ page }) => {
  await page.goto("/product/cartesia-bangladesh");
  await expect(page.getByTestId("service-upsell")).toBeVisible();
  await expect(page.getByTestId("service-upsell-team")).toHaveCount(0);
});

test("the setup link on a product page sends service_crosssell_click", async ({ page }) => {
  await page.goto("/product/cartesia-bangladesh");
  await expect(page.getByTestId("service-upsell")).toBeVisible();
  const calls = await captureAnalytics(page, '[data-testid="service-upsell"] a[href="/services/ai-workspace-setup-training"]');
  expect(calls).toEqual([
    ["event", "service_crosssell_click", { service_slug: "ai-workspace-setup-training", page_path: "/product/cartesia-bangladesh", button_location: "product_service_upsell" }],
  ]);
});
