import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

// Product pages bring most of the search visitors. The setup + training offer must sit next to the plan, before the long
// guide, and its WhatsApp button must name the package and the tool so staff can tell a service enquiry from a plan order.

const services = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/services.json"), "utf8")) as {
  services: { slug: string; name: string; priceBdt: number }[];
};
const setup = services.services.find((service) => service.slug === "ai-workspace-setup-training");

const PAGES = [
  { path: "/product/cartesia-bangladesh", tool: "Cartesia" },
  { path: "/product/google-ai-ultra-bangladesh", tool: "Google AI Ultra" },
];

for (const { path: pagePath, tool } of PAGES) {
  test(`${pagePath}: setup help sits before the buying-flow section and asks on WhatsApp by name`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(pagePath);

    const strip = page.getByTestId("service-upsell");
    await expect(strip).toBeVisible();
    await expect(strip).toHaveCount(1);

    // The price on the strip is the published service price, not a second copy that can drift.
    expect(setup, "setup + training package is published").toBeTruthy();
    await expect(strip.getByRole("link", { name: /Setup \+ training/ })).toContainText(
      `BDT ${Number(setup!.priceBdt).toLocaleString("en-US")}`,
    );

    const flow = page.getByRole("heading", { name: "How the current buying flow works" });
    await expect(flow).toBeVisible();
    const stripBox = await strip.boundingBox();
    const flowBox = await flow.boundingBox();
    expect(stripBox && flowBox && stripBox.y < flowBox.y, "strip comes before the buying-flow section").toBe(true);

    const button = page.getByTestId("service-upsell-whatsapp");
    await expect(button).toBeVisible();
    const href = new URL((await button.getAttribute("href")) as string);
    expect(href.hostname).toBe("wa.me");
    expect(href.pathname).toBe("/8801865385348");
    expect(href.searchParams.get("text")).toBe(
      `Hi AI Premium Shop, I want to know about the ${setup!.name} package for ${tool}.`,
    );
  });
}

test("the setup help button reports one service lead per click", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/product/cartesia-bangladesh");
  await expect(page.getByTestId("service-upsell-whatsapp")).toBeVisible();

  const calls = await page.evaluate(() => {
    const seen: { gtag: unknown[][]; fbq: unknown[][] } = { gtag: [], fbq: [] };
    const target = window as unknown as {
      gtag: (...args: unknown[]) => void;
      fbq: (...args: unknown[]) => void;
    };
    target.gtag = (...args) => seen.gtag.push(args);
    target.fbq = (...args) => seen.fbq.push(args);
    document.addEventListener("click", (event) => event.preventDefault(), { capture: true });
    document.querySelector<HTMLAnchorElement>('[data-testid="service-upsell-whatsapp"]')?.click();
    return seen;
  });

  expect(calls.gtag).toEqual([
    [
      "event",
      "whatsapp_click",
      {
        product_name: "ai-workspace-setup-training",
        page_path: "/product/cartesia-bangladesh",
        button_location: "product_service_upsell",
      },
    ],
  ]);
  expect(calls.fbq).toEqual([["track", "Lead", { content_name: "ai-workspace-setup-training" }]]);
});

// The single-plan money pages carry the same offer. The plan comparison hub does not.
const MONEY_PAGES = [
  { path: "/chatgpt-go-bangladesh", tool: "ChatGPT Go" },
  { path: "/chatgpt-plus-bangladesh", tool: "ChatGPT Plus" },
  { path: "/chatgpt-business-bangladesh", tool: "ChatGPT Business" },
  { path: "/claude-pro-bangladesh", tool: "Claude Pro" },
  { path: "/gemini-advanced-bangladesh", tool: "Google AI Pro" },
];

for (const { path: pagePath, tool } of MONEY_PAGES) {
  test(`${pagePath}: one setup strip that fits a phone and names ${tool}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(pagePath);

    const strip = page.getByTestId("service-upsell");
    await expect(strip).toHaveCount(1);
    await expect(strip).toBeVisible();
    await expect(strip.getByRole("link", { name: /Setup \+ training/ })).toContainText(
      `BDT ${Number(setup!.priceBdt).toLocaleString("en-US")}`,
    );

    const button = page.getByTestId("service-upsell-whatsapp");
    const href = new URL((await button.getAttribute("href")) as string);
    expect(href.pathname).toBe("/8801865385348");
    expect(href.searchParams.get("text")).toBe(
      `Hi AI Premium Shop, I want to know about the ${setup!.name} package for ${tool}.`,
    );

    const box = await button.boundingBox();
    expect(box && box.x >= 0 && box.x + box.width <= 390 && box.height >= 44, "button fits the screen and is tappable").toBe(true);
  });
}

test("the plan comparison hub has no setup strip", async ({ page }) => {
  await page.goto("/chatgpt-plans-bangladesh");
  await expect(page.getByRole("heading", { name: "Go vs Plus vs Pro vs Business" }).first()).toBeVisible();
  await expect(page.getByTestId("service-upsell")).toHaveCount(0);
});
