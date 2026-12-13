#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(APP, "dist/public/chatgpt-business-bangladesh/index.html");
if (!fs.existsSync(file)) throw new Error(`[business-unit] missing prerendered ChatGPT Business page: ${file}`);

// The monthly seat price comes from the pricing SSOT (rule "chatgpt-business"), never a typed copy.
const pricing = JSON.parse(fs.readFileSync(path.join(APP, "../../ops/ssot/pricing-v2.json"), "utf8"));
const seatBDT = pricing.rules.find((rule) => rule.id === "chatgpt-business")?.fixed_bdt;
if (typeof seatBDT !== "number") throw new Error("[business-unit] pricing-v2 rule chatgpt-business has no fixed_bdt");
const amount = `BDT ${seatBDT.toLocaleString("en-US")}`;

let html = fs.readFileSync(file, "utf8");
const from = `<strong>Current AI Premium Shop listing:</strong> ${amount}/month · catalog label Team access.`;
const to = `<strong>Current AI Premium Shop listing:</strong> ${amount}/user/month · Team / Workspace access.`;

if (!html.includes(from)) throw new Error("[business-unit] expected governed ChatGPT Business price line is missing");
html = html.replaceAll(from, to);

if (html.includes(`${amount}/month · catalog label Team access`)) {
  throw new Error("[business-unit] ambiguous non-per-user Business price remains");
}

fs.writeFileSync(file, html, "utf8");
console.log(`[business-unit] ChatGPT Business local price is explicit as ${amount}/user/month with Team / Workspace access`);
