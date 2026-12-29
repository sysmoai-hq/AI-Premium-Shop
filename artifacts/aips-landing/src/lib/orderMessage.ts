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
  /** False for a one-time service or bundle. */
  monthly?: boolean;
  /** True when the price is for one seat: the message says so and leaves a line for the number of people. */
  perSeat?: boolean;
};

/**
 * The message a buyer sends from a product page. It is short, in Bangla, names the plan and the
 * published price, and asks the three things a buyer wants to know before paying.
 */
export function orderMessage({ name, price, from = false, personal = false, monthly = true, perSeat = false }: OrderMessage): string {
  const seen = price ? ` সাইটে দাম দেখেছি ${formatBDT(price)}${from ? " থেকে" : monthly ? "/মাস" : ""}${perSeat ? ", প্রতি জন" : ""}।` : "";
  const seats = perSeat ? "\nকয়জন ব্যবহার করব: " : "";
  const access = personal ? "আমার নিজের account-এ চালু হবে কি না" : "কোন ধরনের access পাব";
  return `হ্যালো AI Premium Shop, আমি ${name} নিতে চাই।${seen}\nটাকা দেওয়ার আগে জানাবেন: এখনকার দাম কত, ${access}, আর কখন চালু হবে।${seats}`;
}

const href = (text: string) => `https://wa.me/${AIPS_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export function orderHref(message: OrderMessage): string {
  return href(orderMessage(message));
}

type CatalogRow = { name: string; price?: number | null; requestPrice?: boolean; accessType?: string | null };

/** The same message for one row of a price list. "Claude Pro — Personal" is written as "Claude Pro". */
export function rowOrderHref(row: CatalogRow): string {
  return orderHref({
    name: row.name.replace(/\s+—\s+(?:Personal(?: Seat)?|Setup Service)$/i, ""),
    price: row.requestPrice || row.price == null ? null : Number(row.price),
    personal: row.accessType === "personal",
    monthly: !/service|setup|bundle/.test(row.accessType ?? ""),
  });
}

/** For a buyer who has not picked a plan yet. `looking` is what they searched for on the page. */
export function helpHref(looking = ""): string {
  return href(looking
    ? `হ্যালো AI Premium Shop, আমি ${looking} খুঁজছি। আছে কি না আর দাম কত, জানাবেন।`
    : "হ্যালো AI Premium Shop, আমার একটা AI subscription বেছে নিতে সাহায্য লাগবে।\nকী কাজে লাগবে:\nবাজেট:");
}
