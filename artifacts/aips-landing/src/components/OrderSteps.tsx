// The three order steps, right under the first WhatsApp button on a priced page. Every line repeats a fact
// approved in ops/ssot/commercial.json: details before payment, the five payment methods, no password or OTP.
// The own-account line shows only when every published plan on the page is a Personal plan.
export function OrderSteps({ personal, className = "" }: { personal: boolean; className?: string }) {
  const steps = [
    "WhatsApp-এ মেসেজ দিন। এখনকার দাম আর কখন চালু হবে, টাকা দেওয়ার আগেই জানিয়ে দিই।",
    "টাকায় পরিশোধ করুন: bKash, Nagad, Rocket, Upay বা ব্যাংক।",
    personal
      ? "টাকা দেওয়ার পর plan চালু হয় আপনার নিজের account-এ। আমরা password, PIN বা OTP চাই না।"
      : "কোন ধরনের access পাবেন, সেটাও আগে জানাই। আমরা password, PIN বা OTP চাই না।",
  ];
  return (
    <div lang="bn" data-testid="order-steps" className={`rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.04] p-4 ${className}`}>
      <p className="text-sm font-bold text-white">কীভাবে কিনবেন</p>
      <ol className="mt-2 space-y-2">
        {steps.map((step, index) => (
          <li key={step} className="flex gap-2.5 text-sm leading-6 text-slate-200">
            <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-xs font-bold text-emerald-300">{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <p className="mt-2 flex flex-wrap items-center gap-x-4 text-sm text-slate-300">
        <span>টাকা দেওয়ার আগে পড়ে নিন:</span>
        <a href="/refund-policy" className="inline-flex min-h-11 items-center font-semibold text-[#f4b942] underline underline-offset-4">সমস্যা হলে কী হয়</a>
        <a href="/about" className="inline-flex min-h-11 items-center font-semibold text-[#f4b942] underline underline-offset-4">আমরা কারা</a>
      </p>
    </div>
  );
}
