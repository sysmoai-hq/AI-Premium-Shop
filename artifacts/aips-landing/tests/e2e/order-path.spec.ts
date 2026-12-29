import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

// The path from a product page to WhatsApp: three order steps in Bangla under the first button, one short message
// that names the plan and its price, and a count of button presses that does not depend on cookie consent.

const phone = { width: 390, height: 844 };

function message(href: string | null) {
  const url = new URL(href as string);
  expect(url.hostname).toBe("wa.me");
  expect(url.pathname).toBe("/8801865385348");
  return url.searchParams.get("text") ?? "";
}

async function fitsWidth(page: Page, testId: string) {
  return page.getByTestId(testId).evaluate((el) =>
    [el, ...el.querySelectorAll<HTMLElement>("*")].every((child) => child.getBoundingClientRect().right <= document.documentElement.clientWidth + 1));
}

for (const { path: route, button, name } of [
  { path: "/chatgpt-go-bangladesh", button: '[data-testid="brand-mobile-order"]', name: "ChatGPT Go" },
  { path: "/product/cartesia-bangladesh", button: '[data-testid="product-mobile-order"] a', name: "Cartesia" },
  { path: "/product/google-ai-ultra-bangladesh", button: '[data-testid="product-mobile-order"] a', name: "Google AI Ultra" },
]) {
  test(`${route}: order steps and a short Bangla message with the plan and price`, async ({ page }) => {
    await page.setViewportSize(phone);
    await page.goto(route);

    const steps = page.getByTestId("order-steps");
    await expect(steps).toHaveCount(1);
    await expect(steps).toBeVisible();
    await expect(steps.locator("li")).toHaveCount(3);
    await expect(steps).toContainText("bKash, Nagad, Rocket, Upay");
    await expect(steps).toContainText("নিজের account-এ");
    expect(await fitsWidth(page, "order-steps")).toBe(true);

    const text = message(await page.locator(button).first().getAttribute("href"));
    expect(text).toContain(name);
    expect(text).toMatch(/৳[\d,]+/);
    expect(text).toContain("টাকা দেওয়ার আগে");
    expect(text.length).toBeLessThan(260);

    // The floating button used to drop the plan and send a blank questionnaire from product pages.
    expect(message(await page.getByTestId("floating-whatsapp").getAttribute("href"))).toBe(text);
  });
}

test("a page without a published price shows no order steps and quotes no price", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto("/product/tabnine-bangladesh");
  await expect(page.getByTestId("product-mobile-order")).toBeVisible();
  await expect(page.getByTestId("order-steps")).toHaveCount(0);
  const text = message(await page.locator('[data-testid="product-mobile-order"] a').getAttribute("href"));
  expect(text).toContain("Tabnine");
  expect(text).not.toContain("৳");
});

test("product pages do not claim that support is not a bot", async ({ page }) => {
  await page.goto("/product/google-ai-ultra-bangladesh");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#main-content")).not.toContainText(/not a bot/i);
});

test("a WhatsApp press is counted once by page, before any cookie choice", async ({ page }) => {
  const counted: { url: string; method: string; body: string | null }[] = [];
  await page.route("**/api/wa-click/**", async (route) => {
    counted.push({ url: new URL(route.request().url()).pathname, method: route.request().method(), body: route.request().postData() });
    await route.fulfill({ status: 204 });
  });
  await page.setViewportSize(phone);
  await page.goto("/chatgpt-go-bangladesh");
  await expect(page.getByRole("button", { name: "Accept" })).toBeVisible();

  await page.evaluate(() => {
    document.addEventListener("click", (event) => event.preventDefault());
    document.querySelector<HTMLAnchorElement>('[data-testid="brand-mobile-order"]')?.click();
  });

  await expect.poll(() => counted.length).toBe(1);
  expect(counted[0].url).toBe("/api/wa-click/chatgpt-go-bangladesh");
  expect(counted[0].method).toBe("POST");
  expect(counted[0].body || "").toBe("");
});

test("/services opens with three packages in Bangla, priced from services.json", async ({ page }) => {
  const services = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/services.json"), "utf8")).services as { slug: string; priceBdt: number }[];
  await page.setViewportSize(phone);
  await page.goto("/services");
  const picks = page.getByTestId("business-start-picks");
  await expect(picks.locator("li")).toHaveCount(3);
  for (const slug of ["google-business-local-seo", "ai-workspace-setup-training", "team-ai-training-workshop"]) {
    const card = picks.locator(`li[data-service-slug="${slug}"]`);
    const service = services.find((item) => item.slug === slug)!;
    await expect(card).toContainText(`BDT ${service.priceBdt.toLocaleString("en-US")}`);
    await expect(card.getByRole("link", { name: "বিস্তারিত" })).toHaveAttribute("href", `/services/${slug}`);
    expect(message(await card.getByRole("link", { name: "WhatsApp-এ কথা বলুন" }).getAttribute("href"))).toContain("টাকা দেওয়ার আগে");
  }
  expect(await fitsWidth(page, "business-start-picks")).toBe(true);
});
