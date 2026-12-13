import test from "node:test";
import assert from "node:assert/strict";
import { isGenericTemplate, numbersIn, recordsForRoute, sourceNumbers, validateMetaDescription } from "./lib/meta-descriptions.mjs";

const records = [
  { slug: "demo-ai-bangladesh", name: "Demo AI — Plus", tier: "Plus", price: 2290, accessType: "personal", description: "AI notes with 1,200 minutes a month. Works with GPT-5.4." },
  { slug: "demo-ai-bangladesh", name: "Demo AI — Pro", tier: "Pro", price: 3790, accessType: "personal", description: "Everything in Plus." },
  { slug: "demo-ai-bangladesh", name: "Demo AI — Team", tier: "Team", price: null, requestPrice: true, accessType: "personal", description: "" },
];
const route = "/product/demo-ai-bangladesh";
const check = (text, recs = records) => validateMetaDescription(route, text, recs);

test("a grounded description passes", () => {
  assert.deepEqual(check("Get Demo AI Plus (BDT 2290) or Pro (BDT 3,790): AI notes with 1,200 minutes a month. Pay by bKash, Nagad, Rocket or bank transfer."), []);
});

test("a price that is not a published price of the page fails", () => {
  assert.match(check("Demo AI Plus for BDT 2490.").join(" "), /price 2490 is not a published price/);
  assert.match(check("Demo AI Plus for 2490 BDT.").join(" "), /price 2490 is not a published price/);
  assert.match(check("Demo AI Plus for ৳2,490.").join(" "), /price 2,490 is not a published price/);
  assert.match(check("Demo AI for ২৪৯০ টাকা").join(" "), /price 2490 is not a published price/);
  assert.deepEqual(check("Demo AI for ২২৯০ টাকা"), []);
  assert.match(check("Demo AI is $20 a month.").join(" "), /price 20 is not a published price/);
});

test("a number missing from the page's catalog data fails, a number in it passes", () => {
  assert.match(check("Demo AI Plus: 600 credits a month.").join(" "), /number 600 is not in this page's catalog data/);
  assert.deepEqual(check("Demo AI Plus works with GPT-5.4."), []);
});

test("a trailing comma is not part of a number", () => {
  assert.deepEqual(numbersIn("Plus BDT 2290, Pro BDT 3790.").map((n) => n.value), ["2290", "3790"]);
  assert.ok(sourceNumbers(records).has("1200"));
});

test("over 155 characters fails", () => {
  assert.match(check(`Demo AI Plus. ${"x".repeat(150)}`).join(" "), /over 155 characters/);
});

test("shared, trademark, official, reseller and credential wording fail", () => {
  for (const [text, label] of [
    ["Demo AI Plus on a shared account.", /shared\/sharing/],
    ["Demo AI Plus, sharing made easy.", /shared\/sharing/],
    ["Demo AI® Plus in Bangladesh.", /trademark symbol/],
    ["Demo AI is a registered trademark of Demo Inc.", /trademark claim/],
    ["Official Demo AI Plus in Bangladesh.", /"official" claim/],
    ["Demo AI Plus from an authorized reseller.", /authorization\/reseller/],
    ["Send your Demo AI login to activate.", /credential wording/],
    ["We never ask for your password.", /credential wording/],
    ["Demo AI Plus. Pay by bKash, no intl card needed.", /no international card/],
    ["Demo AI Plus at AIPS.", /AIPS/],
    ["Demo AI Plus with a discount.", /discount/],
  ]) assert.match(check(text).join(" "), label, text);
});

test("site-wide claim rules still apply", () => {
  assert.match(check("Demo AI Plus with instant delivery.").join(" "), /instant delivery/);
  assert.match(check("Demo AI Plus with unlimited notes.").join(" "), /unlimited/);
  assert.match(check("Demo AI Plus. Pay by PayPal.").join(" "), /payment method outside the approved list/);
});

test("own-account wording needs personal-only records", () => {
  assert.deepEqual(check("Demo AI Plus on your own account."), []);
  const team = records.map((record) => ({ ...record, accessType: "team" }));
  assert.match(check("Demo AI Plus on your own account.", team).join(" "), /own account/);
});

test("a route with no public record fails", () => {
  assert.match(validateMetaDescription("/product/unknown", "Unknown AI.", []).join(" "), /no public catalog record/);
});

test("route records: product, brand, retired and special pages", () => {
  const brands = new Set(["demo-brand-bangladesh", "chatgpt-plans-bangladesh"]);
  const products = [
    ...records,
    { slug: "demo-brand-bangladesh", price: 990, accessType: "personal" },
    { slug: "old-ai-bangladesh", price: 990, publicStatus: "retired" },
    { slug: "chatgpt-plus-bangladesh", price: 3490 },
  ];
  assert.equal(recordsForRoute(route, products, brands).length, 3);
  assert.equal(recordsForRoute("/demo-brand-bangladesh", products, brands).length, 1);
  assert.equal(recordsForRoute("/product/demo-brand-bangladesh", products, brands).length, 0);
  assert.equal(recordsForRoute("/product/old-ai-bangladesh", products, brands).length, 0);
  assert.equal(recordsForRoute("/chatgpt-plans-bangladesh", products, brands).length, 1);
  assert.equal(recordsForRoute("/product/higgsfield-ai-bangladesh", [{ slug: "higgsfield-ai-bangladesh", price: 1 }], brands).length, 0);
  assert.equal(recordsForRoute("/services/seo-launch-pack", products, brands).length, 0);
});

test("generic template detection", () => {
  assert.ok(isGenericTemplate("Zoom AIPS plans start from BDT 3,040. Compare access and confirm availability, provider limits, delivery ETA and terms before payment."));
  assert.ok(isGenericTemplate("From BDT 990/month. Compare current AI Premium Shop access options for Demo and confirm availability"));
  assert.ok(!isGenericTemplate("Get Demo AI Plus (BDT 2290) for AI notes."));
});
