import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const data = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/global-services.json"), "utf8")) as {
  packages: { name: string; price_usd: number }[];
  page: { title: string; h1: string };
};

const BLOCKED = ["guarantee", "warranty", "instant", "best value", "official", "authorized", "usdt", "crypto", "credit card", "unlimited", "income"];

test("the English services page shows the three governed USD prices and a WhatsApp action", async ({ page }) => {
  await page.goto("/ai-setup-and-automation", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1, name: data.page.h1 })).toBeVisible();
  await expect(page.getByTestId("global-package")).toHaveCount(data.packages.length);
  for (const item of data.packages) await expect(page.getByRole("heading", { level: 2, name: item.name })).toBeVisible();
  const text = await page.getByRole("main").innerText();
  for (const item of data.packages) expect(text).toContain(`$${item.price_usd}`);
  expect(text).toContain("We do not resell accounts");
  expect(text).toContain("We do not promise revenue");
  await expect(page.getByRole("link", { name: /Message us on WhatsApp/ })).toHaveAttribute("href", /wa\.me\/8801865385348/);
  const lower = text.toLowerCase();
  for (const phrase of BLOCKED) expect(lower, phrase).not.toContain(phrase);
});

test("the English services crawler shell is self-canonical with one h1 and the same prices", async ({ request }) => {
  const response = await request.get("/ai-setup-and-automation/index.html");
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  expect(html).toContain(`<title>${data.page.title}</title>`);
  expect(html).toContain('rel="canonical" href="https://aipremiumshop.com/ai-setup-and-automation"');
  expect((html.match(/<h1[\s>]/gi) ?? []).length).toBe(1);
  for (const item of data.packages) expect(html).toContain(`$${item.price_usd}`);
});
