import { expect, test } from "@playwright/test";

const PRODUCT_ROUTE = "/product/copy-ai-pro-bangladesh";

type GtagWindow = typeof window & { __aipsGtagCalls: unknown[][]; gtag: (...args: unknown[]) => void };

const stubGtag = () => {
  localStorage.removeItem("cookie_consent");
  const calls: unknown[][] = [];
  Object.defineProperty(window, "__aipsGtagCalls", { value: calls, configurable: false, writable: false });
  (window as typeof window & { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => calls.push(args);
};

test("WhatsApp links report whatsapp_click exactly once each, and only after consent", async ({ page }) => {
  await page.addInitScript(stubGtag);
  await page.goto(PRODUCT_ROUTE, { waitUntil: "networkidle" });

  const click = (selector: string) => page.evaluate((sel) => {
    const link = [...document.querySelectorAll<HTMLAnchorElement>(sel)][0];
    if (!link) throw new Error(`no link for ${sel}`);
    link.addEventListener("click", (event) => event.preventDefault(), { once: true });
    link.click();
  }, selector);
  const whatsappCalls = async () => (await page.evaluate(() => (window as GtagWindow).__aipsGtagCalls))
    .filter((call) => call[0] === "event" && call[1] === "whatsapp_click");

  const PLAIN = 'main a[href*="wa.me/"]:not([data-wa-tracked])';
  const SELF_TRACKED = '[data-testid="floating-whatsapp"]';

  await click(PLAIN);
  expect(await whatsappCalls()).toEqual([]);

  await page.getByRole("button", { name: "Accept" }).click();
  await expect(page.getByRole("button", { name: "Accept" })).toHaveCount(0);

  await click(PLAIN);
  let calls = await whatsappCalls();
  expect(calls).toHaveLength(1);
  expect(calls[0][2]).toMatchObject({ page_path: PRODUCT_ROUTE });

  await click(SELF_TRACKED);
  calls = await whatsappCalls();
  expect(calls).toHaveLength(2);
  expect(calls[1][2]).toMatchObject({ button_location: "floating_sitewide" });
});
