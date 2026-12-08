import { expect, test } from "@playwright/test";

// The package box button must say which package the enquiry is about, otherwise service leads are counted as "unknown".
test("the package box button reports the service by name, once", async ({ page }) => {
  await page.goto("/services/ai-workspace-setup-training");
  await expect(page.getByTestId("service-sidebar-whatsapp")).toBeVisible();

  const calls = await page.evaluate(() => {
    const seen: { gtag: unknown[][]; fbq: unknown[][] } = { gtag: [], fbq: [] };
    const target = window as unknown as { gtag: (...args: unknown[]) => void; fbq: (...args: unknown[]) => void };
    target.gtag = (...args) => seen.gtag.push(args);
    target.fbq = (...args) => seen.fbq.push(args);
    document.addEventListener("click", (event) => event.preventDefault(), { capture: true });
    document.querySelector<HTMLAnchorElement>('[data-testid="service-sidebar-whatsapp"]')?.click();
    return seen;
  });

  expect(calls.gtag).toEqual([
    ["event", "whatsapp_click", {
      product_name: "ai-workspace-setup-training",
      page_path: "/services/ai-workspace-setup-training",
      button_location: "service_detail_sidebar",
    }],
  ]);
  expect(calls.fbq).toEqual([["track", "Lead", { content_name: "ai-workspace-setup-training" }]]);
});
