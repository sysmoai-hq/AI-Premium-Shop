import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { CHATGPT_BUSINESS_ANNUAL_PER_SEAT_BDT, CHATGPT_BUSINESS_EXAMPLE_SEATS } from "../../src/lib/termPricing";

type Rule = { id: string; fixed_bdt?: number; annual_fixed_bdt?: number };

const pricing = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "../../ops/ssot/pricing-v2.json"), "utf8")) as { rules: Rule[] };
const rule = (id: string) => pricing.rules.find((entry) => entry.id === id)!;
const bdt = (value: number) => value.toLocaleString("en-US");

test("the page constant matches the governed 12-month Business seat price", () => {
  expect(rule("chatgpt-business").annual_fixed_bdt).toBe(CHATGPT_BUSINESS_ANNUAL_PER_SEAT_BDT);
  // The 12-month seat must cost the buyer less than twelve monthly payments.
  expect(CHATGPT_BUSINESS_ANNUAL_PER_SEAT_BDT).toBeLessThan(rule("chatgpt-business").fixed_bdt! * 12);
});

test("ChatGPT Go shows one and six months and no fixed 12-month price", async ({ page }) => {
  const monthly = rule("chatgpt-go").fixed_bdt!;
  await page.goto("/chatgpt-go-bangladesh");
  const terms = page.getByTestId("chatgpt-terms");
  await expect(terms.getByRole("heading", { name: "Pay for one month or six" })).toBeVisible();
  await expect(terms).toContainText(bdt(monthly * 6));
  await expect(terms).toContainText("Confirmed on WhatsApp");
  await expect(terms).not.toContainText(bdt(monthly * 12));
});

test("ChatGPT Plus shows six months as six monthly payments", async ({ page }) => {
  await page.goto("/chatgpt-plus-bangladesh");
  const terms = page.getByTestId("chatgpt-terms");
  await expect(terms).toContainText("6 months");
  await expect(terms).toContainText("20,940");
  await expect(terms).toContainText("has no annual plan");
});

test("ChatGPT Business prices one seat, says one seat is enough to start and shows an office example", async ({ page }) => {
  const monthly = rule("chatgpt-business").fixed_bdt!;
  const seats = CHATGPT_BUSINESS_EXAMPLE_SEATS;
  await page.goto("/chatgpt-business-bangladesh");
  const terms = page.getByTestId("chatgpt-terms");
  await expect(terms.getByRole("heading", { name: "Price per seat for 1, 6 or 12 months" })).toBeVisible();
  await expect(terms).toContainText("can start with one paid seat");
  await expect(terms).toContainText(`an example for an office of ${seats}`);
  await expect(terms).toContainText(`${bdt(monthly * seats)} for ${seats} seats`);
  await expect(terms).toContainText(`${bdt(CHATGPT_BUSINESS_ANNUAL_PER_SEAT_BDT)} per seat`);
  await expect(terms).toContainText(`${bdt(CHATGPT_BUSINESS_ANNUAL_PER_SEAT_BDT * seats)} for ${seats} seats`);
  await expect(terms).toContainText(bdt(monthly * 12 - CHATGPT_BUSINESS_ANNUAL_PER_SEAT_BDT));
});
