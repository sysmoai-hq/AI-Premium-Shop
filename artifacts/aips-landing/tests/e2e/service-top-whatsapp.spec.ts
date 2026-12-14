import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

// On a phone the service page's package box (and its WhatsApp button) comes after the whole page, about three and a
// half screens down. The first screen must carry its own button, and its message must name the package.

const services = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/services.json"), "utf8")) as {
  services: { slug: string; name: string }[];
};

const SLUGS = [
  "ai-workspace-setup-training",
  "team-ai-training-workshop",
  "ai-360-managed-plan",
  "custom-ai-agent-workflow-build",
];

for (const slug of SLUGS) {
  test(`/services/${slug}: phone first screen has a WhatsApp button that names the package`, async ({ page }) => {
    const service = services.services.find((item) => item.slug === slug);
    expect(service, `${slug} is published`).toBeTruthy();

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/services/${slug}`);

    const button = page.getByTestId("service-top-whatsapp");
    await expect(button).toBeVisible();
    await expect(button).toHaveCount(1);

    const box = await button.boundingBox();
    expect(box, "button has a box").toBeTruthy();
    expect(box!.y + box!.height, "button ends inside the first phone screen").toBeLessThanOrEqual(844);
    expect(box!.height, "button is a comfortable touch target").toBeGreaterThanOrEqual(44);

    const href = new URL((await button.getAttribute("href")) as string);
    expect(href.hostname).toBe("wa.me");
    expect(href.pathname).toBe("/8801865385348");
    expect(href.searchParams.get("text")).toBe(`Hi AI Premium Shop, I want to know about the ${service!.name} package.\nMy work/business: \nWhat I need: `);
  });
}

test("desktop keeps the single package-box button", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/services/ai-workspace-setup-training");
  await expect(page.getByRole("heading", { level: 1, name: "AI Workspace Setup + Training" })).toBeVisible();
  await expect(page.getByTestId("service-top-whatsapp")).toBeHidden();
  await expect(page.getByRole("link", { name: "Ask on WhatsApp" })).toBeVisible();
});

test("the first-screen service button reports one lead per click", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/services/custom-ai-agent-workflow-build");
  await expect(page.getByTestId("service-top-whatsapp")).toBeVisible();

  const calls = await page.evaluate(() => {
    const seen: { gtag: unknown[][]; fbq: unknown[][] } = { gtag: [], fbq: [] };
    const target = window as unknown as {
      gtag: (...args: unknown[]) => void;
      fbq: (...args: unknown[]) => void;
    };
    target.gtag = (...args) => seen.gtag.push(args);
    target.fbq = (...args) => seen.fbq.push(args);
    document.addEventListener("click", (event) => event.preventDefault(), { capture: true });
    document.querySelector<HTMLAnchorElement>('[data-testid="service-top-whatsapp"]')?.click();
    return seen;
  });

  expect(calls.gtag).toEqual([
    [
      "event",
      "whatsapp_click",
      {
        product_name: "custom-ai-agent-workflow-build",
        page_path: "/services/custom-ai-agent-workflow-build",
        button_location: "service_detail_top",
      },
    ],
  ]);
  expect(calls.fbq).toEqual([["track", "Lead", { content_name: "custom-ai-agent-workflow-build" }]]);
});
