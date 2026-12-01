/**
 * Multi-month prices for the ChatGPT pages.
 *
 * Six-month totals are six monthly payments at the governed monthly price.
 * The only separate price is the 12-month ChatGPT Business seat, which is
 * governed by ops/ssot/pricing-v2.json (rule "chatgpt-business",
 * annual_fixed_bdt). tests/e2e/chatgpt-term-pricing.spec.ts fails if the
 * two numbers ever differ.
 */
export const CHATGPT_BUSINESS_ANNUAL_PER_SEAT_BDT = 44990;

/** OpenAI's pricing page says Business starts at two users. */
export const CHATGPT_BUSINESS_MIN_SEATS = 2;
