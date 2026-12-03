import { test, expect } from "@playwright/test";

// Visitors read names, not internal keys or build states.

test("product breadcrumb shows the category name, not the raw key; the structured data keeps the key", async ({ page }) => {
  await page.goto("/product/clickup-ai-bangladesh", { waitUntil: "load" });
  const crumbs = page.getByRole("navigation", { name: /breadcrumb/i }).first();
  await expect(crumbs).toContainText("AI Workspace");
  await expect(crumbs).not.toContainText(/Ai-Workspace|ai-workspace/);
  // The link still goes where it went.
  await expect(crumbs.getByRole("link", { name: "AI Workspace" })).toHaveAttribute("href", "/ai-workspace");
  // Structured data is unchanged: BreadcrumbList still carries the key as its name.
  const ld = await page.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent ?? "").filter((t) => t.includes("BreadcrumbList")));
  expect(ld.join(" ")).toContain('"name":"ai-workspace"');
});

test("plan page does not show internal build states", async ({ page }) => {
  await page.goto("/product/chatgpt-plus-bangladesh/plans/personal", { waitUntil: "load" });
  await expect(page.locator("h1")).toHaveCount(1);
  const text = await page.locator("body").innerText();
  expect(text).not.toMatch(/Index state|Canonical to product|approved-commerce|informational-fail-closed/);
  await expect(page.getByText("Category").first()).toBeVisible();
});

test("category key helper gives readable fallbacks", async () => {
  const { categoryLabel } = await import("../../src/lib/categoryLabels");
  expect(categoryLabel("ai-voice-music")).toBe("AI Voice & Music");
  expect(categoryLabel("ai-new-thing")).toBe("AI New Thing");
});
