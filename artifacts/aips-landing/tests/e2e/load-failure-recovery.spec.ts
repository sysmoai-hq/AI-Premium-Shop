import { expect, test, type Page } from "@playwright/test";
import { AIPS_WHATSAPP_NUMBER } from "../../src/lib/whatsapp";

// One script file that does not arrive used to leave an empty screen with no
// way to order. These tests drop files on purpose.
const PRODUCT = "/product/cartesia-bangladesh";
const chunk = (name: string) => new RegExp(`/assets/${name}-[^/]+\\.js$`);

async function drop(page: Page, name: string, times = Number.POSITIVE_INFINITY) {
  const seen = { requests: 0 };
  await page.route(chunk(name), (route) => {
    seen.requests += 1;
    return seen.requests <= times ? route.abort("connectionreset") : route.continue();
  });
  return seen;
}

function countDocumentLoads(page: Page) {
  const loads = { count: 0 };
  page.on("request", (request) => {
    if (request.isNavigationRequest() && request.frame() === page.mainFrame()) loads.count += 1;
  });
  return loads;
}

async function expectOrderLink(page: Page, testId: string) {
  const href = new URL((await page.getByTestId(testId).locator("xpath=descendant-or-self::a[contains(@href,'wa.me')]").first().getAttribute("href")) as string);
  expect(href.hostname).toBe("wa.me");
  expect(href.pathname).toBe(`/${AIPS_WHATSAPP_NUMBER}`);
  expect(href.searchParams.get("text")).toContain("did not load");
}

for (const name of ["App", "ProductPage"]) {
  test(`a ${name} file that fails once is recovered by one reload`, async ({ page }) => {
    const loads = countDocumentLoads(page);
    await drop(page, name, 1);
    await page.goto(PRODUCT);

    await expect(page.getByRole("heading", { level: 1, name: /Cartesia/ })).toBeVisible();
    await expect(page.getByTestId("load-failure")).toHaveCount(0);
    expect(loads.count).toBe(2);
  });

  test(`a ${name} file that keeps failing shows an order link and reloads only once`, async ({ page }) => {
    const loads = countDocumentLoads(page);
    await drop(page, name);
    await page.goto(PRODUCT);

    await expect(page.getByTestId("load-failure")).toBeVisible();
    await expectOrderLink(page, "load-failure");
    await page.waitForTimeout(1500);
    expect(loads.count).toBe(2);
  });
}

test("a failing entry script shows the text copy and an order link", async ({ page }) => {
  const loads = countDocumentLoads(page);
  await drop(page, "index");
  await page.goto(PRODUCT);

  await expect(page.getByTestId("load-failure-link")).toBeVisible();
  await expectOrderLink(page, "load-failure-link");
  await expect(page.locator("#prerender-shell")).toBeVisible();
  await page.waitForTimeout(1500);
  expect(loads.count).toBe(2);
});

test("a failing floating-button file keeps the homepage", async ({ page }) => {
  const loads = countDocumentLoads(page);
  const seen = await drop(page, "FloatingWhatsApp");
  await page.goto("/");

  await expect(page.locator("h1").first()).toBeVisible();
  await page.waitForTimeout(1500);
  expect(seen.requests).toBeGreaterThan(0);
  await expect(page.locator("h1").first()).toBeVisible();
  await expect(page.getByTestId("load-failure")).toHaveCount(0);
  expect(loads.count).toBe(1);
});

test("a normal visit shows no failure notice", async ({ page }) => {
  const loads = countDocumentLoads(page);
  await page.goto(PRODUCT);

  await expect(page.getByRole("heading", { level: 1, name: /Cartesia/ })).toBeVisible();
  await expect(page.getByTestId("load-failure")).toHaveCount(0);
  await expect(page.getByTestId("load-failure-link")).toHaveCount(0);
  expect(loads.count).toBe(1);
});
