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

/**
 * Seats in the worked example. OpenAI's help center says a new Business workspace
 * can start with one paid seat (read 2026-12-29), so this is an example for a small
 * office, not a minimum.
 */
export const CHATGPT_BUSINESS_EXAMPLE_SEATS = 5;
