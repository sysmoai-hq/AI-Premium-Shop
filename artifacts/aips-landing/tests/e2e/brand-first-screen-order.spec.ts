import { expect, test } from "@playwright/test";

// Priced brand pages: the two custom money-page families and the generic template.
const priced = [
  "/chatgpt-plus-bangladesh",
  "/chatgpt-go-bangladesh",
  "/claude-pro-bangladesh",
  "/gemini-advanced-bangladesh",
  "/midjourney-bangladesh",
  "/elevenlabs-bangladesh",
];

// A phone browser's own bars take part of the 844 px viewport.
const VISIBLE_HEIGHT = 700;

for (const path of priced) {
  test(`${path} shows the order button on the first phone screen`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);

    const button = page.getByTestId("brand-mobile-order");
    await expect(button).toBeVisible();
    await expect
      .poll(async () => {
        const box = await button.boundingBox();
        return box ? box.y + box.height : Number.POSITIVE_INFINITY;
      })
      .toBeLessThanOrEqual(VISIBLE_HEIGHT);

    const href = new URL((await button.getAttribute("href")) as string);
    expect(href.hostname).toBe("wa.me");
    expect(href.pathname).toBe("/8801865385348");
    const message = href.searchParams.get("text") ?? "";
    expect(message).toContain("টাকা দেওয়ার আগে");
    expect(message).toMatch(/৳[\d,]+/);
  });
}

test("the first-screen button reports one lead per click", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/chatgpt-plus-bangladesh");
  const button = page.getByTestId("brand-mobile-order");
  await expect(button).toBeVisible();

  const calls = await page.evaluate(() => {
    const seen: { gtag: unknown[][]; fbq: unknown[][] } = { gtag: [], fbq: [] };
    const target = window as unknown as {
      gtag: (...args: unknown[]) => void;
      fbq: (...args: unknown[]) => void;
    };
    target.gtag = (...args) => seen.gtag.push(args);
    target.fbq = (...args) => seen.fbq.push(args);
    document.addEventListener("click", (event) => event.preventDefault(), { capture: true });
    document.querySelector<HTMLAnchorElement>('[data-testid="brand-mobile-order"]')?.click();
    return seen;
  });

  expect(calls.gtag).toEqual([
    [
      "event",
      "whatsapp_click",
      { product_name: "chatgpt-plus-bangladesh", page_path: "/chatgpt-plus-bangladesh", button_location: "brand_mobile_top" },
    ],
  ]);
  expect(calls.fbq).toEqual([["track", "Lead", { content_name: "chatgpt-plus-bangladesh" }]]);
});

test("a page with no published price keeps only the existing action", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  // Canva Pro since 2026-12-04: CapCut, the earlier sample, now publishes a plan price.
  await page.goto("/canva-pro-bangladesh");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByTestId("brand-mobile-order")).toHaveCount(0);
});

test("desktop does not repeat the order button", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/chatgpt-plus-bangladesh");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByTestId("brand-mobile-order")).toBeHidden();
});
