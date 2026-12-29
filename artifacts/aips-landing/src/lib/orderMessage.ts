import { AIPS_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { formatBDT } from "@/lib/format";

type OrderMessage = {
  /** What the buyer is looking at, for example "ChatGPT Go" or "Google AI Ultra (5x)". */
  name: string;
  /** Published monthly price; null when the price is given on request. */
  price: number | null;
  /** True when the page lists several plans, so the price is a starting price. */
  from?: boolean;
  /** True when every published plan is a Personal plan. */
  personal?: boolean;
};

/**
 * The message a buyer sends from a product page. It is short, in Bangla, names the plan and the
 * published price, and asks the three things a buyer wants to know before paying.
 */
export function orderMessage({ name, price, from = false, personal = false }: OrderMessage): string {
  const seen = price ? ` সাইটে দাম দেখেছি ${formatBDT(price)}${from ? " থেকে" : "/মাস"}।` : "";
  const access = personal ? "আমার নিজের account-এ চালু হবে কি না" : "কোন ধরনের access পাব";
  return `হ্যালো AI Premium Shop, আমি ${name} নিতে চাই।${seen}\nটাকা দেওয়ার আগে জানাবেন: এখনকার দাম কত, ${access}, আর কখন চালু হবে।`;
}

export function orderHref(message: OrderMessage): string {
  return `https://wa.me/${AIPS_WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage(message))}`;
}
