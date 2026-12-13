# Claude SEO drafts, 2026-12-14: Bangla meta descriptions and FAQ (NOT PUBLISHED)

Status: DRAFT_FOR_HUMAN_REVIEW. Nothing in this file is rendered on the site. It was drafted with the Claude Batch API from catalog data and needs a human review before any of it is used.

- Only the English meta descriptions that passed `scripts/select-meta-description-drafts.mjs` were applied, in `artifacts/aips-landing/data/meta-descriptions.json`. This file keeps the rest for later review.
- Bangla meta descriptions and FAQs below are not validated against the catalog. Before publishing any of them, check every price against the current public catalog, and run them through the same claim rules (no shared/sharing, official, authorized reseller, trademark, credential, delivery-time or warranty wording).
- Text that mentions shared plans is withheld here (shown as `[withheld: mentions shared plans]`): shared plans stay off all public content, and this repository is public. Text with password, OTP, PIN or login wording is withheld the same way (`[withheld: credential wording]`): activation wording is the team's call.
- "Missing data" lists facts the drafting model could not find in the page data. They are questions for the team, not claims.

English meta descriptions: 76 applied, 137 skipped of 213 drafts.

## /adobe-firefly-bangladesh

- Draft flags: mentions shared plan/account
- English meta: **not applied** (flagged: mentions shared plan/account; validator: price 799 is not a published price of this page)
  - Draft (EN): Adobe Firefly plans in Bangladesh: Personal 799 BDT, Standard 1990 BDT, Pro 3490 BDT. See credits for AI images and video.
- Draft (BN): বাংলাদেশে Adobe Firefly: Personal 799 BDT, Standard 1990 BDT, Pro 3490 BDT। AI ছবি ও ভিডিওর ক্রেডিট দেখুন।
- FAQ 1
  - Q (EN): What Adobe Firefly plans are available and what do they cost?
  - A (EN): Three plans are listed: Adobe Firefly — Personal at 799 BDT, Adobe Firefly Standard at 1990 BDT, and Adobe Firefly Pro at 3490 BDT.
  - Q (BN): Adobe Firefly-এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): তিনটি প্ল্যান আছে: Adobe Firefly — Personal 799 BDT, Adobe Firefly Standard 1990 BDT এবং Adobe Firefly Pro 3490 BDT।
- FAQ 2
  - Q (EN): How many credits do the Standard and Pro plans include?
  - A (EN): The Standard plan has 2,000 credits a month, enough for up to 400 images and 20 five-second videos. The Pro plan has 4,000 credits a month. Features, limits and prices are set by Adobe and can change.
  - Q (BN): Standard ও Pro প্ল্যানে কত ক্রেডিট পাওয়া যায়?
  - A (BN): Standard প্ল্যানে মাসে ২,০০০ ক্রেডিট, যা দিয়ে সর্বোচ্চ ৪০০টি ছবি ও ২০টি পাঁচ-সেকেন্ডের ভিডিও তৈরি করা যায়। Pro প্ল্যানে মাসে ৪,০০০ ক্রেডিট। ফিচার, সীমা ও দাম Adobe নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- FAQ 3
  - Q (EN): What can I do with the Adobe Firefly Personal plan?
  - A (EN): It offers AI image generation, generative fill and text effects from Adobe. It integrates with Photoshop and Express and is described as safe for commercial use.
  - Q (BN): Adobe Firefly Personal প্ল্যান দিয়ে কী করা যায়?
  - A (BN): এতে Adobe-র AI ছবি তৈরি, জেনারেটিভ ফিল ও টেক্সট ইফেক্ট পাওয়া যায়। এটি Photoshop ও Express-এর সাথে ইন্টিগ্রেটেড এবং বাণিজ্যিক ব্যবহারের জন্য নিরাপদ বলে বর্ণিত।
- Missing data: Delivery or activation time after payment; Refund or cancellation policy; Accepted payment methods in Bangladesh (e.g. bKash, Nagad); Billing period for the listed BDT prices (monthly or other); Credit allowance and video support for the Personal plan; How Standard and Pro are set up on the buyer's own account (process and what the buyer needs to provide); Support or renewal details after purchase

## /bundles

- Draft flags: mentions shared plan/account
- English meta: **not applied** (flagged: mentions shared plan/account; not a product or brand route (service, category or other page))
  - Draft (EN): Browse AI bundles for students, freelancers, creators, developers and businesses. Packages from ৳449; some bundle prices confirmed on WhatsApp.
- Draft (BN): শিক্ষার্থী, ফ্রিল্যান্সার, ক্রিয়েটর, ডেভেলপার ও ব্যবসার জন্য AI বান্ডেল। ৳449 থেকে শুরু; কিছু বান্ডেলের দাম WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 1
  - Q (EN): How much do the AI bundles cost?
  - A (EN): Listed prices are: Student Essentials Package ৳449, University Pro Package ৳899, Freelancer Bundle ৳3999, Business Package ৳15000 and B2B Implementation Service ৳25000. For the other bundles, such as Content Creator Pack and Thesis Writer Pack, the price is confirmed on WhatsApp.
  - Q (BN): AI বান্ডেলগুলোর দাম কত?
  - A (BN): তালিকাভুক্ত দাম: Student Essentials Package ৳449, University Pro Package ৳899, Freelancer Bundle ৳3999, Business Package ৳15000 এবং B2B Implementation Service ৳25000। Content Creator Pack ও Thesis Writer Pack সহ বাকি বান্ডেলের দাম WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): Which bundle suits a developer?
  - A (EN): AI Developer Starter Pack combines Bolt.new, Replit Core and GitHub Copilot for students starting out in development. Full-Stack Freelancer Stack combines Cursor Pro, Bolt.new, Vercel Pro, Supabase and GitHub Copilot for developers shipping client projects. Pricing for both is confirmed on WhatsApp.
  - Q (BN): ডেভেলপারের জন্য কোন বান্ডেল উপযুক্ত?
  - A (BN): ডেভেলপমেন্ট শুরু করা শিক্ষার্থীদের জন্য AI Developer Starter Pack-এ আছে Bolt.new, Replit Core ও GitHub Copilot। ক্লায়েন্ট প্রজেক্ট করা ডেভেলপারদের জন্য Full-Stack Freelancer Stack-এ আছে Cursor Pro, Bolt.new, Vercel Pro, Supabase ও GitHub Copilot। দুটির দামই WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): How can I pay for a bundle?
  - A (EN): The Bangla descriptions of the priced bundles say you can pay with bKash or Nagad. For the bundles whose price is confirmed on WhatsApp, payment details are not stated here.
  - Q (BN): বান্ডেলের টাকা কীভাবে দেব?
  - A (BN): দাম নির্ধারিত বান্ডেলগুলোর বিবরণে বলা আছে bKash বা Nagad দিয়ে পে করা যাবে। যেসব বান্ডেলের দাম WhatsApp-এ নিশ্চিত করা হয়, তাদের পেমেন্টের বিস্তারিত এখানে উল্লেখ নেই।
- Missing data: Delivery time and activation process for bundles; Refund or replacement policy for bundles; Subscription duration/validity of each bundle; Exact prices for the 9 WhatsApp-priced bundles; Usage limits or plan details for tools inside each bundle; Payment methods for WhatsApp-priced bundles; Correct Student Essentials contents (English and Bangla descriptions conflict); Whether Business Package and B2B service are one-time or recurring

## /canva-pro-bangladesh

- English meta: **not applied** (validator: price 2299 is not a published price of this page; current description is specific, unique and within the limit)
  - Draft (EN): Canva Pro Personal for Bangladesh at 2299 BDT: your own dedicated account with AI Magic Studio, brand kit, background remover and 100M+ stock assets.
- Draft (BN): Canva Pro Personal মাত্র ২২৯৯ BDT: নিজস্ব ডেডিকেটেড অ্যাকাউন্ট, AI Magic Studio, ব্র্যান্ড কিট, ব্যাকগ্রাউন্ড রিমুভার ও ১০ কোটির বেশি স্টক অ্যাসেট।
- FAQ 1
  - Q (EN): How much is Canva Pro Personal in Bangladesh?
  - A (EN): Canva Pro — Personal is listed at 2299 BDT on this page.
  - Q (BN): বাংলাদেশে Canva Pro Personal-এর দাম কত?
  - A (BN): এই পেজে Canva Pro — Personal-এর দাম ২২৯৯ BDT।
- FAQ 2
  - Q (EN): What features come with Canva Pro Personal?
  - A (EN): It is an all-in-one design tool with AI Magic Studio, 100M+ stock assets, a brand kit and a background remover. Listed capabilities also include AI design and social media templates.
  - Q (BN): Canva Pro Personal-এ কী কী ফিচার পাওয়া যায়?
  - A (BN): এটি একটি অল-ইন-ওয়ান ডিজাইন টুল, যেখানে আছে AI Magic Studio, ১০ কোটির বেশি স্টক অ্যাসেট, ব্র্যান্ড কিট ও ব্যাকগ্রাউন্ড রিমুভার। এছাড়া AI ডিজাইন ও সোশ্যাল মিডিয়া টেমপ্লেটও তালিকাভুক্ত।
- FAQ 3
  - Q (EN): Is the Personal plan my own account?
  - A (EN): Yes. The Personal tier is described as your own dedicated account.
  - Q (BN): Personal প্ল্যানে কি নিজের অ্যাকাউন্ট পাওয়া যায়?
  - A (BN): হ্যাঁ। Personal টিয়ারকে আপনার নিজস্ব ডেডিকেটেড অ্যাকাউন্ট হিসেবে বর্ণনা করা হয়েছে।
- Missing data: Subscription duration (monthly/yearly) for the 2299 BDT price; Delivery time and how the account is delivered; Refund or replacement policy; Accepted payment methods in Bangladesh (bKash, Nagad, etc.); Team or multi-user plan availability; Whether the price is comparable to the official USD 12.99 price (not stated; no comparison made); Support channel and after-sales help

## /capcut-pro-bangladesh

- English meta: **not applied** (current description is specific, unique and within the limit)
  - Draft (EN): Get CapCut Pro in Bangladesh for 2290 BDT on your own account. Video editor with AI video generation tools. See plan details before you buy.
- Draft (BN): বাংলাদেশে CapCut Pro নিন ২২৯০ BDT-তে, আপনার নিজের অ্যাকাউন্টে। AI ভিডিও জেনারেশনসহ এডিটর। কেনার আগে প্ল্যানের তথ্য দেখে নিন।
- FAQ 1
  - Q (EN): How much is CapCut Pro in Bangladesh?
  - A (EN): [withheld: credential wording]
  - Q (BN): বাংলাদেশে CapCut Pro-র দাম কত?
  - A (BN): এই পেজে CapCut Pro-র দাম ২২৯০ BDT। CapCut নিজের বাংলাদেশের দাম রেফারেন্স হিসেবে দেখায় এবং সাইন-ইনের সময় ট্যাক্স যোগ করে। ফিচার, সীমা ও দাম CapCut ঠিক করে এবং তা বদলাতে পারে।
- FAQ 2
  - Q (EN): What AI video generation can I do on the CapCut Pro plan?
  - A (EN): On the Pro plan, CapCut lists generating up to 240 seconds at 720p or 600 seconds at 480p with Seedance 2.0 Mini. These limits are set by CapCut and can change.
  - Q (BN): CapCut Pro প্ল্যানে AI দিয়ে কত ভিডিও তৈরি করা যায়?
  - A (BN): CapCut-এর তালিকা অনুযায়ী Pro প্ল্যানে Seedance 2.0 Mini দিয়ে 720p-তে সর্বোচ্চ ২৪০ সেকেন্ড বা 480p-তে ৬০০ সেকেন্ড ভিডিও তৈরি করা যায়। এই সীমা CapCut ঠিক করে এবং বদলাতে পারে।
- FAQ 3
  - Q (EN): Does CapCut Pro run on my own account?
  - A (EN): Yes. According to this page, CapCut Pro runs on your own account (access type: personal).
  - Q (BN): CapCut Pro কি আমার নিজের অ্যাকাউন্টে চলে?
  - A (BN): হ্যাঁ। এই পেজ অনুযায়ী CapCut Pro আপনার নিজের অ্যাকাউন্টে চলে।
- Missing data: Delivery time and how the plan is delivered after payment; Refund or replacement policy; Accepted payment methods in Bangladesh (e.g. bKash, Nagad); Subscription duration (monthly/yearly) covered by the 2290 BDT price; Whether the 2290 BDT price includes CapCut's taxes added at sign-in; Whether the account is new or the buyer's existing account, and activation steps; Support contact and hours; Meaning and relevance of officialUSD 12 (not used in copy to avoid price comparison)

## /claude-pro-bangladesh

- English meta: **not applied** (current description is specific, unique and within the limit)
  - Draft (EN): Buy Claude Pro in Bangladesh from 3490 BDT. Compare Pro, Max and Team plans. Pro includes Opus 5, Claude Code and 200K context.
- Draft (BN): বাংলাদেশে Claude Pro কিনুন 3490 BDT থেকে। Pro, Max ও Team প্ল্যান তুলনা করুন; Pro-তে Opus 5, Claude Code ও ২০০K কনটেক্সট।
- FAQ 1
  - Q (EN): How much do the Claude plans cost on this page?
  - A (EN): Claude Pro — Personal is 3490 BDT, Claude Max 5x — Personal is 17090 BDT, Claude Max 20x — Personal is 34190 BDT, Claude Team — Personal Seat is 5190 BDT, and Claude Team Premium Seat is 21540 BDT per seat on monthly billing.
  - Q (BN): এই পেজে Claude প্ল্যানগুলোর দাম কত?
  - A (BN): Claude Pro — Personal 3490 BDT, Claude Max 5x — Personal 17090 BDT, Claude Max 20x — Personal 34190 BDT, Claude Team — Personal Seat 5190 BDT, আর Claude Team Premium Seat প্রতি সিট 21540 BDT (মাসিক বিলিং)।
- FAQ 2
  - Q (EN): What does Claude Pro — Personal include?
  - A (EN): It is described as full personal Claude Pro with all models including Opus 5, extended thinking, Claude Code and 200K context.
  - Q (BN): Claude Pro — Personal-এ কী কী পাওয়া যায়?
  - A (BN): এটি সম্পূর্ণ personal Claude Pro, যেখানে Opus 5 সহ সব মডেল, extended thinking, Claude Code এবং ২০০K কনটেক্সট রয়েছে।
- FAQ 3
  - Q (EN): What do I need to buy the Claude Team Premium Seat?
  - A (EN): It is a Premium seat on a Claude Team plan with 5x more usage than a standard seat. Anthropic sells Team for 2 to 150 people, so you need a Team workspace of at least 2 seats. It runs on your own account, and features, limits and prices are set by Anthropic and can change.
  - Q (BN): Claude Team Premium Seat কিনতে কী লাগবে?
  - A (BN): এটি Claude Team প্ল্যানের Premium সিট, যা সাধারণ সিটের চেয়ে ৫ গুণ বেশি ব্যবহার দেয়। Anthropic Team প্ল্যান ২ থেকে ১৫০ জনের জন্য বিক্রি করে, তাই অন্তত ২ সিটের Team ওয়ার্কস্পেস লাগবে। এটি আপনার নিজের অ্যাকাউন্টে চলে; ফিচার, লিমিট ও দাম Anthropic ঠিক করে এবং বদলাতে পারে।
- Missing data: Delivery time and how activation works after payment; Refund or replacement policy; Subscription duration/billing period for Pro, Max 5x, Max 20x and Team seat (only Team Premium states monthly billing); Accepted payment methods in Bangladesh (bKash, Nagad, card etc.); Whether Max and Team variants are on the buyer's own account or a new account (deliveryMethod says account-credentials); Support or contact details for after-sales help; Usage limits of Pro (message counts) for comparison with Max

## /cursor-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Cursor Pro (৳3490) ও Pro+ (৳10290) পার্সোনাল প্ল্যান কিনুন। AI code editor-এর জন্য bKash বা Nagad দিয়ে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What Cursor plans can I buy here and what do they cost?
  - A (EN): Two personal plans are listed: Cursor Pro — Personal at BDT 3490 and Cursor Pro+ — Personal at BDT 10290.
  - Q (BN): এখানে কোন কোন Cursor প্ল্যান কিনতে পারব এবং দাম কত?
  - A (BN): দুটি পার্সোনাল প্ল্যান আছে: Cursor Pro — Personal ৳3490 এবং Cursor Pro+ — Personal ৳10290।
- FAQ 2
  - Q (EN): What is the difference between Cursor Pro and Pro+?
  - A (EN): Cursor Pro is described as an AI code editor with Claude, GPT-5 and Gemini models, unlimited completions and cloud agents. Pro+ is described as having 3x usage credits and all frontier models, for heavy AI-native developers.
  - Q (BN): Cursor Pro আর Pro+ এর মধ্যে পার্থক্য কী?
  - A (BN): Cursor Pro-কে বর্ণনা করা হয়েছে AI code editor হিসেবে, যাতে Claude, GPT-5 ও Gemini মডেল, unlimited completions ও cloud agents আছে। Pro+ তে 3x usage credits ও সব frontier models আছে, যা heavy AI-native ডেভেলপারদের জন্য।
- FAQ 3
  - Q (EN): How can I pay for Cursor in Bangladesh?
  - A (EN): The page data says you can pay with bKash or Nagad.
  - Q (BN): বাংলাদেশে Cursor-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): পেজের তথ্য অনুযায়ী আপনি bKash বা Nagad দিয়ে পেমেন্ট করতে পারবেন।
- Missing data: Delivery time and how the plan is delivered after payment; Refund or replacement policy; Subscription duration (monthly or otherwise) and renewal terms; Whether the plan is activated on the buyer's own account or a new account (not stated); Usage limits or credit amounts for Pro; the base the 3x for Pro+ refers to; Whether the officialUSD figures (20 and 60) may be shown publicly; they were not used in the copy; Support contact and hours

## /descript-pro-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে নিজের অ্যাকাউন্টে Descript নিন। টেক্সট দিয়ে ভিডিও ও পডকাস্ট এডিটিংয়ের Personal, Hobbyist ও Creator প্ল্যান দেখুন, দাম টাকায়।
- FAQ 1
  - Q (EN): What does Descript do and which plans are available?
  - A (EN): Descript lets you edit audio and video by editing text. This page lists three plans: Descript Pro — Personal at 1790 BDT, Descript Hobbyist at 4190 BDT, and Descript Creator at 6040 BDT. All three run on your own account.
  - Q (BN): Descript দিয়ে কী করা যায় এবং কোন কোন প্ল্যান আছে?
  - A (BN): Descript দিয়ে লেখা এডিট করে অডিও ও ভিডিও এডিট করা যায়। এই পেজে তিনটি প্ল্যান আছে: Descript Pro — Personal ১৭৯০ BDT (1790 BDT), Descript Hobbyist ৪১৯০ BDT (4190 BDT) এবং Descript Creator ৬০৪০ BDT (6040 BDT)। সবগুলো আপনার নিজের অ্যাকাউন্টে চলে।
- FAQ 2
  - Q (EN): What is the difference between the Hobbyist and Creator plans?
  - A (EN): Hobbyist has 10 media hours and 400 AI credits a month and exports 1080p without a watermark. Creator has 30 media hours and 800 AI credits a month and exports 4K without a watermark. Features, limits and prices are set by Descript and can change.
  - Q (BN): Hobbyist আর Creator প্ল্যানের মধ্যে পার্থক্য কী?
  - A (BN): Hobbyist-এ মাসে ১০ মিডিয়া ঘণ্টা ও ৪০০ AI ক্রেডিট আছে এবং ওয়াটারমার্ক ছাড়া 1080p এক্সপোর্ট করা যায়। Creator-এ মাসে ৩০ মিডিয়া ঘণ্টা ও ৮০০ AI ক্রেডিট আছে এবং ওয়াটারমার্ক ছাড়া 4K এক্সপোর্ট করা যায়। ফিচার, লিমিট ও দাম Descript নির্ধারণ করে এবং তা বদলাতে পারে।
- FAQ 3
  - Q (EN): Is Descript Pro — Personal suitable for podcasters, and what features does it include?
  - A (EN): The Personal plan is described as AI video and podcast editing, perfect for Bangladeshi podcasters. It includes text-based editing, auto-transcription, overdub voice cloning and screen recording, on your own dedicated account.
  - Q (BN): Descript Pro — Personal কি পডকাস্টারদের জন্য উপযোগী এবং এতে কী কী ফিচার আছে?
  - A (BN): Personal প্ল্যানকে AI ভিডিও ও পডকাস্ট এডিটিং হিসেবে বর্ণনা করা হয়েছে, যা বাংলাদেশি পডকাস্টারদের জন্য উপযোগী। এতে টেক্সট-ভিত্তিক এডিটিং, অটো ট্রান্সক্রিপশন, ওভারডাব ভয়েস ক্লোনিং ও স্ক্রিন রেকর্ডিং আছে, আপনার নিজস্ব ডেডিকেটেড অ্যাকাউন্টে।
- Missing data: Subscription duration (monthly or otherwise) for each plan; Delivery time and how the plan is activated after payment; Refund or replacement policy; Payment methods accepted (bKash, Nagad, card, etc.); Whether the Personal plan has media-hour, AI credit or export limits; How the BDT prices relate to the official USD prices (not to be compared without approval); Support channel and hours

## /elevenlabs-bangladesh

- English meta: **not applied** (current description is specific, unique and within the limit)
  - Draft (EN): Get ElevenLabs AI voice plans in Bangladesh: Starter 1390 BDT, Creator 3790 BDT, Pro 16890 BDT. Personal access; pay with bKash or Nagad.
- Draft (BN): বাংলাদেশে ElevenLabs AI ভয়েস প্ল্যান: Starter ১৩৯০ টাকা, Creator ৩৭৯০ টাকা, Pro ১৬৮৯০ টাকা। bKash/Nagad দিয়ে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What ElevenLabs plans are available and what do they cost?
  - A (EN): Three plans are listed: ElevenLabs Starter at 1390 BDT, ElevenLabs Creator — Personal at 3790 BDT, and ElevenLabs Pro — Personal at 16890 BDT. Features, limits and prices are set by ElevenLabs and can change.
  - Q (BN): ElevenLabs-এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): তিনটি প্ল্যান আছে: ElevenLabs Starter ১৩৯০ BDT, ElevenLabs Creator — Personal ৩৭৯০ BDT এবং ElevenLabs Pro — Personal ১৬৮৯০ BDT। ফিচার, লিমিট ও দাম ElevenLabs নির্ধারণ করে এবং তা বদলাতে পারে।
- FAQ 2
  - Q (EN): What is included in the Starter plan, and can I use it commercially?
  - A (EN): Starter includes 30,000 credits a month, a commercial license and instant voice cloning. It runs on your own account.
  - Q (BN): Starter প্ল্যানে কী কী আছে, আর কমার্শিয়ালি ব্যবহার করা যাবে কি?
  - A (BN): Starter প্ল্যানে মাসে ৩০,০০০ ক্রেডিট, কমার্শিয়াল লাইসেন্স ও ইনস্ট্যান্ট ভয়েস ক্লোনিং আছে। এটি আপনার নিজের অ্যাকাউন্টে চলে।
- FAQ 3
  - Q (EN): What is the difference between Creator and Pro?
  - A (EN): Creator (3790 BDT) lists 100K characters/mo, professional voice cloning and 192kbps audio. Pro (16890 BDT) lists 500K characters/mo, 44.1kHz PCM audio, all features and priority support.
  - Q (BN): Creator আর Pro প্ল্যানের পার্থক্য কী?
  - A (BN): Creator (৩৭৯০ BDT) প্ল্যানে মাসে 100K ক্যারেক্টার, প্রফেশনাল ভয়েস ক্লোনিং ও 192kbps অডিও আছে। Pro (১৬৮৯০ BDT) প্ল্যানে মাসে 500K ক্যারেক্টার, 44.1kHz PCM অডিও, সব ফিচার ও প্রায়োরিটি সাপোর্ট আছে।
- Missing data: Delivery time and activation steps after payment; Refund or replacement policy; Whether Bangla voice/language support is confirmed (Creator and Pro Bangla text mentions Bangla voiceover but not specific language details); Accepted payment methods confirmed per plan (bKash/Nagad appears only in Creator/Pro Bangla text); Subscription duration and renewal terms; Official USD price comparison is in data but should not be used; clarify whether BDT price covers a monthly period; Whether Pro and Creator include a commercial license

## /gemini-advanced-bangladesh

- English meta: **not applied** (validator: price 1290 is not a published price of this page; validator: price 34390 is not a published price of this page; validator: number 20 is not in this page's catalog data; validator: BDT figure 1290 is not a current catalog price; validator: BDT figure 34390 is not a current catalog price; current description is specific, unique and within the limit)
  - Draft (EN): Google AI Pro (Gemini Advanced) in Bangladesh on your own Google account, from BDT 1290 (AI Plus) to BDT 34390 (AI Ultra 20x). Compare plans.
- Draft (BN): আপনার নিজের Google অ্যাকাউন্টে Google AI Pro (Gemini Advanced), BDT 1290 (AI Plus) থেকে BDT 34390 (Ultra 20x) পর্যন্ত। প্ল্যান দেখুন।
- FAQ 1
  - Q (EN): What Google AI plans are available and what do they cost?
  - A (EN): Four plans are listed: Google AI Plus at BDT 1290, Google AI Pro (Gemini Advanced) Personal at BDT 3490, Google AI Ultra 5x at BDT 12090, and Google AI Ultra 20x at BDT 34390.
  - Q (BN): কোন কোন Google AI প্ল্যান পাওয়া যায় এবং দাম কত?
  - A (BN): চারটি প্ল্যান আছে: Google AI Plus BDT 1290, Google AI Pro (Gemini Advanced) Personal BDT 3490, Google AI Ultra 5x BDT 12090 এবং Google AI Ultra 20x BDT 34390।
- FAQ 2
  - Q (EN): What does the Google AI Pro (Gemini Advanced) Personal plan include?
  - A (EN): It is a dedicated personal account on your own Gmail. The listing mentions Gemini 3.1 Pro, Deep Research, image generation, video generation, AI agents and 2TB storage.
  - Q (BN): Google AI Pro (Gemini Advanced) Personal প্ল্যানে কী কী আছে?
  - A (BN): এটি আপনার নিজের Gmail-এ একটি dedicated personal অ্যাকাউন্ট। তালিকায় Gemini 3.1 Pro, Deep Research, ইমেজ জেনারেশন, ভিডিও জেনারেশন, AI agents এবং 2TB স্টোরেজের কথা আছে।
- FAQ 3
  - Q (EN): What is the difference between Google AI Ultra 5x and 20x?
  - A (EN): TO-CONFIRM: the specific differences between Ultra 5x and Ultra 20x (limits, storage size). Both are listed as Google's highest consumer AI plan on your own Google account, priced at BDT 12090 and BDT 34390.
  - Q (BN): Google AI Ultra 5x আর 20x-এর মধ্যে পার্থক্য কী?
  - A (BN): TO-CONFIRM: Ultra 5x ও 20x-এর নির্দিষ্ট পার্থক্য (limit, স্টোরেজের পরিমাণ)। দুটিই নিজের Google অ্যাকাউন্টে Google-এর সর্বোচ্চ consumer AI প্ল্যান হিসেবে তালিকাভুক্ত, দাম BDT 12090 ও BDT 34390।
- Missing data: Payment methods accepted (bKash, Nagad, card, etc.); Delivery/activation time and process; Subscription duration and renewal terms; Refund or replacement policy; Concrete differences between Ultra 5x and Ultra 20x (usage limits, storage size); What Google AI Plus includes beyond higher limits, and its storage amount; How the account is set up and what the buyer needs to provide; Support contact and after-sales help

## /github-copilot-bangladesh

- English meta: **not applied** (current description is specific, unique and within the limit)
  - Draft (EN): GitHub Copilot in Bangladesh: Pro BDT 1990, Pro+ BDT 6690, Max BDT 17240. Personal-access plans from AI Premium Shop.
- Draft (BN): বাংলাদেশে GitHub Copilot: Pro BDT 1990, Pro+ BDT 6690, Max BDT 17240। নিজের ব্যবহারের (personal) প্ল্যান AI Premium Shop-এ।
- FAQ 1
  - Q (EN): Which GitHub Copilot plans are available and what do they cost?
  - A (EN): Three personal plans are listed: GitHub Copilot Pro at BDT 1990, GitHub Copilot Pro+ at BDT 6690, and GitHub Copilot Max at BDT 17240.
  - Q (BN): কোন কোন GitHub Copilot প্ল্যান পাওয়া যায় এবং দাম কত?
  - A (BN): তিনটি personal প্ল্যান তালিকাভুক্ত: GitHub Copilot Pro BDT 1990, GitHub Copilot Pro+ BDT 6690 এবং GitHub Copilot Max BDT 17240।
- FAQ 2
  - Q (EN): What is the difference between Copilot Pro and Pro+?
  - A (EN): Pro lists unlimited code completions, 300 premium requests per month and Claude/GPT-5 models. Pro+ lists 1500 premium requests per month (5x Pro) and the highest model access.
  - Q (BN): Copilot Pro আর Pro+ এর পার্থক্য কী?
  - A (BN): Pro-তে আনলিমিটেড কোড কমপ্লিশন, মাসে 300 premium requests এবং Claude/GPT-5 মডেল আছে। Pro+-এ মাসে 1500 premium requests (Pro-এর 5x) এবং সর্বোচ্চ মডেল অ্যাক্সেস উল্লেখ আছে।
- FAQ 3
  - Q (EN): Who is the Copilot Max plan for?
  - A (EN): Max is described as for sustained, high-volume agent work, with USD 200 of monthly AI credits in total and priority access to new models. It runs on your own account, and features, limits and prices are set by GitHub and can change.
  - Q (BN): Copilot Max প্ল্যান কাদের জন্য?
  - A (BN): Max প্ল্যান ভারী এজেন্ট কাজের জন্য বর্ণিত: মাসে মোট ২০০ ডলারের AI ক্রেডিট ও নতুন মডেলে অগ্রাধিকার। এটি আপনার নিজের অ্যাকাউন্টে চলে; ফিচার, লিমিট ও দাম GitHub নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- Missing data: Delivery time and how the plan is delivered after payment; Refund or replacement policy; Payment methods accepted in Bangladesh; Subscription duration/billing period for each plan (e.g. monthly); How personal access is set up (own account vs. provided account) for Pro and Pro+; Whether Pro/Pro+ prices are subject to GitHub changes (only stated for Max); Support/contact channel for buyers

## /grammarly-premium-bangladesh

- Draft flags: mentions shared plan/account
- English meta: **not applied** (flagged: mentions shared plan/account; validator: price 1799 is not a published price of this page; validator: BDT figure 1799 is not a current catalog price; current description is specific, unique and within the limit)
  - Draft (EN): Grammarly Premium Personal in Bangladesh for BDT 1799. Grammar, spelling, tone and plagiarism checks on your own dedicated account.
- Draft (BN): বাংলাদেশে Grammarly Premium Personal মাত্র ৳1799। গ্রামার, বানান, টোন ও প্ল্যাজিয়ারিজম চেক, আপনার নিজস্ব ডেডিকেটেড অ্যাকাউন্টে।
- FAQ 1
  - Q (EN): How much does Grammarly Premium Personal cost in Bangladesh?
  - A (EN): Grammarly Premium — Personal is listed at BDT 1799.
  - Q (BN): বাংলাদেশে Grammarly Premium Personal-এর দাম কত?
  - A (BN): Grammarly Premium — Personal-এর দাম 1799 BDT।
- FAQ 2
  - Q (EN): What can Grammarly Premium help me with?
  - A (EN): It is an AI-powered writing assistant. The listed capabilities are grammar check, spell check, tone detection, plagiarism check and clarity improvements.
  - Q (BN): Grammarly Premium দিয়ে আমি কী কী করতে পারব?
  - A (BN): এটি একটি AI পাওয়ারড রাইটিং অ্যাসিস্ট্যান্ট। তালিকাভুক্ত সুবিধাগুলো হলো গ্রামার চেক, বানান চেক, টোন ডিটেকশন, প্ল্যাজিয়ারিজম চেক ও পরিষ্কারতা বাড়ানো।
- FAQ 3
  - Q (EN): [withheld: mentions shared plans]
  - A (EN): The Personal plan is described as your own dedicated account.
  - Q (BN): এটা কি আমার নিজের অ্যাকাউন্ট হবে?
  - A (BN): Personal প্ল্যানটি আপনার নিজস্ব ডেডিকেটেড অ্যাকাউন্ট হিসেবে বর্ণিত।
- Missing data: Subscription duration (monthly/yearly) covered by the BDT 1799 price; Delivery time and how the account is delivered after payment; Refund or replacement policy; Accepted payment methods (bKash, Nagad, card, etc.); Renewal terms and what happens when the period ends; Whether the account is a new account or upgrade of the buyer's existing account; Device or browser support and Grammarly feature limits; Meaning of officialUSD 12 (monthly or yearly) if it is to be shown; Support channel and hours

## /heygen-bangladesh

- English meta: **applied**
- Draft (BN): HeyGen Creator প্ল্যান BDT 4990: AI অ্যাভাটার ভিডিও, ৬০০ ক্রেডিট, HeyGen ব্র্যান্ডিং ছাড়া 1080p এক্সপোর্ট, আপনার নিজের অ্যাকাউন্টে।
- FAQ 1
  - Q (EN): What does the HeyGen Creator plan include?
  - A (EN): HeyGen Creator is for AI avatar videos. It includes 600 credits and 1080p export without HeyGen branding. It is listed at BDT 4990.
  - Q (BN): HeyGen Creator প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): HeyGen Creator AI অ্যাভাটার ভিডিওর জন্য। এতে ৬০০ ক্রেডিট এবং HeyGen ব্র্যান্ডিং ছাড়া 1080p এক্সপোর্ট আছে। দাম BDT 4990।
- FAQ 2
  - Q (EN): Does HeyGen Creator run on my own account?
  - A (EN): Yes. This plan has personal access type and runs on your own account. Features, limits and prices are set by HeyGen and can change.
  - Q (BN): HeyGen Creator কি আমার নিজের অ্যাকাউন্টে চলে?
  - A (BN): হ্যাঁ। এই প্ল্যানের অ্যাক্সেস টাইপ personal এবং এটি আপনার নিজের অ্যাকাউন্টে চলে। ফিচার, লিমিট ও দাম HeyGen নির্ধারণ করে এবং তা বদলাতে পারে।
- FAQ 3
  - Q (EN): Do unused credits carry forward?
  - A (EN): Per the plan description, credits carry forward for one month. The Creator plan has 600 credits.
  - Q (BN): ব্যবহার না করা ক্রেডিট কি পরে ব্যবহার করা যায়?
  - A (BN): প্ল্যান বিবরণ অনুযায়ী ক্রেডিট এক মাস পর্যন্ত থাকে। Creator প্ল্যানে ৬০০ ক্রেডিট আছে।
- Missing data: Delivery or activation time after payment; Accepted payment methods in Bangladesh (bKash, Nagad, card, etc.); Refund or replacement policy; What the buyer needs to provide or do for activation; Subscription duration and whether BDT 4990 is monthly, and renewal terms; Other HeyGen plans or tiers offered; Support channel and hours; Account and login handling details for this personal plan

## /ideogram-bangladesh

- English meta: **not applied** (validator: unlimited in: Buy Ideogram Plus (personal) in Bangladesh for 3490 BDT and pay with bKash. 1000)
  - Draft (EN): Buy Ideogram Plus (personal) in Bangladesh for 3490 BDT and pay with bKash. 1000 priority credits/mo and unlimited slow generations. See Plus and Pro.
- Draft (BN): বাংলাদেশে Ideogram Plus (personal) মাত্র 3490 BDT, bKash দিয়ে পেমেন্ট। প্রতি মাসে 1000 priority credits ও unlimited slow। Plus ও Pro দেখুন।
- FAQ 1
  - Q (EN): How much does Ideogram Plus cost in Bangladesh and what does it include?
  - A (EN): Ideogram Plus — Personal is listed at 3490 BDT. It includes 1000 priority credits per month and unlimited slow generations, and it is described as having the best AI text rendering.
  - Q (BN): বাংলাদেশে Ideogram Plus-এর দাম কত এবং এতে কী পাওয়া যায়?
  - A (BN): Ideogram Plus — Personal-এর দাম 3490 BDT। এতে প্রতি মাসে 1000 priority credits ও unlimited slow পাওয়া যায়, এবং এটি সেরা AI text rendering-এর জন্য বর্ণিত।
- FAQ 2
  - Q (EN): What can I create with Ideogram?
  - A (EN): Ideogram is an AI image generator that can render text in images. It can be used to create brand logos, social media posts, marketing materials and product images. Both plans list image generation and image editing.
  - Q (BN): Ideogram দিয়ে কী কী তৈরি করা যায়?
  - A (BN): Ideogram একটি AI ছবি তৈরির টুল, যা ছবিতে লেখা রেন্ডার করতে পারে। এটি দিয়ে brand logos, social media posts, marketing materials এবং product images তৈরি করা যায়। দুটি প্ল্যানেই image generation ও image editing আছে।
- FAQ 3
  - Q (EN): Can I pay with bKash, and what is the difference between Plus and Pro?
  - A (EN): The page says you can pay with bKash. Plus has 1000 priority credits per month with unlimited slow. Pro has 3500 priority credits per month and batch generation, and is meant for designers and agencies. Both are personal access.
  - Q (BN): bKash দিয়ে কি পেমেন্ট করা যায়, আর Plus ও Pro-এর পার্থক্য কী?
  - A (BN): পেজে bKash দিয়ে পে করার কথা বলা আছে। Plus-এ প্রতি মাসে 1000 priority credits ও unlimited slow আছে। Pro-তে প্রতি মাসে 3500 priority credits ও batch generation আছে, যা designers ও agencies-এর জন্য। দুটিই personal access।
- Missing data: Price of Ideogram Pro — Personal in BDT (no price field in PAGE_DATA); Delivery time and how the subscription is delivered/activated; Refund or replacement policy; Subscription duration/billing period (monthly assumed from credits per month, not confirmed); Whether Pro includes unlimited slow generations; Other accepted payment methods besides bKash; Commercial use rights for generated images; Meaning of 'personal' access type for the buyer

## /jasper-ai-bangladesh

- Draft flags: mentions shared plan/account
- English meta: **not applied** (flagged: mentions shared plan/account; validator: price 5830 is not a published price of this page)
  - Draft (EN): Buy Jasper AI in Bangladesh: Creator Personal at 5830 BDT or Jasper Pro at 11890 BDT, each on your own dedicated account. Compare plans for marketing copy.
- Draft (BN): বাংলাদেশে Jasper AI কিনুন: Creator Personal ৫830 টাকা, Jasper Pro ১১,৮৯০ টাকা। নিজের অ্যাকাউন্টে, ব্লগ, অ্যাড ও ইমেইল কপির জন্য প্ল্যান দেখুন।
- FAQ 1
  - Q (EN): What Jasper AI plans are available and what do they cost in BDT?
  - A (EN): Two plans are listed: Jasper AI Creator — Personal at 5830 BDT and Jasper Pro at 11890 BDT.
  - Q (BN): Jasper AI-এর কোন কোন প্ল্যান আছে এবং দাম কত টাকা?
  - A (BN): দুটি প্ল্যান আছে: Jasper AI Creator — Personal ৫830 BDT এবং Jasper Pro ১১,৮৯০ BDT।
- FAQ 2
  - Q (EN): What is included in the Jasper Pro plan?
  - A (EN): The Pro plan includes 1 seat, 2 Brand Voices, 5 Knowledge assets and 3 Audiences, and runs on your own account. Features, limits and prices are set by Jasper and can change.
  - Q (BN): Jasper Pro প্ল্যানে কী কী আছে?
  - A (BN): Pro প্ল্যানে ১টি সিট, ২টি Brand Voice, ৫টি Knowledge asset ও ৩টি Audience আছে এবং এটি আপনার নিজের অ্যাকাউন্টে চলে। ফিচার, লিমিট ও দাম Jasper নির্ধারণ করে এবং তা বদলাতে পারে।
- FAQ 3
  - Q (EN): What can I write with Jasper AI Creator — Personal?
  - A (EN): It is an AI marketing copywriter for blogs, ads, emails and social media, with SEO content and brand voice among its listed capabilities. It comes with your own dedicated account.
  - Q (BN): Jasper AI Creator — Personal দিয়ে কী লেখা যায়?
  - A (BN): এটি ব্লগ, অ্যাড, ইমেইল ও সোশ্যাল মিডিয়ার জন্য AI মার্কেটিং কপিরাইটার। তালিকাভুক্ত ক্ষমতার মধ্যে SEO কনটেন্ট ও brand voice আছে। এটি আপনার নিজস্ব ডেডিকেটেড অ্যাকাউন্টে পাবেন।
- Missing data: Delivery time and how the account is delivered after payment; Refund or replacement policy; Subscription duration/billing period (monthly or yearly) for each plan; Payment methods accepted in Bangladesh (bKash, Nagad, etc.); Seat count and limits for the Creator plan; Whether officialUSD prices (39 and 69) should be shown and how they relate to BDT prices; Renewal and support details

## /leonardo-ai-bangladesh

- English meta: **applied**
- Draft (BN): Leonardo AI Essential ২২৯০ BDT ও Premium ৫১৯০ BDT, আপনার নিজের অ্যাকাউন্টে। AI ছবি ও ভিডিও তৈরির টোকেন ও ফিচার তুলনা করুন।
- FAQ 1
  - Q (EN): What is the difference between Leonardo AI Essential and Premium?
  - A (EN): Essential (2290 BDT) has 8,500 fast tokens a month, a 25,500 token bank, 80+ models and private creations. Premium (5190 BDT) has 25,000 fast tokens a month, a 75,000 token bank and up to 3 generations at the same time. Features, limits and prices are set by Leonardo.Ai and can change.
  - Q (BN): Leonardo AI Essential ও Premium প্ল্যানের পার্থক্য কী?
  - A (BN): Essential (২২৯০ BDT) প্ল্যানে মাসে ৮,৫০০ ফাস্ট টোকেন, ২৫,৫০০ টোকেন ব্যাংক, ৮০+ মডেল ও প্রাইভেট ক্রিয়েশন আছে। Premium (৫১৯০ BDT) প্ল্যানে মাসে ২৫,০০০ ফাস্ট টোকেন, ৭৫,০০০ টোকেন ব্যাংক ও একসাথে সর্বোচ্চ ৩টি জেনারেশন আছে। ফিচার, সীমা ও দাম Leonardo.Ai নির্ধারণ করে এবং তা বদলাতে পারে।
- FAQ 2
  - Q (EN): Does Leonardo AI run on my own account?
  - A (EN): Yes. Both Leonardo AI Essential and Leonardo AI Premium are listed as personal access and run on your own account.
  - Q (BN): Leonardo AI কি আমার নিজের অ্যাকাউন্টে চলবে?
  - A (BN): হ্যাঁ। Leonardo AI Essential ও Premium দুটিই পার্সোনাল অ্যাক্সেস হিসেবে তালিকাভুক্ত এবং আপনার নিজের অ্যাকাউন্টে চলে।
- FAQ 3
  - Q (EN): What can I create with Leonardo AI?
  - A (EN): Leonardo AI is used for AI image and video generation. Essential also includes private creations. Features and limits are set by Leonardo.Ai and can change.
  - Q (BN): Leonardo AI দিয়ে কী তৈরি করা যায়?
  - A (BN): Leonardo AI দিয়ে AI ছবি ও ভিডিও তৈরি করা যায়। Essential প্ল্যানে প্রাইভেট ক্রিয়েশনও আছে। ফিচার ও সীমা Leonardo.Ai নির্ধারণ করে এবং তা বদলাতে পারে।
- Missing data: Delivery time and how the plan is delivered after payment; Refund or replacement policy; Payment methods (e.g. bKash, Nagad) accepted; Subscription duration and renewal terms; How the plan is activated on the buyer's own account; Whether video generation limits differ between Essential and Premium; Support contact and hours

## /manus-ai-bangladesh

- English meta: **not applied** (validator: price 5990 is not a published price of this page; validator: price 3490 is not a published price of this page; validator: price 34190 is not a published price of this page; validator: BDT figure 5990, is not a current catalog price; validator: BDT figure 3490, is not a current catalog price; validator: BDT figure 34190 is not a current catalog price)
  - Draft (EN): Buy Manus AI in Bangladesh: Personal BDT 5990, Pro BDT 3490, Max BDT 34190 and Team plans. Agent Mode, Wide Research and AI Slides.
- Draft (BN): বাংলাদেশে Manus AI: Personal BDT 5990, Pro BDT 3490, Max BDT 34190 ও Team প্ল্যান। Agent Mode, Wide Research ও AI Slides সহ।
- FAQ 1
  - Q (EN): Which Manus AI plans can I buy and what do they cost?
  - A (EN): The page lists four options: Manus AI — Personal at BDT 5990, Manus Pro at BDT 3490, Manus Max at BDT 34190 and Manus Team at BDT 3490.
  - Q (BN): কোন কোন Manus AI প্ল্যান কেনা যায় এবং দাম কত?
  - A (BN): পেজে চারটি অপশন আছে: Manus AI — Personal BDT 5990, Manus Pro BDT 3490, Manus Max BDT 34190 এবং Manus Team BDT 3490।
- FAQ 2
  - Q (EN): What does Manus Pro include?
  - A (EN): Manus Pro is the paid tier of the Manus autonomous AI agent, on your own account. It has credit-based monthly tiers (larger credit pools at higher tiers) with Agent Mode for multi-step tasks, Wide Research, AI Slides, AI Image, Website Builder and WebDev, and scheduled and concurrent tasks.
  - Q (BN): Manus Pro-তে কী কী পাওয়া যায়?
  - A (BN): Manus Pro হলো Manus AI এজেন্টের পেইড প্ল্যান, আপনার নিজের অ্যাকাউন্টে। এতে ক্রেডিট-ভিত্তিক মাসিক টিয়ার আছে (উচ্চ টিয়ারে বড় ক্রেডিট পুল)। সঙ্গে আছে মাল্টি-স্টেপ কাজের জন্য Agent Mode, Wide Research, AI Slides, AI Image, Website Builder ও WebDev এবং শিডিউলড ও কনকারেন্ট টাস্ক।
- FAQ 3
  - Q (EN): Is there a Manus plan for teams or agencies?
  - A (EN): [withheld: mentions shared plans]
  - Q (BN): টিম বা এজেন্সির জন্য কি Manus প্ল্যান আছে?
  - A (BN): হ্যাঁ। Manus Team টিম ও এজেন্সির জন্য নামভিত্তিক সিট প্ল্যান, দাম BDT 3490। এতে প্রতি সদস্যের জন্য নামভিত্তিক সিট, SSO ও অ্যাক্সেস কন্ট্রোল, টিম অ্যানালিটিক্স, টেমপ্লেট ও ওয়ার্কস্পেস এবং প্রতি সিটে ক্রেডিট পুল উল্লেখ আছে।
- Missing data: Delivery time and how delivery works for each plan; Refund or replacement policy; Payment methods for all plans (bKash/Nagad appears only in the garbled Personal Bangla text); Credit amounts per tier and what separates Pro from Max; Billing period and renewal terms for each plan; Team plan details: minimum seats, whether BDT 3490 is per seat, and why accessType says personal; What the Personal plan includes versus Pro (its Bangla description is garbled); Whether Max has any features different from Pro

## /microsoft-copilot-pro-bangladesh

- English meta: **not applied** (validator: price 2990 is not a published price of this page; validator: BDT figure 2990 is not a current catalog price)
  - Draft (EN): Microsoft Copilot Pro for Bangladesh: BDT 2990. Also Microsoft 365 Personal, Premium and Family plans with Word, Excel, PowerPoint and Outlook.
- Draft (BN): বাংলাদেশে Microsoft Copilot Pro: BDT 2990। সাথে Microsoft 365 Personal, Premium ও Family প্ল্যান—Word, Excel, PowerPoint ও Outlook-এর জন্য।
- FAQ 1
  - Q (EN): Which apps does Microsoft Copilot Pro work in?
  - A (EN): Microsoft Copilot Pro — Personal is an AI assistant integrated into Word, Excel, PowerPoint, Outlook and Teams, and is GPT-4 powered. It is listed at BDT 2990 and comes as your own dedicated account.
  - Q (BN): Microsoft Copilot Pro কোন অ্যাপগুলোতে কাজ করে?
  - A (BN): Microsoft Copilot Pro — Personal হলো Word, Excel, PowerPoint, Outlook ও Teams-এ ইন্টিগ্রেটেড একটি AI অ্যাসিস্ট্যান্ট, যা GPT-4 পাওয়ারড। এর দাম BDT 2990 এবং এটি আপনার নিজস্ব ডেডিকেটেড অ্যাকাউন্টে দেওয়া হয়।
- FAQ 2
  - Q (EN): Who gets the AI features in Microsoft 365 Family?
  - A (EN): [withheld: mentions shared plans]
  - Q (BN): Microsoft 365 Family-তে AI ফিচার কে পায়?
  - A (BN): [withheld: mentions shared plans]
- FAQ 3
  - Q (EN): What do Microsoft 365 Personal and Microsoft 365 Premium include?
  - A (EN): Both are listed as Microsoft 365 Copilot, the business tier of Copilot inside Word, Excel, PowerPoint, Outlook and Teams. It is grounded in your organization's data (Microsoft Graph) on named business seats under your own Microsoft 365 tenant, with admin and security controls. Microsoft 365 Personal is BDT 1990 and Microsoft 365 Premium is BDT 3490.
  - Q (BN): Microsoft 365 Personal ও Microsoft 365 Premium-এ কী কী আছে?
  - A (BN): দুটিই Microsoft 365 Copilot হিসেবে তালিকাভুক্ত, অর্থাৎ Word, Excel, PowerPoint, Outlook ও Teams-এ বিজনেস Copilot। এটি আপনার প্রতিষ্ঠানের ডেটার (Microsoft Graph) ওপর ভিত্তি করে, আপনার নিজস্ব Microsoft 365 টেন্যান্টে নামভিত্তিক বিজনেস সিটে চলে, সাথে অ্যাডমিন ও সিকিউরিটি কন্ট্রোল আছে। Microsoft 365 Personal-এর দাম BDT 1990 এবং Microsoft 365 Premium-এর দাম BDT 3490।
- Missing data: Billing period (monthly/yearly) for each plan's BDT price; Delivery time and how access is delivered after payment; Refund or replacement policy; Payment methods accepted in Bangladesh; [withheld: mentions shared plans]; Whether Microsoft 365 Personal/Premium require an existing Microsoft 365 tenant or one is provided; Whether Copilot Pro needs an existing Microsoft 365 subscription; Account and sign-in setup details (for reviewer to decide what can be stated); Usage limits for Copilot Pro and Microsoft 365 plans; Support channel and support hours

## /midjourney-bangladesh

- English meta: **not applied** (current description is specific, unique and within the limit)
  - Draft (EN): Buy Midjourney in Bangladesh: Basic at 1990 BDT, plus Standard, Pro and Mega plans on your own personal account. See plans and details.
- Draft (BN): বাংলাদেশে Midjourney কিনুন: Basic 1990 BDT। Standard, Pro ও Mega প্ল্যান নিজের অ্যাকাউন্টে। প্ল্যানের বিস্তারিত দেখুন।
- FAQ 1
  - Q (EN): Which Midjourney plans can I get here?
  - A (EN): The page lists Midjourney Basic, Standard, Pro and Mega. All are personal access, and Basic runs on your own account. Features, limits and prices are set by Midjourney and can change.
  - Q (BN): এখানে কোন কোন Midjourney প্ল্যান পাওয়া যায়?
  - A (BN): পেজে Midjourney Basic, Standard, Pro ও Mega তালিকাভুক্ত আছে। সবগুলোই পার্সোনাল অ্যাক্সেস, আর Basic আপনার নিজের অ্যাকাউন্টে চলে। ফিচার, লিমিট ও দাম Midjourney ঠিক করে এবং তা বদলাতে পারে।
- FAQ 2
  - Q (EN): What is the price of Midjourney Basic and what does it include?
  - A (EN): Midjourney Basic is 1990 BDT. It is for AI image generation and includes 3.3 hours of Fast GPU time a month (200 minutes).
  - Q (BN): Midjourney Basic-এর দাম কত এবং এতে কী আছে?
  - A (BN): Midjourney Basic-এর দাম 1990 BDT। এটি AI দিয়ে ছবি তৈরির জন্য এবং মাসে ৩.৩ ঘণ্টা (২০০ মিনিট) Fast GPU সময় আছে।
- FAQ 3
  - Q (EN): What does Midjourney Mega offer and how much is it?
  - A (EN): Midjourney Mega is 20490 BDT. It includes 60hr fast GPU and all features, and is described as being for high-volume studios.
  - Q (BN): Midjourney Mega-তে কী পাওয়া যায় এবং দাম কত?
  - A (BN): Midjourney Mega-এর দাম 20490 BDT। এতে 60hr fast GPU ও সব ফিচার আছে এবং এটি হাই-ভলিউম স্টুডিওর জন্য বলা হয়েছে।
- Missing data: BDT prices for Midjourney Standard and Pro (no price in PAGE_DATA); Delivery or activation time, to be confirmed before payment; Payment methods accepted in Bangladesh; Refund or replacement policy; Subscription duration and renewal terms; Whether Basic and Mega include commercial rights (stated only for Standard and Pro); How activation works on the buyer's own account

## /murf-ai-bangladesh

- English meta: **not applied** (validator: price 2840 is not a published price of this page)
  - Draft (EN): Murf AI in Bangladesh: Personal plan at 2840 BDT and Creator plan at 4990 BDT. AI text-to-speech voiceovers on your own account. Compare plans here.
- Draft (BN): Murf AI বাংলাদেশে: Personal ২৮৪০ BDT, Creator ৪৯৯০ BDT। নিজের অ্যাকাউন্টে AI টেক্সট-টু-স্পিচ ভয়েসওভার। প্ল্যান দেখুন।
- FAQ 1
  - Q (EN): What Murf AI plans are available and what do they cost?
  - A (EN): Two plans are listed: Murf AI — Personal at 2840 BDT and Murf AI Creator at 4990 BDT. Features, limits and prices are set by Murf and can change.
  - Q (BN): Murf AI-এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): দুটি প্ল্যান আছে: Murf AI — Personal ২৮৪০ BDT এবং Murf AI Creator ৪৯৯০ BDT। ফিচার, লিমিট ও দাম Murf নির্ধারণ করে এবং তা বদলাতে পারে।
- FAQ 2
  - Q (EN): What does the Creator plan include?
  - A (EN): On monthly billing, the Creator plan includes 2 hours of voice generation a month, 100 projects, 1 editor and commercial rights. It runs on your own account.
  - Q (BN): Creator প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): মাসিক বিলিংয়ে Creator প্ল্যানে মাসে ২ ঘণ্টা ভয়েস জেনারেশন, ১০০টি প্রজেক্ট, ১ জন এডিটর ও কমার্শিয়াল রাইটস আছে। এটি আপনার নিজের অ্যাকাউন্টে চলে।
- FAQ 3
  - Q (EN): How many voices and languages does Murf AI offer, and what can I use it for?
  - A (EN): The Personal plan is described as AI text-to-speech with 120+ voices in 20+ languages, for studio-quality voiceovers for videos, ads, e-learning and presentations. It comes with your own dedicated account.
  - Q (BN): Murf AI-তে কতগুলো ভয়েস ও ভাষা আছে এবং কী কাজে ব্যবহার করা যায়?
  - A (BN): Personal প্ল্যানের বর্ণনায় আছে ১২০+ ভয়েস, ২০+ ভাষায় AI টেক্সট-টু-স্পিচ, যা ভিডিও, অ্যাড, ই-লার্নিং ও প্রেজেন্টেশনের স্টুডিও-কোয়ালিটি ভয়েসওভারের জন্য। এতে আপনার নিজস্ব অ্যাকাউন্ট থাকে।
- Missing data: Delivery time and how the subscription is delivered after payment; Refund or replacement policy; Payment methods available in Bangladesh; Subscription duration and renewal terms for each plan (price period is not stated); Personal plan limits (voice generation hours, projects, editors, commercial rights); Whether voice cloning on the Personal plan has any conditions (listed in capabilities only); Support channels and after-sales help; Whether Bangla voices are available (description only mentions Bangla-accented English)

## /notion-business-bangladesh

- English meta: **not applied** (validator: price 4,800 is not a published price of this page; validator: price 800 is not a published price of this page; validator: BDT figure 4,800 is not a current catalog price; validator: BDT figure 800 is not a current catalog price)
  - Draft (EN): Notion Business 6-month plan for ৳4,800 one-time (৳800/mo), with Notion AI, teamspaces and SSO. Notion Plus from ৳2,290. Pay with bKash/Nagad.
- Draft (BN): Notion Business ৬ মাসের প্ল্যান ৳4,800 একবারে (৳800/মাস), Notion AI সহ। Notion Plus ৳2,290। bKash/Nagad দিয়ে পে করুন।
- FAQ 1
  - Q (EN): How much is the Notion Business 6-month plan in Bangladesh?
  - A (EN): The Notion Business 6-month plan is ৳4,800 one-time, which works out to ৳800/mo. The listing says there is no monthly renewal hassle.
  - Q (BN): বাংলাদেশে Notion Business ৬ মাসের প্ল্যানের দাম কত?
  - A (BN): Notion Business ৬ মাসের প্ল্যান একবারে ৳4,800 (৳800/মাস)। লিস্টিং অনুযায়ী এতে মাসিক রিনিউয়ের ঝামেলা নেই।
- FAQ 2
  - Q (EN): What does the Notion Business plan include?
  - A (EN): It is the official Notion Business Plan with Notion AI included, teamspaces, SSO and 90-day history. It runs on a personal access type.
  - Q (BN): Notion Business প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): এটি অফিসিয়াল Notion Business Plan, যাতে Notion AI, teamspaces, SSO এবং ৯০ দিনের হিস্টrি অন্তর্ভুক্ত। অ্যাকসেস টাইপ personal।
- FAQ 3
  - Q (EN): Which payment methods can I use?
  - A (EN): TO-CONFIRM: the product descriptions mention paying with bKash/Nagad, but PAGE_DATA has no full list of payment methods, checkout steps or when delivery is confirmed.
  - Q (BN): কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): TO-CONFIRM: বর্ণনায় bKash/Nagad দিয়ে পে করার কথা আছে, কিন্তু পূর্ণ পেমেন্ট মাধ্যমের তালিকা, চেকআউট ধাপ ও ডেলিভারি নিশ্চিতকরণের তথ্য PAGE_DATA-তে নেই।
- Missing data: BDT price for Notion Business — Monthly (only officialUSD 20 is given, no BDT price); Delivery method and time, confirmed before payment; Refund and support policy; Full list of accepted payment methods and checkout steps; Whether the plan is per seat for Business and how many seats are included; Renewal and activation details for the 6-month plan; What account or email setup the buyer needs to provide; Whether Notion Plus includes Notion AI

## /opus-clip-bangladesh

- English meta: **not applied** (validator: price 2240 is not a published price of this page; current description is specific, unique and within the limit)
  - Draft (EN): Buy Opus Clip in Bangladesh: Personal 2240 BDT, Starter 2740 BDT, Pro 4990 BDT. AI short clips from long videos on your own account.
- Draft (BN): বাংলাদেশে Opus Clip কিনুন: Personal 2240, Starter 2740, Pro 4990 BDT। নিজের অ্যাকাউন্টে AI দিয়ে লম্বা ভিডিও থেকে শর্ট ক্লিপ।
- FAQ 1
  - Q (EN): What Opus Clip plans are available and what do they cost?
  - A (EN): Three plans are listed: Opus Clip Personal at 2240 BDT, OpusClip Starter at 2740 BDT and OpusClip Pro at 4990 BDT.
  - Q (BN): Opus Clip এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): তিনটি প্ল্যান আছে: Opus Clip Personal 2240 BDT, OpusClip Starter 2740 BDT এবং OpusClip Pro 4990 BDT।
- FAQ 2
  - Q (EN): What is the difference between OpusClip Starter and Pro?
  - A (EN): Starter exports without a watermark in 9:16 only, and media is stored for 29 days. Pro supports 9:16, 1:1 and 16:9, has 100 GB of media storage and a team workspace for up to 4 users.
  - Q (BN): OpusClip Starter ও Pro এর মধ্যে পার্থক্য কী?
  - A (BN): Starter প্ল্যানে ওয়াটারমার্ক ছাড়া এক্সপোর্ট, শুধু 9:16 এবং মিডিয়া ২৯ দিন থাকে। Pro প্ল্যানে 9:16, 1:1 ও 16:9, ১০০ GB মিডিয়া স্টোরেজ এবং সর্বোচ্চ ৪ জনের টিম ওয়ার্কস্পেস আছে।
- FAQ 3
  - Q (EN): Does the plan run on my own account, and can features or prices change?
  - A (EN): Yes. The plans are listed as personal access and run on your own account. For Starter and Pro, features, limits and prices are set by Opus and can change.
  - Q (BN): প্ল্যানটি কি আমার নিজের অ্যাকাউন্টে চলবে, আর ফিচার বা দাম কি বদলাতে পারে?
  - A (BN): হ্যাঁ। প্ল্যানগুলো personal অ্যাক্সেস হিসেবে তালিকাভুক্ত এবং আপনার নিজের অ্যাকাউন্টে চলে। Starter ও Pro এর ফিচার, লিমিট ও দাম Opus নির্ধারণ করে এবং বদলাতে পারে।
- Missing data: Delivery time and how the plan is set up after purchase; Payment methods accepted in Bangladesh; Refund or replacement policy; Subscription duration and renewal terms; Personal plan limits (watermark, aspect ratios, storage, credits); Why Personal (2240 BDT) and Starter (2740 BDT) differ in price despite the same official USD 15; Monthly clip or processing-minute limits for each plan

## /otter-ai-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Otter.ai Pro নিন ৩০৪০ BDT-তে: AI মিটিং নোট ও ট্রান্সক্রিপশন, মাসে ১,২০০ মিনিট, আপনার নিজের অ্যাকাউন্টে।
- FAQ 1
  - Q (EN): How much is Otter.ai Pro on AI Premium Shop?
  - A (EN): Otter.ai Pro is listed at BDT 3040. Features, limits and prices are set by Otter.ai and can change.
  - Q (BN): AI Premium Shop-এ Otter.ai Pro-এর দাম কত?
  - A (BN): Otter.ai Pro-এর তালিকাভুক্ত দাম ৩০৪০ BDT। ফিচার, লিমিট ও দাম Otter.ai ঠিক করে এবং তা পরিবর্তন হতে পারে।
- FAQ 2
  - Q (EN): What does the Otter.ai Pro plan include?
  - A (EN): It offers AI meeting notes and transcription, with 1,200 transcription minutes a month, up to 90 minutes per meeting and 10 file imports a month.
  - Q (BN): Otter.ai Pro প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): এতে AI মিটিং নোট ও ট্রান্সক্রিপশন পাওয়া যায়, মাসে ১,২০০ মিনিট ট্রান্সক্রিপশন, প্রতি মিটিং সর্বোচ্চ ৯০ মিনিট ও মাসে ১০টি ফাইল ইমপোর্ট।
- FAQ 3
  - Q (EN): Does Otter.ai Pro run on my own account?
  - A (EN): Yes. The access type is personal and the plan runs on your own account.
  - Q (BN): Otter.ai Pro কি আমার নিজের অ্যাকাউন্টে চলবে?
  - A (BN): হ্যাঁ। অ্যাক্সেস ধরন personal এবং প্ল্যানটি আপনার নিজের অ্যাকাউন্টে চলে।
- Missing data: Delivery time and how the plan is activated; Payment methods (bKash, Nagad, card, etc.); Refund or replacement policy; Subscription duration (monthly or other) covered by the BDT 3040 price; Whether the buyer needs an existing Otter.ai account or email; Support contact and hours; Supported languages for transcription (e.g. Bangla support)

## /perplexity-pro-bangladesh

- English meta: **not applied** (current description is specific, unique and within the limit)
  - Draft (EN): Get Perplexity Pro Personal in Bangladesh for BDT 3490: 300+ Pro searches/day, choose AI models, deep research and file uploads. Pay with bKash/Nagad.
- Draft (BN): Perplexity Pro Personal মাত্র ৳3490 এ: দিনে 300+ Pro searches, AI মডেল বেছে নেওয়া, deep research ও ফাইল আপলোড। bKash/Nagad এ পে করুন।
- FAQ 1
  - Q (EN): How much does Perplexity Pro Personal cost in Bangladesh?
  - A (EN): Perplexity Pro — Personal is listed at BDT 3490.
  - Q (BN): বাংলাদেশে Perplexity Pro Personal এর দাম কত?
  - A (BN): Perplexity Pro — Personal এর তালিকাভুক্ত দাম 3490 BDT।
- FAQ 2
  - Q (EN): What do I get with Perplexity Pro Personal?
  - A (EN): The listing says it is full Perplexity Pro, with 300+ Pro searches/day, a choice of AI models, deep research and file uploads.
  - Q (BN): Perplexity Pro Personal এ আমি কী কী পাব?
  - A (BN): লিস্টিং অনুযায়ী এটি full Perplexity Pro, যেখানে আছে দিনে 300+ Pro searches, AI মডেল বেছে নেওয়ার সুযোগ, deep research এবং ফাইল আপলোড।
- FAQ 3
  - Q (EN): Can I pay with bKash or Nagad?
  - A (EN): Yes, the Bangla product description for Perplexity Pro says you can pay with bKash/Nagad.
  - Q (BN): আমি কি bKash বা Nagad দিয়ে পেমেন্ট করতে পারব?
  - A (BN): হ্যাঁ, Perplexity Pro এর বাংলা বিবরণে বলা আছে bKash/Nagad দিয়ে পে করা যায়।
- Missing data: BDT price for Perplexity Max — Personal (only the official USD figure is in the data, so no price can be quoted); Subscription duration/billing period for each variant; Delivery time and how access is delivered after payment; Refund or replacement policy; Whether the subscription is on the buyer's own account or a new account (account setup details); Renewal process and renewal price; Support channel and hours; Whether the Bangla description for Max is correct (it duplicates the Pro text)

## /pika-labs-bangladesh

- Draft flags: mentions shared plan/account
- English meta: **not applied** (flagged: mentions shared plan/account; validator: price 1200 is not a published price of this page; validator: BDT figure 1200 is not a current catalog price)
  - Draft (EN): Get Pika Labs Personal in Bangladesh for BDT 1200. Text-to-video AI for Shorts and Reels, on your own dedicated account. See details on AI Premium Shop.
- Draft (BN): বাংলাদেশে Pika Labs Personal মাত্র 1200 BDT-তে। Shorts ও Reels ক্রিয়েটরদের জন্য টেক্সট-টু-ভিডিও AI, আপনার নিজস্ব ডেডিকেটেড অ্যাকাউন্টে।
- FAQ 1
  - Q (EN): What can I do with Pika Labs Personal?
  - A (EN): Pika Labs Personal offers text-to-video, image-to-video, video-editing and AI effects. You can create cinematic videos from prompts, suited to creators making Shorts and Reels.
  - Q (BN): Pika Labs Personal দিয়ে কী করা যায়?
  - A (BN): Pika Labs Personal-এ টেক্সট-টু-ভিডিও, ইমেজ-টু-ভিডিও, ভিডিও এডিটিং ও AI ইফেক্ট পাওয়া যায়। প্রম্পট থেকে সিনেমাটিক ভিডিও তৈরি করা যায়, যা Shorts ও Reels ক্রিয়েটরদের জন্য উপযোগী।
- FAQ 2
  - Q (EN): How much does Pika Labs Personal cost in Bangladesh?
  - A (EN): Pika Labs Personal is listed at BDT 1200.
  - Q (BN): বাংলাদেশে Pika Labs Personal-এর দাম কত?
  - A (BN): Pika Labs Personal-এর তালিকাভুক্ত দাম 1200 BDT।
- FAQ 3
  - Q (EN): [withheld: mentions shared plans]
  - A (EN): No. The Personal plan is described as your own dedicated account.
  - Q (BN): [withheld: mentions shared plans]
  - A (BN): না। Personal প্ল্যানটি আপনার নিজস্ব ডেডিকেটেড অ্যাকাউন্ট হিসেবে বর্ণিত।
- Missing data: Subscription duration / billing period; Delivery time and how the account is delivered, to be confirmed before payment; Refund or replacement policy; Payment methods accepted (e.g. bKash, Nagad); Usage limits such as credits, video length, resolution or watermark; Whether the BDT price is a one-time or recurring charge; Other plan tiers, if any

## /product/b2b-implementation-bangladesh

- English meta: **not applied** (validator: price 25000 is not a published price of this page)
  - Draft (EN): B2B AI implementation in Bangladesh: custom setup, 5hr training, workflow automation and 30-day support for 25000 BDT. Pay via bKash or Nagad.
- Draft (BN): বাংলাদেশে B2B AI ইমপ্লিমেন্টেশন: কাস্টম সেটআপ, 5 ঘণ্টার ট্রেনিং, ওয়ার্কফ্লো অটোমেশন ও 30 দিনের সাপোর্ট। মূল্য 25000 BDT।
- FAQ 1
  - Q (EN): What is included in the B2B Implementation Service?
  - A (EN): It is a full AI implementation for B2B, including custom setup, 5hr training, workflow automation and 30-day support. It is listed at 25000 BDT in the Enterprise tier.
  - Q (BN): B2B Implementation Service-এ কী কী অন্তর্ভুক্ত?
  - A (BN): এটি B2B-এর জন্য সম্পূর্ণ AI ইমপ্লিমেন্টেশন, যাতে আছে কাস্টম সেটআপ, 5 ঘণ্টার ট্রেনিং, ওয়ার্কফ্লো অটোমেশন ও 30 দিনের সাপোর্ট। এটি Enterprise টিয়ারে 25000 BDT মূল্যে তালিকাভুক্ত।
- FAQ 2
  - Q (EN): What payment methods can I use?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): কোন পেমেন্ট পদ্ধতি ব্যবহার করা যাবে?
  - A (BN): bKash, Nagad, Rocket অথবা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How does delivery work for this service?
  - A (EN): Delivery is arranged custom via WhatsApp after payment confirmation. The exact delivery details are confirmed before payment.
  - Q (BN): এই সার্ভিসের ডেলিভারি কীভাবে হয়?
  - A (BN): পেমেন্ট নিশ্চিত হওয়ার পর WhatsApp-এর মাধ্যমে কাস্টম ডেলিভারির ব্যবস্থা করা হয়। ডেলিভারির সুনির্দিষ্ট বিবরণ পেমেন্টের আগে নিশ্চিত করা হয়।
- Missing data: Delivery/start timeline for the implementation; Whether the 30-day replacement guarantee in the FAQ applies to a service, and the refund policy for this service; Which AI tools and platforms the setup covers; Scope and channels of the 30-day support; Company size or eligibility requirements; Whether the 25000 BDT price is per company, per project or includes VAT; Training format (online or on-site) and who attends the 5hr session; Clean Bangla description (descriptionBN and useCases appear garbled)

## /product/business-package-bangladesh

- English meta: **not applied** (validator: price 15000 is not a published price of this page; validator: BDT figure 15000 is not a current catalog price)
  - Draft (EN): Business Package: ChatGPT Biz, Google AI, Notion, Midjourney, Claude and 2hr setup for BDT 15000. Pay by bKash, Nagad, Rocket or bank transfer.
- Draft (BN): বিজনেস প্যাকেজ: ChatGPT Biz, Google AI, Notion, Midjourney, Claude ও ২ ঘণ্টা সেটআপ, BDT 15000। bKash, Nagad বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What is included in the Business Package?
  - A (EN): The Business Package (BDT 15000) is described as a full AI stack for businesses: ChatGPT Biz, Google AI, Notion, Midjourney, Claude and a 2hr setup.
  - Q (BN): বিজনেস প্যাকেজে কী কী আছে?
  - A (BN): বিজনেস প্যাকেজ (BDT 15000) ব্যবসার জন্য একটি পূর্ণ AI স্ট্যাক: ChatGPT Biz, Google AI, Notion, Midjourney, Claude এবং ২ ঘণ্টার সেটআপ।
- FAQ 2
  - Q (EN): What payment methods can I use for the Business Package?
  - A (EN): You can pay with bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): বিজনেস প্যাকেজের জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যাবে?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How is the Business Package delivered, and what if something goes wrong?
  - A (EN): Delivery is handled via WhatsApp after payment confirmation. The delivery timing and the replacement guarantee terms are confirmed before payment.
  - Q (BN): বিজনেস প্যাকেজ কীভাবে ডেলিভারি হয়, আর সমস্যা হলে কী হবে?
  - A (BN): পেমেন্ট নিশ্চিত হওয়ার পর WhatsApp-এর মাধ্যমে ডেলিভারি দেওয়া হয়। ডেলিভারির সময় এবং রিপ্লেসমেন্ট গ্যারান্টির শর্ত পেমেন্টের আগে নিশ্চিত করা হয়।
- Missing data: Subscription duration / billing period for BDT 15000 (one-time vs monthly); Number of users/seats included; Usage limits and plan tier of each included tool (ChatGPT Biz, Google AI, Notion, Midjourney, Claude); What the 2hr setup covers and how it is scheduled; Exact terms of the 30-day replacement guarantee and refund policy; How access is provided (own account vs other method) and requirements from the buyer; Account security and login handling (to be confirmed by the shop)

## /product/freelancer-bundle-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: price 3999 is not a published price of this page; validator: blocked phrase "no international card" in: Freelancer Bundle, an AI toolkit for freelancers, at ৳3999. Pay with bKash, Naga; validator: BDT figure 3999 is not a current catalog price)
  - Draft (EN): Freelancer Bundle, an AI toolkit for freelancers, at ৳3999. Pay with bKash, Nagad, Rocket or bank transfer. No international card needed.
- Draft (BN): ফ্রীলান্সারদের জন্য AI টুলকিট Freelancer Bundle, ৳3999। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 1
  - Q (EN): Which AI tools are included in the Freelancer Bundle?
  - A (EN): TO-CONFIRM: the exact list of included tools. The English and Bangla descriptions in the data list different tools.
  - Q (BN): Freelancer Bundle-এ কোন কোন AI টুল আছে?
  - A (BN): TO-CONFIRM: বান্ডিলে ঠিক কোন কোন টুল আছে তার নিশ্চিত তালিকা। ইংরেজি ও বাংলা বিবরণে আলাদা টুলের নাম আছে।
- FAQ 2
  - Q (EN): What payment methods can I use for the Freelancer Bundle?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Freelancer Bundle কেনার জন্য কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How is the Freelancer Bundle delivered, and is there a replacement guarantee?
  - A (EN): Delivery is via WhatsApp after payment confirmation. The page mentions a 30-day replacement guarantee. The delivery time and the guarantee terms are confirmed before payment.
  - Q (BN): Freelancer Bundle কীভাবে ডেলিভারি দেওয়া হয়, আর রিপ্লেসমেন্ট গ্যারান্টি আছে কি?
  - A (BN): পেমেন্ট কনফার্ম হওয়ার পর WhatsApp-এর মাধ্যমে ডেলিভারি দেওয়া হয়। পেজে ৩০ দিনের রিপ্লেসমেন্ট গ্যারান্টির কথা আছে। ডেলিভারির সময় ও গ্যারান্টির শর্ত পেমেন্টের আগে নিশ্চিত করা হয়।
- Missing data: Confirmed list of tools in the bundle (English and Bangla descriptions conflict); Plan type, usage limits and subscription duration for each tool; Whether the tools are activated on the buyer's own account or a new account; Terms and conditions of the 30-day replacement guarantee; Basis for the 'Save ৳789' claim (individual tool prices); Refund policy; Whether the Bangla description is correct, since it contains garbled text

## /product/student-package-bangladesh

- Draft flags: mentions shared plan/account
- English meta: **not applied** (flagged: mentions shared plan/account; validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: price 449 is not a published price of this page; validator: price 899 is not a published price of this page; validator: blocked phrase "no international card" in: Student AI bundles in Bangladesh: Essentials at ৳449, University Pro at ৳899. Pa; validator: BDT figure 449, is not a current catalog price; validator: BDT figure 899 is not a current catalog price)
  - Draft (EN): Student AI bundles in Bangladesh: Essentials at ৳449, University Pro at ৳899. Pay with bKash, Nagad, Rocket or bank transfer. No international card.
- Draft (BN): শিক্ষার্থীদের AI প্যাকেজ: Student Essentials ৳449, University Pro ৳899। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What student packages are available and what do they cost?
  - A (EN): There are two bundles: Student Essentials Package at ৳449 (Essentials tier) and University Pro Package at ৳899 (Pro tier, with search capability added).
  - Q (BN): কোন কোন স্টুডেন্ট প্যাকেজ আছে এবং দাম কত?
  - A (BN): দুটি বান্ডেল আছে: Student Essentials Package ৳449 (Essentials টিয়ার) এবং University Pro Package ৳899 (Pro টিয়ার, সার্চ সুবিধাসহ)।
- FAQ 2
  - Q (EN): How can I pay for the student package from Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): বাংলাদেশ থেকে স্টুডেন্ট প্যাকেজের পেমেন্ট কীভাবে করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How and when will I receive my package after ordering?
  - A (EN): Delivery is handled via WhatsApp after payment confirmation. The delivery timing is confirmed before payment.
  - Q (BN): অর্ডারের পর প্যাকেজ কীভাবে এবং কখন পাব?
  - A (BN): পেমেন্ট নিশ্চিত হওয়ার পর WhatsApp-এর মাধ্যমে ডেলিভারি করা হয়। ডেলিভারির সময় পেমেন্টের আগে নিশ্চিত করা হয়।
- Missing data: Exact tools and plans included in each package (description and descriptionBN conflict); Subscription duration of each package; Usage limits or model access for each tool; Whether the University Pro price of ৳899 has any verified saving versus buying separately; Refund or replacement terms to be approved for publication; Eligibility: is student ID or proof required?; Account type/ownership details for each bundle (private vs not) to be confirmed by the shop

## /quillbot-premium-bangladesh

- English meta: **not applied** (validator: price 1490 is not a published price of this page)
  - Draft (EN): QuillBot Premium Personal for Bangladesh at 1490 BDT: paraphrasing, summarizer, grammar and plagiarism check on your own dedicated account.
- Draft (BN): বাংলাদেশে QuillBot Premium Personal মাত্র ১৪৯০ BDT: প্যারাফ্রেজ, সারাংশ, গ্রামার ও প্লাগিয়ারিজম চেক, আপনার নিজস্ব অ্যাকাউন্টে।
- FAQ 1
  - Q (EN): How much does QuillBot Premium Personal cost in Bangladesh?
  - A (EN): QuillBot Premium — Personal is listed at 1490 BDT.
  - Q (BN): বাংলাদেশে QuillBot Premium Personal-এর দাম কত?
  - A (BN): QuillBot Premium — Personal-এর তালিকাভুক্ত দাম 1490 BDT।
- FAQ 2
  - Q (EN): What can I do with QuillBot Premium Personal?
  - A (EN): It includes paraphrasing, summarizing, grammar checking, plagiarism detection, a citation generator and a translator. It is aimed at students writing theses and assignments in English.
  - Q (BN): QuillBot Premium Personal দিয়ে কী কী করা যায়?
  - A (BN): এতে প্যারাফ্রেজিং, সারাংশ তৈরি, ব্যাকরণ পরীক্ষা, প্লাগিয়ারিজম ডিটেকশন, সাইটেশন জেনারেটর এবং ট্রান্সলেটর আছে। ইংরেজিতে থিসিস ও অ্যাসাইনমেন্ট লেখা শিক্ষার্থীদের জন্য এটি উপযোগী।
- FAQ 3
  - Q (EN): Do I get my own account with this plan?
  - A (EN): Yes, the Personal plan is described as your own dedicated account (access type: personal).
  - Q (BN): এই প্ল্যানে কি আমি নিজস্ব অ্যাকাউন্ট পাব?
  - A (BN): হ্যাঁ, Personal প্ল্যানকে আপনার নিজস্ব ডেডিকেটেড অ্যাকাউন্ট হিসেবে বর্ণনা করা হয়েছে (access type: personal)।
- Missing data: Subscription duration (monthly, annual, etc.) of the 1490 BDT price; Delivery time and how the account is delivered; Refund or replacement policy; Accepted payment methods in Bangladesh (bKash, Nagad, etc.); Support channel and hours; Whether other tiers or plans are available; Word or usage limits of the Premium plan

## /replit-bangladesh

- English meta: **not applied** (validator: price 500 is not a published price of this page; validator: BDT figure 500 is not a current catalog price; current description is specific, unique and within the limit)
  - Draft (EN): Get Replit Core (Personal) at ৳500: a cloud IDE with AI Agent to build, deploy and host apps. Pay with bKash or Nagad.
- Draft (BN): Replit Core (Personal) মাত্র ৳500। AI Agent সহ ক্লাউড IDE-তে অ্যাপ বানান, deploy ও host করুন। bKash/Nagad দিয়ে পে করুন।
- FAQ 1
  - Q (EN): How much is Replit Core in Bangladesh?
  - A (EN): The Replit Core — Personal variant is listed at ৳500 as an AIPS SPECIAL offer.
  - Q (BN): বাংলাদেশে Replit Core-এর দাম কত?
  - A (BN): Replit Core — Personal ৳500 দামে AIPS SPECIAL হিসেবে তালিকাভুক্ত আছে।
- FAQ 2
  - Q (EN): What can I do with Replit Core?
  - A (EN): It is a cloud IDE with an AI Agent. You can build apps with AI, write code, debug, and deploy and host apps from your browser.
  - Q (BN): Replit Core দিয়ে কী করা যায়?
  - A (BN): এটি AI Agent সহ একটি ক্লাউড IDE। ব্রাউজার থেকে AI-এর সাহায্যে অ্যাপ বানানো, কোড লেখা, debug করা এবং deploy ও host করা যায়।
- FAQ 3
  - Q (EN): How can I pay for Replit Core?
  - A (EN): You can pay with bKash or Nagad.
  - Q (BN): Replit Core-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash বা Nagad দিয়ে পেমেন্ট করতে পারবেন।
- Missing data: Delivery time and how the subscription is activated after payment; Refund or replacement policy; Subscription duration (monthly or otherwise) and renewal terms; Usage limits or included AI Agent credits; What account setup is needed (e.g. whether it is on the buyer's own account); Support or contact channel after purchase; Whether other Replit tiers or plans are available; Meaning of the officialUSD 20 value and whether it can be shown on the page

## /runway-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Runway AI ভিডিও ও ছবির প্ল্যান: Standard ২৭৪০, Pro ৬০৪০, Max ১৬৩৪০ টাকা। নিজের অ্যাকাউন্টে চলে। ক্রেডিট ও স্টোরেজ মিলিয়ে দেখুন।
- FAQ 1
  - Q (EN): What are the Runway plans and prices in BDT?
  - A (EN): Runway Standard is BDT 2740, Runway Pro is BDT 6040 and Runway Max is BDT 16340. Features, limits and prices are set by Runway and can change.
  - Q (BN): Runway-এর প্ল্যান ও টাকায় দাম কত?
  - A (BN): Runway Standard ২৭৪০ টাকা (BDT 2740), Runway Pro ৬০৪০ টাকা (BDT 6040) এবং Runway Max ১৬৩৪০ টাকা (BDT 16340)। ফিচার, লিমিট ও দাম Runway ঠিক করে এবং তা পরিবর্তন হতে পারে।
- FAQ 2
  - Q (EN): How many credits and how much storage does each plan include?
  - A (EN): Standard has 625 credits a month, up to 3 projects and 20 GB of storage. Pro has 2,250 credits a month, 1 Brand Kit and 1 voice clone. Max has 9,500 credits a month, up to 10 projects and 500 GB of storage, and unused credits roll over for one month.
  - Q (BN): প্রতিটি প্ল্যানে কত ক্রেডিট ও স্টোরেজ পাওয়া যায়?
  - A (BN): Standard-এ মাসে ৬২৫ ক্রেডিট, সর্বোচ্চ ৩টি প্রজেক্ট ও ২০ GB স্টোরেজ। Pro-তে মাসে ২,২৫০ ক্রেডিট, ১টি Brand Kit ও ১টি ভয়েস ক্লোন। Max-এ মাসে ৯,৫০০ ক্রেডিট, সর্বোচ্চ ১০টি প্রজেক্ট ও ৫০০ GB স্টোরেজ; অব্যবহৃত ক্রেডিট এক মাস থাকে।
- FAQ 3
  - Q (EN): Will Runway run on my own account?
  - A (EN): Yes. According to the page data, each Runway plan here is personal access and runs on your own account.
  - Q (BN): Runway কি আমার নিজের অ্যাকাউন্টে চলবে?
  - A (BN): হ্যাঁ। পেজের তথ্য অনুযায়ী এখানকার প্রতিটি Runway প্ল্যান ব্যক্তিগত (personal) অ্যাকাউন্ট অ্যাক্সেস এবং তা আপনার নিজের অ্যাকাউন্টে চলে।
- Missing data: Delivery time and how activation works after payment; Refund or cancellation policy; Payment methods accepted in Bangladesh (bKash, Nagad, card, etc.); Subscription duration and renewal terms for the listed BDT prices; Support and contact options after purchase; Which Runway models or features are included per plan; Whether the listed price is monthly; Whether the BDT price includes VAT or fees

## /suno-ai-bangladesh

- English meta: **not applied** (validator: price 4990 is not a published price of this page; validator: BDT figure 4990 is not a current catalog price; current description is specific, unique and within the limit)
  - Draft (EN): Buy Suno AI Pro (BDT 4990) or Premier (BDT 5190) personal plans in Bangladesh. Pay with bKash or Nagad. Compare credits and features.
- Draft (BN): বাংলাদেশে Suno AI Pro (৪৯৯০ BDT) ও Premier (৫১৯০ BDT) পার্সোনাল প্ল্যান কিনুন। bKash/Nagad-এ পেমেন্ট করুন। ক্রেডিট ও ফিচার তুলনা করুন।
- FAQ 1
  - Q (EN): What is the price of Suno AI plans on AI Premium Shop?
  - A (EN): Suno AI Pro — Personal is BDT 4990 and Suno AI Premier — Personal is BDT 5190.
  - Q (BN): AI Premium Shop-এ Suno AI প্ল্যানের দাম কত?
  - A (BN): Suno AI Pro — Personal-এর দাম 4990 BDT এবং Suno AI Premier — Personal-এর দাম 5190 BDT।
- FAQ 2
  - Q (EN): What is the difference between Suno AI Pro and Premier?
  - A (EN): Pro includes 2500 credits/mo (~500 songs), the v5.5 model and commercial rights. Premier includes 10000 credits/mo (~2000 songs), Suno Studio and highest quality.
  - Q (BN): Suno AI Pro আর Premier-এর মধ্যে পার্থক্য কী?
  - A (BN): Pro-তে আছে মাসে 2500 ক্রেডিট (~500 গান), v5.5 মডেল ও কমার্শিয়াল রাইটস। Premier-এ আছে মাসে 10000 ক্রেডিট (~2000 গান), Suno Studio ও সর্বোচ্চ কোয়ালিটি।
- FAQ 3
  - Q (EN): How can I pay for Suno AI in Bangladesh?
  - A (EN): You can pay with bKash or Nagad. Delivery and refund details are not listed, so TO-CONFIRM: delivery time and refund policy before payment.
  - Q (BN): বাংলাদেশে Suno AI-এর পেমেন্ট কীভাবে করব?
  - A (BN): bKash বা Nagad দিয়ে পেমেন্ট করা যায়। TO-CONFIRM: ডেলিভারি সময় ও রিফান্ড নীতি ডেটায় নেই, পেমেন্টের আগে নিশ্চিত করতে হবে।
- Missing data: Delivery time and how the plan is delivered/activated; Refund or replacement policy; Subscription duration/billing period (monthly or otherwise) for the BDT price; Whether the plan is activated on the buyer's own account or a new account; Meaning and limits of 'commercial rights'; Support/contact channel after purchase; Whether the official USD prices (10 and 30) should be shown on the page

## /supergrok-bangladesh

- English meta: **not applied** (validator: price 1699 is not a published price of this page; current description is specific, unique and within the limit)
  - Draft (EN): Buy SuperGrok in Bangladesh: Lite Personal at 1699 BDT or Standard Personal at 5190 BDT. Compare features and pay with bKash.
- Draft (BN): বাংলাদেশে SuperGrok কিনুন: Lite Personal ১৬৯৯ BDT, Standard Personal ৫১৯০ BDT। ফিচার দেখে তুলনা করুন, bKash দিয়ে পে করুন।
- FAQ 1
  - Q (EN): What SuperGrok plans are available and how much do they cost?
  - A (EN): Two personal plans are listed: SuperGrok Lite — Personal at 1699 BDT and SuperGrok — Personal (Standard) at 5190 BDT.
  - Q (BN): কোন কোন SuperGrok প্ল্যান আছে এবং দাম কত?
  - A (BN): দুটি পার্সোনাল প্ল্যান আছে: SuperGrok Lite — Personal ১৬৯৯ BDT এবং SuperGrok — Personal (Standard) ৫১৯০ BDT।
- FAQ 2
  - Q (EN): What is the difference between SuperGrok Lite and the full SuperGrok plan?
  - A (EN): Lite lists Grok 4, AI image and video generation, 2x longer chat and an AI agent. The full SuperGrok plan lists Grok 4.1 unlimited, DeepSearch, HD images and 30s video, 4x AI agents and real-time X data.
  - Q (BN): SuperGrok Lite আর পূর্ণ SuperGrok প্ল্যানের পার্থক্য কী?
  - A (BN): Lite-এ Grok 4, AI ইমেজ ও ভিডিও জেনারেশন, 2x লম্বা চ্যাট এবং একটি AI agent দেওয়া আছে। পূর্ণ SuperGrok-এ Grok 4.1 unlimited, DeepSearch, HD ইমেজ ও 30s ভিডিও, 4x AI agents এবং রিয়েল-টাইম X ডেটা দেওয়া আছে।
- FAQ 3
  - Q (EN): Can I pay with bKash?
  - A (EN): Yes, the product descriptions say you can pay with bKash.
  - Q (BN): bKash দিয়ে কি পেমেন্ট করা যাবে?
  - A (BN): হ্যাঁ, প্রোডাক্ট বিবরণে বলা আছে bKash দিয়ে পে করা যাবে।
- Missing data: Delivery time and how the plan is delivered after payment; Refund or replacement policy; Subscription duration (monthly or otherwise) for each plan; Whether renewal is handled by the shop and the renewal price; Other accepted payment methods besides bKash; Exact usage limits for Lite (e.g. image/video quotas); Whether the official USD prices (10 and 30) may be shown on the page; Support contact and hours

## /synthesia-bangladesh

- English meta: **applied**
- Draft (BN): Synthesia Starter ৩৩৪০ BDT-তে: স্ক্রিপ্ট থেকে AI অ্যাভাটার ভিডিও, মাসে ১,২৫০ ক্রেডিট, আপনার নিজের অ্যাকাউন্টে।
- FAQ 1
  - Q (EN): What is the Synthesia Starter plan price in Bangladesh?
  - A (EN): Synthesia Starter is listed at BDT 3340. The official price listed in the data is USD 19.
  - Q (BN): বাংলাদেশে Synthesia Starter প্ল্যানের দাম কত?
  - A (BN): Synthesia Starter-এর দাম 3340 BDT। ডেটায় অফিসিয়াল দাম USD 19 উল্লেখ আছে।
- FAQ 2
  - Q (EN): What does Synthesia Starter do and how many credits are included?
  - A (EN): It creates AI avatar videos from a script. The Starter plan has 1,250 credits a month.
  - Q (BN): Synthesia Starter দিয়ে কী করা যায় এবং কতগুলো ক্রেডিট পাওয়া যায়?
  - A (BN): এটি দিয়ে স্ক্রিপ্ট থেকে AI অ্যাভাটার ভিডিও তৈরি করা যায়। Starter প্ল্যানে মাসে ১,২৫০ ক্রেডিট আছে।
- FAQ 3
  - Q (EN): Will Synthesia Starter run on my own account?
  - A (EN): Yes, it is a personal plan that runs on your own account. Features, limits and prices are set by Synthesia and can change.
  - Q (BN): Synthesia Starter কি আমার নিজের অ্যাকাউন্টে চলবে?
  - A (BN): হ্যাঁ, এটি personal প্ল্যান এবং আপনার নিজের অ্যাকাউন্টে চলে। ফিচার, সীমা ও দাম Synthesia ঠিক করে এবং তা বদলাতে পারে।
- Missing data: Delivery time and how the plan is activated after payment; Refund or replacement policy; Accepted payment methods (e.g. bKash, Nagad); Number of video minutes, avatars, languages and export quality included in Starter; Whether BDT 3340 is per month or another billing period; Other Synthesia tiers available, if any

## /udio-bangladesh

- English meta: **applied**
- Draft (BN): Udio Standard মাত্র ১৯৯০ টাকায়: নিজের অ্যাকাউন্টে AI গান তৈরি, মাসে ২,৪০০ ক্রেডিট এবং একসাথে ৬টি গান পর্যন্ত।
- FAQ 1
  - Q (EN): How much does Udio Standard cost and what do I get?
  - A (EN): Udio Standard is listed at BDT 1990. It is for AI music generation and includes 2,400 credits a month (no rollover) and up to 6 songs generated at the same time. Features, limits and prices are set by Udio and can change.
  - Q (BN): Udio Standard-এর দাম কত এবং এতে কী পাওয়া যায়?
  - A (BN): Udio Standard-এর তালিকাভুক্ত দাম ১৯৯০ টাকা (BDT 1990)। এটি AI দিয়ে গান তৈরির জন্য, এতে মাসে ২,৪০০ ক্রেডিট (জমা থাকে না) এবং একসাথে সর্বোচ্চ ৬টি গান তৈরি করা যায়। ফিচার, লিমিট ও দাম Udio নির্ধারণ করে এবং বদলাতে পারে।
- FAQ 2
  - Q (EN): Do unused credits carry over to the next month?
  - A (EN): No. The Standard plan has 2,400 credits a month with no rollover, so unused credits do not carry over.
  - Q (BN): ব্যবহার না করা ক্রেডিট কি পরের মাসে জমা থাকে?
  - A (BN): না। Standard প্ল্যানে মাসে ২,৪০০ ক্রেডিট পাওয়া যায় এবং তা জমা থাকে না, তাই অব্যবহৃত ক্রেডিট পরের মাসে যায় না।
- FAQ 3
  - Q (EN): Can I download the songs I make with Udio Standard?
  - A (EN): Please check Udio's current download rules before you order. Our records say downloads are disabled, and Udio sets the rules, which can change.
  - Q (BN): Udio Standard দিয়ে বানানো গান কি ডাউনলোড করা যায়?
  - A (BN): অর্ডারের আগে Udio-র বর্তমান ডাউনলোড নিয়ম দেখে নিন। আমাদের রেকর্ড অনুযায়ী ডাউনলোড বন্ধ আছে, আর নিয়ম Udio ঠিক করে যা বদলাতে পারে।
- Missing data: Delivery time and how the order is delivered; Refund or replacement policy; Payment methods accepted (e.g. bKash, Nagad); Subscription duration/billing period of the BDT 1990 price; Commercial-use or licensing rights for generated songs; Whether other Udio tiers (e.g. Pro) are offered; Setup steps and what details are needed from the buyer to activate on their own account; Current Udio download rules (verified)

## /writesonic-bangladesh

- English meta: **applied**
- Draft (BN): নিজের অ্যাকাউন্টে Writesonic Starter: ChatGPT, Gemini ও Google AI Overviews-এ ব্র্যান্ড ট্র্যাক করুন। মূল্য 17040 BDT।
- FAQ 1
  - Q (EN): What does Writesonic Starter do?
  - A (EN): It tracks how your brand appears in ChatGPT, Gemini and Google AI Overviews, and includes AI articles and site audits to help fix visibility gaps. The Starter plan tracks 50 prompts.
  - Q (BN): Writesonic Starter কী কাজ করে?
  - A (BN): এটি ChatGPT, Gemini ও Google AI Overviews-এ আপনার ব্র্যান্ড কীভাবে দেখায় তা ট্র্যাক করে, সাথে ভিজিবিলিটির ঘাটতি পূরণে AI আর্টিকেল ও সাইট অডিট আছে। Starter প্ল্যানে ৫০টি প্রম্পট ট্র্যাক হয়।
- FAQ 2
  - Q (EN): Does Writesonic Starter run on my own account?
  - A (EN): Yes. The listing says it runs on your own account (access type: personal).
  - Q (BN): Writesonic Starter কি আমার নিজের অ্যাকাউন্টে চলে?
  - A (BN): হ্যাঁ। তালিকা অনুযায়ী এটি আপনার নিজের অ্যাকাউন্টে চলে (অ্যাক্সেস টাইপ: personal)।
- FAQ 3
  - Q (EN): What is the price of Writesonic Starter in BDT?
  - A (EN): The listed price is 17040 BDT. Features, limits and prices are set by Writesonic and can change.
  - Q (BN): Writesonic Starter-এর দাম BDT-তে কত?
  - A (BN): তালিকাভুক্ত মূল্য 17040 BDT। ফিচার, সীমা ও দাম Writesonic নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- Missing data: Delivery or activation time after payment; Accepted payment methods in Bangladesh (bKash, Nagad, card, etc.); Subscription duration / billing period covered by the 17040 BDT price; Renewal terms and what happens when the period ends; Refund or replacement policy; What the buyer must provide to get started; Other Writesonic tiers or plans, if offered; Support channel and hours

## /chatgpt-plans-bangladesh

- English meta: **not applied** (validator: price 100 is not a published price of this page; validator: price 29900 is not a published price of this page; validator: BDT figure 29900 is not a current catalog price; current description is specific, unique and within the limit)
  - Draft (EN): ChatGPT plans in Bangladesh: Go BDT 1690, Plus BDT 3490, Business BDT 5190, Pro 100 BDT 17240, Pro BDT 29900. Compare the tiers in one place.
- Draft (BN): বাংলাদেশে ChatGPT Go, Plus, Business ও Pro প্ল্যান দেখুন। Go BDT 1690 থেকে শুরু। এক জায়গায় প্ল্যানগুলো তুলনা করে সঠিকটি বেছে নিন।
- FAQ 1
  - Q (EN): What ChatGPT plans are available and what do they cost?
  - A (EN): The page lists five plans: ChatGPT Go at BDT 1690, ChatGPT Plus at BDT 3490, ChatGPT Business at BDT 5190, ChatGPT Pro 100 at BDT 17240 and ChatGPT Pro at BDT 29900.
  - Q (BN): কোন কোন ChatGPT প্ল্যান পাওয়া যায় এবং দাম কত?
  - A (BN): পেজে পাঁচটি প্ল্যান আছে: ChatGPT Go BDT 1690, ChatGPT Plus BDT 3490, ChatGPT Business BDT 5190, ChatGPT Pro 100 BDT 17240 এবং ChatGPT Pro BDT 29900।
- FAQ 2
  - Q (EN): What is the difference between ChatGPT Go and ChatGPT Plus?
  - A (EN): ChatGPT Go (BDT 1690) lists GPT-5, image generation, deep research and agent mode, and may show ads. ChatGPT Plus (BDT 3490) lists GPT-5.4 thinking, DALL-E, deep research, agent mode, Codex and custom GPTs.
  - Q (BN): ChatGPT Go আর ChatGPT Plus-এর মধ্যে পার্থক্য কী?
  - A (BN): ChatGPT Go (BDT 1690)-তে GPT-5, image generation, deep research ও agent mode আছে, এবং বিজ্ঞাপন দেখাতে পারে। ChatGPT Plus (BDT 3490)-এ GPT-5.4 thinking, DALL-E, deep research, agent mode, Codex ও custom GPTs আছে।
- FAQ 3
  - Q (EN): What is ChatGPT Pro 100?
  - A (EN): ChatGPT Pro 100 (BDT 17240) is the USD 100 tier of ChatGPT Pro, with more usage than Plus. It is billed monthly only and runs on your own account. OpenAI sets features, limits and prices, and they can change.
  - Q (BN): ChatGPT Pro 100 কী?
  - A (BN): ChatGPT Pro 100 (BDT 17240) হলো ChatGPT Pro-এর ১০০ ডলারের ধাপ, যেখানে Plus-এর চেয়ে বেশি ব্যবহারের সুযোগ আছে। এটি শুধু মাসিক বিলিংয়ে এবং আপনার নিজের অ্যাকাউন্টে চলে। ফিচার, লিমিট ও দাম OpenAI ঠিক করে এবং তা বদলাতে পারে।
- Missing data: Delivery time and process per plan, to be confirmed before payment (only a Plus Bangla text mentions a time, which was deliberately not used); Refund and replacement policy; Accepted payment methods per plan (bKash/Nagad appear only inconsistently in Bangla descriptions); Renewal and billing period for Go, Plus, Business and Pro; What 'personal' access means in practice and how the account is set up; Usage limits for each plan; Whether a Pro 500 tier is sold (the Pro 100 text mentions it); Whether the Business plan is one seat only, and team workspace details; Go plan Bangla description is garbled and needs a rewrite

## /product/airtable-ai-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide); validator: price 999 is not a published price of this page)
  - Draft (EN): Buy Airtable AI in Bangladesh: Personal at 999 BDT or Team Seat at 4190 BDT. Pay via bKash, Nagad, Rocket or bank transfer; no intl card needed.
- Draft (BN): বাংলাদেশে Airtable AI কিনুন: Personal 999 BDT, Team Seat 4190 BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 1
  - Q (EN): What payment methods can I use for Airtable?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Airtable কেনার জন্য কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does the Airtable Team Seat include and how much is it?
  - A (EN): Airtable Team Seat costs 4190 BDT per seat on monthly billing. The Team plan has 50,000 records per base and 15,000 AI credits per paid user each month. It runs on your own account, and features, limits and prices are set by Airtable and can change.
  - Q (BN): Airtable Team Seat-এ কী কী আছে এবং দাম কত?
  - A (BN): Airtable Team Seat-এর দাম প্রতি সিট 4190 BDT, মাসিক বিলিং। Team প্ল্যানে প্রতি বেসে 50,000 রেকর্ড এবং প্রতি পেইড ইউজারের জন্য মাসে 15,000 AI ক্রেডিট আছে। এটি আপনার নিজের অ্যাকাউন্টে চলে; ফিচার, লিমিট ও দাম Airtable ঠিক করে এবং তা বদলাতে পারে।
- FAQ 3
  - Q (EN): How long does delivery take for Airtable Team Seat?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Airtable Team Seat ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): প্ল্যানভেদে প্রোভাইডার সেটআপের সময় আলাদা হয়, তাই ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়।
- Missing data: Features, limits and billing period for Airtable (AI) — Personal at 999 BDT (its capabilities field only says 'docs-knowledge'); Refund or replacement terms to quote safely (Personal lists a 30-day replacement guarantee; none for Team Seat); Minimum number of seats or how extra seats are added for Team Seat; How Airtable Team Seat setup works on the buyer's own account, and what the buyer must provide; Which plan suits which buyer (Personal vs Team Seat)

## /product/chatbase-ai-chatbot-bangladesh

- English meta: **not applied** (validator: price 999 is not a published price of this page)
  - Draft (EN): Chatbase AI chatbot in Bangladesh: Hobby 6890 BDT, Personal 999 BDT. Pay by bKash, Nagad, Rocket or bank transfer.
- Draft (BN): বাংলাদেশে Chatbase AI চ্যাটবট: Hobby 6890 BDT, Personal 999 BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What payment methods can I use for Chatbase?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Chatbase কেনার জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 2
  - Q (EN): How long does delivery take for Chatbase?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Chatbase ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপ সময় ভিন্ন হয়।
- FAQ 3
  - Q (EN): What does the Chatbase Hobby plan include?
  - A (EN): Chatbase Hobby (6890 BDT) lets you build an AI chatbot trained on your own content, with 700 message credits a month and 2 workspace members. It runs on your own account. Features, limits and prices are set by Chatbase and can change.
  - Q (BN): Chatbase Hobby প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): Chatbase Hobby (6890 BDT) দিয়ে নিজের কনটেন্টে ট্রেইন করা AI চ্যাটবট তৈরি করা যায়। এতে মাসে ৭০০ মেসেজ ক্রেডিট ও ২ জন ওয়ার্কস্পেস সদস্য আছে। এটি আপনার নিজের অ্যাকাউন্টে চলে। ফিচার, লিমিট ও দাম Chatbase নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- Missing data: Plan limits (message credits, members) for the Personal variant at 999 BDT; Difference between the Hobby (6890 BDT) and Personal (999 BDT) variants and why the prices differ; Consistent delivery detail: Personal says typically 12h, Hobby says confirmed on WhatsApp before payment; Confirmed refund/replacement policy (Personal FAQ mentions a 30-day replacement guarantee, not present for Hobby); Whether Personal is a dedicated account in the same sense as Hobby, and how access is handed over; Personal variant lastVerifiedDate is 2026-08-02, older than Hobby (2026-12-04); re-verify details

## /product/clickup-ai-bangladesh

- English meta: **not applied** (validator: price 899 is not a published price of this page)
  - Draft (EN): ClickUp AI in Bangladesh: Core 2290 BDT per user (monthly billing), Personal 899 BDT. Pay with bKash, Nagad, Rocket or bank transfer.
- Draft (BN): বাংলাদেশে ClickUp AI: Core 2290 BDT (প্রতি ইউজার, মাসিক বিলিং), Personal 899 BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for ClickUp?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): ClickUp কেনার জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): How long does delivery take for ClickUp Core?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): ClickUp Core পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপ সময় ভিন্ন হয়।
- FAQ 3
  - Q (EN): What is ClickUp Core and how is it priced?
  - A (EN): ClickUp Core is ClickUp's first paid plan, for project and task management with AI features, on your own account. It costs 2290 BDT per user on monthly billing. Features, limits and prices are set by ClickUp and can change.
  - Q (BN): ClickUp Core কী এবং এর দাম কত?
  - A (BN): ClickUp Core হলো ClickUp-এর প্রথম পেইড প্ল্যান, যেখানে AI ফিচারসহ প্রজেক্ট ও টাস্ক ম্যানেজমেন্ট পাওয়া যায়, আপনার নিজের অ্যাকাউন্টে। দাম প্রতি ইউজার 2290 BDT, মাসিক বিলিং। ফিচার, সীমা ও দাম ClickUp নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- Missing data: Billing period for the ClickUp (AI) — Personal plan at 899 BDT (monthly or otherwise) and whether it is per user; Specific AI features and limits of the Personal plan (only 'task-planning' is listed); Delivery timing for Personal: data says 'Typically 12h' but Core says timing is confirmed before payment; needs a consistent, approved statement; Terms of the 30-day replacement guarantee (conditions, what is covered) before it can be mentioned; Refund policy; Whether the 10,000+ customers since 2022 claim is verified and approved for use; Difference between Core and Personal in plain terms, to help buyers choose; Whether the officialUSD 12 figure may be shown (not used here to avoid conversion or comparison)

## /product/copy-ai-pro-bangladesh

- English meta: **not applied** (validator: price 799 is not a published price of this page; validator: BDT figure 799 is not a current catalog price)
  - Draft (EN): Buy Copy.ai Pro in Bangladesh: Personal at BDT 799 or Chat (5 seats) at BDT 4990. Pay by bKash, Nagad, Rocket or bank transfer.
- Draft (BN): Copy.ai Pro বাংলাদেশে কিনুন: Personal BDT 799, Chat (৫ সিট) BDT 4990। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What payment methods can I use for Copy.ai Pro?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): Copy.ai Pro কেনার জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ড লাগে না।
- FAQ 2
  - Q (EN): How long does delivery take for Copy.ai Pro?
  - A (EN): Delivery timing is confirmed on WhatsApp before you pay, because provider setup time varies by plan.
  - Q (BN): Copy.ai Pro পেতে কত সময় লাগে?
  - A (BN): প্ল্যানভেদে প্রোভাইডার সেটআপের সময় আলাদা হয়, তাই পেমেন্টের আগে WhatsApp-এ ডেলিভারির সময় নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): What does the Copy.ai Chat plan include?
  - A (EN): Copy.ai Chat is BDT 4990. It is AI chat for writing and marketing work, covers 5 seats and gives access to OpenAI, Anthropic and Gemini models. It runs on your own account. Features, limits and prices are set by Copy.ai and can change.
  - Q (BN): Copy.ai Chat প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): Copy.ai Chat-এর দাম BDT 4990। এটি লেখা ও মার্কেটিং কাজের জন্য AI চ্যাট, ৫টি সিট এবং OpenAI, Anthropic ও Gemini মডেল ব্যবহারের সুযোগ আছে। এটি আপনার নিজের অ্যাকাউন্টে চলে। ফিচার, সীমা ও দাম Copy.ai নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- Missing data: Features and usage limits of the Copy.ai Pro Personal plan (only 'ads-copy' is listed); Subscription duration/billing period for both plans; Refund/replacement policy terms (Personal FAQ mentions a 30-day replacement guarantee but no terms or Chat coverage); Delivery time: Personal FAQ says typically 12h, Chat says confirmed on WhatsApp before payment; needs a consistent rule; Official USD price for Personal and how Chat's 5 seats are assigned/managed; Whether Chat and Personal are sold as new or renewed subscriptions

## /product/dalle-credits-setup-bangladesh

- English meta: **not applied** (validator: price 799 is not a published price of this page)
  - Draft (EN): DALL·E credits setup service in Bangladesh for 799 BDT. Pay with bKash, Nagad, Rocket or bank transfer, with WhatsApp support.
- Draft (BN): বাংলাদেশে DALL·E ক্রেডিট সেটআপ সার্ভিস মাত্র 799 BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, WhatsApp সাপোর্টসহ।
- FAQ 1
  - Q (EN): What is the DALL·E Credits setup service and how much does it cost?
  - A (EN): It is a setup service for DALL·E credits, aimed at creatives who need credit setup and guidance for image generation. The price is 799 BDT.
  - Q (BN): DALL·E Credits সেটআপ সার্ভিস কী এবং এর দাম কত?
  - A (BN): এটি DALL·E ক্রেডিট সেটআপের একটি সার্ভিস, যা ইমেজ জেনারেশনের জন্য ক্রেডিট সেটআপ ও গাইডেন্স দরকার এমন ক্রিয়েটিভদের জন্য। দাম 799 BDT।
- FAQ 2
  - Q (EN): Which payment methods can I use?
  - A (EN): You can pay with bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How does delivery and support work for this service?
  - A (EN): Support and delivery are handled via WhatsApp. The exact delivery timing is confirmed before you pay.
  - Q (BN): এই সার্ভিসের ডেলিভারি ও সাপোর্ট কীভাবে কাজ করে?
  - A (BN): সাপোর্ট ও ডেলিভারি WhatsApp-এর মাধ্যমে হয়। ডেলিভারির নির্দিষ্ট সময় পেমেন্টের আগে নিশ্চিত করা হয়।
- Missing data: How many DALL·E credits (if any) are included in the 799 BDT price; What the setup steps involve and what the buyer needs to provide; Whether credits are added to the buyer's own account; Credit validity or expiry period; Confirmed delivery time (data says typically 24h via WhatsApp after payment confirmation); Refund and replacement terms to be confirmed before payment; Support hours on WhatsApp

## /product/deepl-pro-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: price 999 is not a published price of this page; validator: blocked phrase "no international card" in: Buy DeepL Pro in Bangladesh: Personal 999 BDT, Individual 2090 BDT. Pay by bKash)
  - Draft (EN): Buy DeepL Pro in Bangladesh: Personal 999 BDT, Individual 2090 BDT. Pay by bKash, Nagad, Rocket or bank transfer; no international card.
- Draft (BN): বাংলাদেশে DeepL Pro কিনুন: Personal 999 BDT, Individual 2090 BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, ইন্টারন্যাশনাল কার্ড লাগে না।
- FAQ 1
  - Q (EN): What payment methods can I use for DeepL Pro?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): DeepL Pro কেনার জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। ইন্টারন্যাশনাল কার্ড লাগে না।
- FAQ 2
  - Q (EN): What does the DeepL Individual plan include?
  - A (EN): DeepL Individual costs 2090 BDT and is for single users. It lists 300,000 characters and 3 file translations a month, 1 glossary, and DeepL does not train on your texts. Features, limits and prices are set by DeepL and can change.
  - Q (BN): DeepL Individual প্ল্যানে কী কী আছে?
  - A (BN): DeepL Individual-এর দাম 2090 BDT, একক ব্যবহারকারীর জন্য। এতে মাসে ৩,০০,০০০ ক্যারেক্টার ও ৩টি ফাইল অনুবাদ, ১টি গ্লসারি আছে, এবং DeepL আপনার লেখা দিয়ে ট্রেনিং করে না। ফিচার, লিমিট ও দাম DeepL ঠিক করে এবং বদলাতে পারে।
- FAQ 3
  - Q (EN): How long does delivery take for DeepL Individual?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): DeepL Individual পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপ সময় আলাদা হয়।
- Missing data: What the Personal plan (999 BDT) includes: character limit, file translations, glossary, training policy; Billing period for each price (monthly, yearly, or other) and how long access lasts; Clear differences between the Personal and Individual variants, and who should pick which; Refund or replacement terms to be confirmed before payment; Consistent delivery timing: the Personal variant lists a typical ETA while Individual says it is confirmed before payment; Whether the Personal variant has an official USD price or the same provider limits as Individual

## /product/elicit-pro-bangladesh

- English meta: **not applied** (validator: price 799 is not a published price of this page)
  - Draft (EN): Elicit Pro Personal in Bangladesh for research summaries and literature review. 799 BDT, pay with bKash or Nagad, WhatsApp support.
- Draft (BN): বাংলাদেশে Elicit Pro Personal: গবেষণার সারাংশ ও লিটারেচার রিভিউয়ের জন্য। মূল্য 799 BDT, bKash/Nagad পেমেন্ট, WhatsApp সাপোর্ট।
- FAQ 1
  - Q (EN): Who is Elicit Pro — Personal for, and what does it cost?
  - A (EN): It is best for researchers and academics who need AI-assisted literature review, covering research workflows and literature summaries. The price is 799 BDT. It is a personal account exclusively for you.
  - Q (BN): Elicit Pro — Personal কাদের জন্য, আর দাম কত?
  - A (BN): এটি গবেষক ও একাডেমিকদের জন্য সবচেয়ে উপযুক্ত, যাদের AI-সহায়তায় লিটারেচার রিভিউ দরকার। এতে রিসার্চ ওয়ার্কফ্লো ও লিটারেচার সারাংশ করা যায়। দাম 799 BDT। এটি শুধু আপনার জন্য একটি পার্সোনাল অ্যাকাউন্ট।
- FAQ 2
  - Q (EN): Which payment methods can I use, and do I need an international card?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যাবে? ইন্টারন্যাশনাল কার্ড লাগবে কি?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How do delivery and replacement work for Elicit Pro — Personal?
  - A (EN): Delivery is handled via WhatsApp after payment confirmation. The exact delivery time and replacement terms are confirmed with you before payment.
  - Q (BN): Elicit Pro — Personal-এর ডেলিভারি ও রিপ্লেসমেন্ট কীভাবে কাজ করে?
  - A (BN): পেমেন্ট কনফার্মেশনের পর WhatsApp-এর মাধ্যমে ডেলিভারি দেওয়া হয়। ডেলিভারির নির্দিষ্ট সময় ও রিপ্লেসমেন্টের শর্ত পেমেন্টের আগে আপনাকে নিশ্চিত করা হবে।
- Missing data: Elicit Pro Personal plan features, usage limits and included capabilities beyond research-summarization; Subscription duration and billing period for the 799 BDT price; Renewal or expiry terms; Exact delivery timing and replacement guarantee terms to confirm on the page; How access is provided after purchase; Refund policy; Whether student or academic discounts exist

## /product/google-ai-studio-pro-setup-bangladesh

- English meta: **not applied** (validator: price 999 is not a published price of this page)
  - Draft (EN): Get help setting up Google AI Studio workflows in Bangladesh for 999 BDT. Clear steps and WhatsApp support. Pay by bKash, Nagad, Rocket or bank transfer.
- Draft (BN): বাংলাদেশে Google AI Studio ওয়ার্কফ্লো সেটআপে সাহায্য নিন 999 BDT-তে। স্পষ্ট ধাপ ও WhatsApp সাপোর্ট। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What is the Google AI Studio Pro Setup Service?
  - A (EN): It is a service where you get help setting up Google AI Studio workflows in Bangladesh, with clear steps and WhatsApp support. It is priced at 999 BDT and is best for developers and AI builders who need Google AI Studio configuration.
  - Q (BN): Google AI Studio Pro সেটআপ সার্ভিস কী?
  - A (BN): এটি একটি সার্ভিস, যেখানে বাংলাদেশে Google AI Studio ওয়ার্কফ্লো সেটআপে সাহায্য পাবেন, স্পষ্ট ধাপ ও WhatsApp সাপোর্টসহ। মূল্য 999 BDT। যেসব ডেভেলপার ও AI বিল্ডারের Google AI Studio কনফিগারেশন দরকার, তাঁদের জন্য এটি উপযোগী।
- FAQ 2
  - Q (EN): How can I pay for this service from Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): বাংলাদেশ থেকে এই সার্ভিসের জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How and when is the setup delivered?
  - A (EN): Delivery is handled via WhatsApp after payment confirmation. The delivery timing is confirmed with you before payment.
  - Q (BN): সেটআপ কীভাবে এবং কখন ডেলিভারি হয়?
  - A (BN): পেমেন্ট নিশ্চিত হওয়ার পর WhatsApp-এর মাধ্যমে ডেলিভারি করা হয়। ডেলিভারির সময় পেমেন্টের আগে আপনাকে নিশ্চিত করে জানানো হবে।
- Missing data: Exactly what the setup includes and excludes (workflows covered, number of sessions or revisions); Whether any Google AI Studio Pro plan or subscription is included in the 999 BDT price or must be bought separately; What the buyer must prepare or provide before setup starts; Refund or replacement terms specific to this service (the 30-day replacement line in the data refers to working access); Confirmed delivery window to quote before payment; Whether the service covers a single workflow or multiple projects

## /product/google-workspace-ai-admin-setup-bangladesh

- English meta: **not applied** (validator: price 1999 is not a published price of this page; validator: BDT figure 1999 is not a current catalog price)
  - Draft (EN): Google Workspace Business Starter from BDT 1790 per user a month, or a Setup Service at BDT 1999. Pay by bKash, Nagad, Rocket or bank transfer.
- Draft (BN): Google Workspace Business Starter প্রতি ইউজার মাসে ১৭৯০ BDT, অথবা সেটআপ সার্ভিস ১৯৯৯ BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): কোন কোন পেমেন্ট মেথডে পেমেন্ট করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো ইন্টারন্যাশনাল কার্ড লাগে না।
- FAQ 2
  - Q (EN): What does Google Workspace Business Starter include, and what does it cost?
  - A (EN): It gives you business email on your own domain with Drive, Meet and Gemini in Gmail, plus 30 GB of pooled storage per person and video meetings for 100 participants. The price is BDT 1790 per user a month without a yearly commitment. It runs on your own account, and features, limits and prices are set by Google and can change.
  - Q (BN): Google Workspace Business Starter-এ কী কী আছে এবং দাম কত?
  - A (BN): এতে নিজের ডোমেইনে বিজনেস ইমেইল, সাথে Drive, Meet ও Gmail-এ Gemini পাবেন। প্রতি জনের জন্য ৩০ GB পুলড স্টোরেজ এবং ১০০ জনের ভিডিও মিটিং আছে। দাম প্রতি ইউজার প্রতি মাস ১৭৯০ BDT, বার্ষিক কমিটমেন্ট ছাড়া। এটি আপনার নিজের অ্যাকাউন্টে চলে, আর ফিচার, লিমিট ও দাম Google ঠিক করে এবং পরিবর্তন হতে পারে।
- FAQ 3
  - Q (EN): How long does delivery take?
  - A (EN): For Business Starter, delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan. Please confirm the timing for the Setup Service on WhatsApp before you pay as well.
  - Q (BN): ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): Business Starter-এর ক্ষেত্রে ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপ সময় আলাদা হয়। Setup Service-এর সময়ও পেমেন্টের আগে WhatsApp-এ নিশ্চিত করে নিন।
- Missing data: What exactly the Setup Service (BDT 1999) includes: only 'sop-documentation' is listed, with no scope, steps or deliverables; Whether BDT 1999 is a one-time fee and whether it covers Workspace licence costs; Setup Service delivery time conflicts with the Business Starter answer ('Typically 24h' vs confirmed on WhatsApp); the correct statement is unknown; Warranty/replacement terms for Business Starter and whether the '30-day replacement guarantee' and '10,000+ customers since 2022' claims apply to a service like this; Whether a customer needs to own a domain, or if domain registration is included; Minimum number of users or how billing for multiple users works; Refund policy; Which Gemini/AI features and admin controls are included; Whether the BDT 1790 price is exchange-rate dependent (officialUSD 8.4 is given, but no conversion basis); lastVerifiedDate differs between variants (2026-12-04 vs 2026-08-02); Setup Service data may be stale

## /product/hootsuite-ai-assist-bangladesh

- English meta: **not applied** (validator: price 1099 is not a published price of this page; validator: BDT figure 1099 is not a current catalog price)
  - Draft (EN): Buy Hootsuite (AI Assist) Personal in Bangladesh for BDT 1099. Pay with bKash, Nagad, Rocket or bank transfer, with WhatsApp support.
- Draft (BN): বাংলাদেশে Hootsuite (AI Assist) Personal কিনুন BDT 1099 মূল্যে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, WhatsApp সাপোর্ট।
- FAQ 1
  - Q (EN): What is Hootsuite (AI Assist) — Personal and what does it cost?
  - A (EN): It is the Personal tier of Hootsuite for social scheduling and AI assistance, priced at BDT 1099. It is listed as best for social media managers needing AI-assisted scheduling and analytics.
  - Q (BN): Hootsuite (AI Assist) — Personal কী এবং এর দাম কত?
  - A (BN): এটি Hootsuite-এর Personal টিয়ার, যা সোশ্যাল শিডিউলিং ও AI সহায়তার জন্য। দাম BDT 1099। যেসব সোশ্যাল মিডিয়া ম্যানেজারের AI-সহায়তায় শিডিউলিং ও অ্যানালিটিক্স দরকার, তাদের জন্য এটি উপযোগী বলে তালিকাভুক্ত।
- FAQ 2
  - Q (EN): Which payment methods can I use, and do I need an international card?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): কোন কোন পেমেন্ট মেথডে টাকা দেওয়া যাবে? আন্তর্জাতিক কার্ড লাগবে কি?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How is Hootsuite (AI Assist) — Personal delivered, and how long does it take?
  - A (EN): Delivery is listed as typically 12h via WhatsApp after payment confirmation. The exact delivery time is confirmed before payment.
  - Q (BN): Hootsuite (AI Assist) — Personal কীভাবে ও কত সময়ে ডেলিভারি হয়?
  - A (BN): পেমেন্ট নিশ্চিত হওয়ার পর WhatsApp-এর মাধ্যমে সাধারণত ১২ ঘণ্টার কথা তালিকাভুক্ত আছে। সঠিক ডেলিভারি সময় পেমেন্টের আগে নিশ্চিত করা হয়।
- Missing data: What the AI Assist features include and any usage limits; Subscription duration or billing period for the BDT 1099 price; Number of social accounts or profiles supported; Full terms of the 30-day replacement guarantee and refund policy; How access is handed over after payment; Whether Hootsuite plan features differ from other tiers

## /product/hubspot-starter-bangladesh

- English meta: **not applied** (validator: price 1999 is not a published price of this page)
  - Draft (EN): HubSpot Starter Seat at 3490 BDT per seat, or HubSpot Starter setup service at 1999 BDT. Pay by bKash, Nagad, Rocket or bank transfer.
- Draft (BN): HubSpot Starter Seat প্রতি সিট ৩৪৯০ BDT, আর Starter সেটআপ সার্ভিস ১৯৯৯ BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for HubSpot Starter?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): HubSpot Starter কেনার জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does the HubSpot Starter Seat include, and what does it cost?
  - A (EN): The HubSpot Starter Seat costs 3490 BDT per seat. It is a CRM with marketing, sales and service tools. It removes HubSpot branding, raises the Free plan's limits and includes 500 HubSpot Credits. It runs on your own account, and features, limits and prices are set by HubSpot and can change.
  - Q (BN): HubSpot Starter Seat-এ কী কী আছে এবং দাম কত?
  - A (BN): HubSpot Starter Seat-এর দাম প্রতি সিট ৩৪৯০ BDT। এটি মার্কেটিং, সেলস ও সার্ভিস টুলসহ CRM। এতে HubSpot ব্র্যান্ডিং থাকে না, Free প্ল্যানের সীমা বাড়ে এবং ৫০০ HubSpot Credit থাকে। এটি আপনার নিজের অ্যাকাউন্টে চলে। ফিচার, সীমা ও দাম HubSpot ঠিক করে এবং তা বদলাতে পারে।
- FAQ 3
  - Q (EN): How long does delivery take for HubSpot Starter Seat?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): HubSpot Starter Seat পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যানভেদে প্রোভাইডারের সেটআপ সময় আলাদা হয়।
- Missing data: What the Setup Service (1999 BDT) specifically includes and its scope of work; Delivery timing for the Setup Service is stated as 'typically 24h' in the data but conflicts with the Seat's 'confirmed before payment' approach, so it was not used; Whether the 30-day replacement guarantee and '10,000+ customers since 2022' claims apply to the Seat and are approved for use; Whether the 1999 BDT Setup Service fee is separate from or additional to the Seat price; Whether the Seat price of 3490 BDT is monthly or annual billing; Refund policy for either variant; Whether setup service requires the buyer to already hold a HubSpot account; Setup Service last verified 2026-08-02, older than the Seat (2026-12-04); price and details need re-verification

## /product/intercom-ai-fin-setup-bangladesh

- English meta: **not applied** (validator: price 2999 is not a published price of this page; validator: BDT figure 2999 is not a current catalog price)
  - Draft (EN): Intercom AI (Fin) setup service in Bangladesh for support automation, BDT 2999. Pay by bKash, Nagad, Rocket or bank transfer; WhatsApp support.
- Draft (BN): বাংলাদেশে Intercom AI (Fin) সেটআপ সার্ভিস, মূল্য BDT 2999। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট; WhatsApp সাপোর্ট।
- FAQ 1
  - Q (EN): Who is the Intercom (AI Fin) Setup Service for?
  - A (EN): It is a setup service priced at BDT 2999, best for businesses that need AI-powered customer support automation in Intercom.
  - Q (BN): Intercom (AI Fin) Setup Service কাদের জন্য?
  - A (BN): এটি BDT 2999 মূল্যের একটি সেটআপ সার্ভিস, যা Intercom-এ AI-চালিত কাস্টমার সাপোর্ট অটোমেশন প্রয়োজন এমন ব্যবসার জন্য উপযুক্ত।
- FAQ 2
  - Q (EN): Which payment methods can I use, and do I need an international card?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে, আন্তর্জাতিক কার্ড লাগবে কি?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How long does delivery take?
  - A (EN): The page data says typically 24h via WhatsApp after payment confirmation. The exact delivery timing is confirmed before payment.
  - Q (BN): ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): পেজের তথ্য অনুযায়ী সাধারণত পেমেন্ট নিশ্চিত হওয়ার পর WhatsApp-এর মাধ্যমে ২৪ ঘণ্টা লাগে। সঠিক ডেলিভারি সময় পেমেন্টের আগে নিশ্চিত করা হয়।
- Missing data: What exactly the setup includes (scope, number of workflows or channels configured); Whether the buyer needs an existing Intercom account or Intercom/Fin plan, and who pays for Intercom's own subscription; Information the buyer must provide to start setup; How the existing 30-day replacement guarantee applies to a one-time setup service (it is written for access products); Refund policy for the service; Whether training or post-setup support is included, and for how long; WhatsApp support number/hours

## /product/looker-studio-dashboard-setup-bangladesh

- English meta: **not applied** (validator: price 2499 is not a published price of this page; validator: BDT figure 2499 is not a current catalog price)
  - Draft (EN): Get a custom Looker Studio reporting dashboard set up in Bangladesh for BDT 2499. Pay by bKash, Nagad, Rocket or bank transfer, with WhatsApp support.
- Draft (BN): বাংলাদেশে Looker Studio রিপোর্টিং ড্যাশবোর্ড সেটআপ ২৪৯৯ BDT-তে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, WhatsApp সাপোর্টসহ।
- FAQ 1
  - Q (EN): What payment methods can I use for the Looker Studio dashboard setup service?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed. The service price listed is BDT 2499.
  - Q (BN): Looker Studio ড্যাশবোর্ড সেটআপ সার্ভিসের জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। আন্তর্জাতিক কার্ডের প্রয়োজন নেই। সার্ভিসের তালিকাভুক্ত মূল্য ২৪৯৯ BDT।
- FAQ 2
  - Q (EN): How long does delivery take for this setup service?
  - A (EN): The page data says delivery is typically 24h via WhatsApp after payment confirmation. Please confirm the delivery detail before you pay.
  - Q (BN): এই সেটআপ সার্ভিসের ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): পেজের তথ্য অনুযায়ী সাধারণত পেমেন্ট নিশ্চিত হওয়ার পর WhatsApp-এর মাধ্যমে ২৪ ঘণ্টার মধ্যে ডেলিভারি হয়। পেমেন্টের আগে ডেলিভারির বিষয়টি নিশ্চিত করে নিন।
- FAQ 3
  - Q (EN): Who is this Looker Studio setup service best for?
  - A (EN): It is best for businesses needing custom reporting dashboards for data visualization. The service sets up reporting dashboards in Bangladesh using Looker Studio, with WhatsApp support.
  - Q (BN): এই Looker Studio সেটআপ সার্ভিস কাদের জন্য সবচেয়ে উপযোগী?
  - A (BN): ডেটা ভিজ্যুয়ালাইজেশনের জন্য কাস্টম রিপোর্টিং ড্যাশবোর্ড প্রয়োজন এমন ব্যবসার জন্য এটি উপযোগী। এই সার্ভিসে বাংলাদেশে Looker Studio দিয়ে রিপোর্টিং ড্যাশবোর্ড সেটআপ করা হয়, সঙ্গে WhatsApp সাপোর্ট আছে।
- Missing data: What exactly is included in the BDT 2499 setup (number of dashboards, pages, charts, revisions); Which data sources can be connected (Google Sheets, Google Analytics, Ads, etc.); What the client must provide (data access, requirements) and how access is handled; Whether the page's 'working access with a 30-day replacement guarantee' FAQ applies to a service; refund/revision policy for a setup service; Whether 'Delivery ETA' means 24h for a completed dashboard or just a first response; Whether Looker Studio licence or any ongoing cost is included; Post-setup support, training or handover details

## /product/mailchimp-ai-copy-bangladesh

- English meta: **not applied** (validator: price 999 is not a published price of this page)
  - Draft (EN): Buy Mailchimp in Bangladesh: Essentials (0-500 contacts) at 2490 BDT, AI Copy Personal at 999 BDT. Pay via bKash, Nagad or Rocket. WhatsApp support.
- Draft (BN): বাংলাদেশে Mailchimp কিনুন: Essentials 2490 BDT, AI Copy Personal 999 BDT। bKash, Nagad বা Rocket-এ পেমেন্ট, WhatsApp সাপোর্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for Mailchimp?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed. This applies to both Mailchimp Essentials (2490 BDT) and Mailchimp (AI Copy) Personal (999 BDT).
  - Q (BN): Mailchimp কেনার জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক কার্ড লাগে না। এটি Mailchimp Essentials (2490 BDT) ও Mailchimp (AI Copy) Personal (999 BDT) উভয়ের জন্য প্রযোজ্য।
- FAQ 2
  - Q (EN): How long does delivery take for Mailchimp?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan. Please confirm the timing for your chosen plan with the shop before you pay.
  - Q (BN): Mailchimp ডেলিভারি পেতে কতক্ষণ লাগে?
  - A (BN): প্ল্যানভেদে প্রোভাইডার সেটআপের সময় আলাদা হয়, তাই ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়। পেমেন্টের আগে আপনার বেছে নেওয়া প্ল্যানের সময়সীমা জেনে নিন।
- FAQ 3
  - Q (EN): What does Mailchimp Essentials include, and who is it for?
  - A (EN): Mailchimp Essentials is an email marketing plan with testing and scheduling features, at the 0 to 500 contacts level, priced at 2490 BDT. It suits newsletters for a small customer list. Mailchimp charges more for larger lists and for going over the limit, and features, limits and prices are set by Mailchimp and can change. It runs on your own account.
  - Q (BN): Mailchimp Essentials-এ কী কী আছে এবং এটি কাদের জন্য?
  - A (BN): Mailchimp Essentials টেস্টিং ও শিডিউলিং ফিচারসহ ইমেইল মার্কেটিং প্ল্যান, ০ থেকে ৫০০ কন্টাক্ট স্তরের, দাম 2490 BDT। ছোট কাস্টমার লিস্টের নিউজলেটারের জন্য উপযোগী। বড় লিস্ট বা সীমা পার হলে Mailchimp বেশি চার্জ করে; ফিচার, সীমা ও দাম Mailchimp ঠিক করে এবং পরিবর্তন হতে পারে। এটি আপনার নিজের অ্যাকাউন্টে চলে।
- Missing data: Which specific AI copy features the Mailchimp (AI Copy) Personal plan includes, and its contact or sending limits; Billing period for each price (monthly, yearly or one-time) and how long access lasts; Refund policy and the exact terms of the 30-day replacement guarantee; How account setup works for each plan (what the buyer needs to provide); Whether the 999 BDT Personal plan is a different Mailchimp tier from Essentials and how they differ; Renewal and cancellation process

## /product/make-pro-bangladesh

- English meta: **applied**
- Draft (BN): Make Core ২০৯০ BDT-তে: নিজের অ্যাকাউন্টে ভিজ্যুয়াল ওয়ার্কফ্লো অটোমেশন, মাসে ১০,০০০ ক্রেডিট ও Make API। bKash, Nagad, Rocket-এ পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for Make Core?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): Make Core-এর জন্য কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): How long does delivery take for Make Core?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Make Core ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যানভেদে প্রোভাইডারের সেটআপ সময় ভিন্ন হয়।
- FAQ 3
  - Q (EN): What does the Make Core plan include?
  - A (EN): Make Core is visual workflow automation between apps. It includes 10,000 credits a month, scheduling down to the minute and access to the Make API. It runs on your own account, and features, limits and prices are set by Make and can change.
  - Q (BN): Make Core প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): Make Core হলো অ্যাপের মধ্যে ভিজ্যুয়াল ওয়ার্কফ্লো অটোমেশন। এতে মাসে ১০,০০০ ক্রেডিট, মিনিট পর্যন্ত শিডিউলিং ও Make API ব্যবহারের সুযোগ আছে। এটি আপনার নিজের অ্যাকাউন্টে চলে; ফিচার, লিমিট ও দাম Make নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- Missing data: Refund or cancellation policy; Billing period/duration of the 2090 BDT price (monthly or otherwise); Whether 2090 BDT is the full price or if Make's own fees are extra; Setup process and what the buyer needs to provide; Support or after-sales help details; Other Make plans or tiers (page URL says Pro, only Core is listed); Meaning of officialUSD 10.59 and whether it may be shown to buyers

## /product/n8n-cloud-bangladesh

- English meta: **not applied** (validator: price 999 is not a published price of this page; validator: BDT figure 999 is not a current catalog price)
  - Draft (EN): Buy n8n Cloud Personal in Bangladesh for BDT 999. Pay via bKash, Nagad, Rocket or bank transfer, with WhatsApp support for no-code automation.
- Draft (BN): বাংলাদেশে n8n Cloud Personal কিনুন BDT 999-এ। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, সাথে WhatsApp সাপোর্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for n8n Cloud Personal?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed. The price is BDT 999.
  - Q (BN): n8n Cloud Personal কেনার জন্য কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক কার্ড লাগবে না। দাম BDT 999।
- FAQ 2
  - Q (EN): How long does delivery take for n8n Cloud Personal?
  - A (EN): Delivery is typically 12h via WhatsApp after payment confirmation. Please confirm the exact delivery details before you pay.
  - Q (BN): n8n Cloud Personal ডেলিভারি পেতে কতক্ষণ লাগে?
  - A (BN): পেমেন্ট কনফার্মেশনের পর সাধারণত WhatsApp-এর মাধ্যমে ১২ ঘণ্টার মধ্যে ডেলিভারি দেওয়া হয়। সঠিক ডেলিভারির তথ্য পেমেন্টের আগে নিশ্চিত করে নিন।
- FAQ 3
  - Q (EN): Is n8n Cloud Personal a personal account, and who is it for?
  - A (EN): Yes, it is a personal account exclusively yours. It is best for developers and automators who need advanced no-code workflow automation.
  - Q (BN): n8n Cloud Personal কি ব্যক্তিগত অ্যাকাউন্ট, আর এটি কাদের জন্য?
  - A (BN): হ্যাঁ, এটি শুধুমাত্র আপনার ব্যক্তিগত অ্যাকাউন্ট। যারা অ্যাডভান্সড no-code workflow automation চান, সেই ডেভেলপার ও অটোমেশন ব্যবহারকারীদের জন্য এটি উপযুক্ত।
- Missing data: n8n Cloud plan limits (workflow executions, active workflows, included features); Subscription duration and renewal/billing terms; Refund policy details; Terms and conditions of the 30-day replacement guarantee; How access is set up and delivered after payment; Account ownership and email details for the buyer; Support hours for WhatsApp support; Whether 12h delivery applies at all times or only during business hours

## /product/notion-ai-bangladesh

- English meta: **not applied** (validator: price 799 is not a published price of this page; validator: BDT figure 799 is not a current catalog price)
  - Draft (EN): Notion AI setup service in Bangladesh for BDT 799. Clear steps and WhatsApp support for Notion AI activation and workspace setup.
- Draft (BN): বাংলাদেশে Notion AI সেটআপ সার্ভিস ৭৯৯ BDT-তে। Notion AI অ্যাক্টিভেশন ও ওয়ার্কস্পেস সেটআপে ধাপে ধাপে গাইড ও WhatsApp সাপোর্ট।
- FAQ 1
  - Q (EN): What does the Notion AI Setup Service include?
  - A (EN): It is a service priced at BDT 799 that gives Notion AI setup help with clear steps and WhatsApp support. It is meant for individuals and teams needing Notion AI activation and workspace setup.
  - Q (BN): Notion AI Setup Service-এ কী কী পাওয়া যায়?
  - A (BN): এটি ৭৯৯ BDT মূল্যের একটি সার্ভিস, যেখানে ধাপে ধাপে গাইড ও WhatsApp সাপোর্টসহ Notion AI সেটআপে সাহায্য করা হয়। এটি এমন ব্যক্তি ও টিমের জন্য, যাদের Notion AI অ্যাক্টিভেশন ও ওয়ার্কস্পেস সেটআপ দরকার।
- FAQ 2
  - Q (EN): Which payment methods can I use?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): কোন কোন পেমেন্ট মেথড ব্যবহার করা যাবে?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফার দিয়ে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How long does delivery take, and how will I be contacted?
  - A (EN): The shop's data says delivery is typically 24h via WhatsApp after payment confirmation. Please confirm the delivery detail before you pay.
  - Q (BN): ডেলিভারি পেতে কত সময় লাগে এবং যোগাযোগ কীভাবে হবে?
  - A (BN): শপের তথ্য অনুযায়ী পেমেন্ট নিশ্চিত হওয়ার পর সাধারণত ২৪ ঘণ্টার মধ্যে WhatsApp-এর মাধ্যমে ডেলিভারি হয়। পেমেন্টের আগে ডেলিভারির বিষয়টি নিশ্চিত করে নিন।
- Missing data: Exact steps and deliverables included in the setup service; Whether the buyer needs their own Notion workspace or plan, and whether Notion AI's own subscription cost is included in BDT 799; Duration of Notion AI access, if any, after setup; Refund and replacement terms for this service (the 30-day replacement guarantee in the data is not described for the service itself and was not used); Support hours on WhatsApp; Whether pricing differs for teams versus individuals

## /product/notion-team-workspace-setup-bangladesh

- English meta: **not applied** (validator: price 1999 is not a published price of this page; validator: BDT figure 1999 is not a current catalog price)
  - Draft (EN): Notion team workspace setup in Bangladesh for SOPs and documentation. BDT 1999 service with WhatsApp support. Pay via bKash, Nagad or Rocket.
- Draft (BN): বাংলাদেশে টিমের জন্য Notion ওয়ার্কস্পেস সেটআপ: SOP ও ডকুমেন্টেশন গুছিয়ে নিন। মূল্য BDT 1999, WhatsApp সাপোর্ট, bKash/Nagad-এ পেমেন্ট।
- FAQ 1
  - Q (EN): What is the Notion Team Workspace Setup Service and who is it for?
  - A (EN): It is a setup service (BDT 1999) for an organized Notion workspace with SOPs and documentation. It is listed as best for teams that need this kind of structure.
  - Q (BN): Notion Team Workspace Setup Service কী এবং এটি কাদের জন্য?
  - A (BN): এটি একটি সেটআপ সার্ভিস (BDT 1999), যেখানে SOP ও ডকুমেন্টেশনসহ গুছানো Notion ওয়ার্কস্পেস তৈরি করা হয়। যেসব টিমের এমন কাঠামো দরকার, তাদের জন্য এটি তালিকাভুক্ত।
- FAQ 2
  - Q (EN): Which payment methods can I use, and do I need an international card?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে? আন্তর্জাতিক কার্ড লাগবে কি?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How is the service delivered and how do I get support?
  - A (EN): Delivery is handled via WhatsApp after payment confirmation, and WhatsApp support is listed. The exact delivery time is confirmed before you pay.
  - Q (BN): সার্ভিসটি কীভাবে ডেলিভারি হয় এবং সাপোর্ট কীভাবে পাব?
  - A (BN): পেমেন্ট কনফার্মেশনের পর WhatsApp-এর মাধ্যমে ডেলিভারি হয় এবং WhatsApp সাপোর্ট তালিকাভুক্ত আছে। ডেলিভারির নির্দিষ্ট সময় পেমেন্টের আগে নিশ্চিত করা হয়।
- Missing data: Exact scope of the setup (number of pages, databases, templates, team members covered); Whether a Notion subscription/plan cost is included or the buyer must pay Notion separately; Number of revisions or post-setup support period; Whether the 30-day replacement guarantee in the FAQ data applies to a service (it mentions 'working access', which looks written for subscriptions); Refund policy for this service; Confirmed delivery time for this service (data says 'typically 24h' in a generic FAQ); What information the buyer must provide to start the setup; Sample outputs or SOP examples

## /product/pictory-ai-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: price 999 is not a published price of this page; validator: blocked phrase "no international card" in: Buy Pictory AI in Bangladesh: Starter at 4990 BDT, Personal at 999 BDT. Pay via )
  - Draft (EN): Buy Pictory AI in Bangladesh: Starter at 4990 BDT, Personal at 999 BDT. Pay via bKash, Nagad, Rocket or bank transfer; no international card.
- Draft (BN): বাংলাদেশে Pictory AI কিনুন: Starter 4990 BDT, Personal 999 BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): What payment methods can I use for Pictory AI?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Pictory AI কেনার জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 2
  - Q (EN): How long does delivery take for Pictory Starter?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Pictory Starter ডেলিভারি পেতে কতক্ষণ লাগে?
  - A (BN): পেমেন্টের আগে WhatsApp-এ ডেলিভারির সময় নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপ সময় আলাদা হয়।
- FAQ 3
  - Q (EN): What does the Pictory Starter plan (4990 BDT) include?
  - A (EN): On monthly billing, Starter has 2,000 credits a month, for 1 user and 1 brand kit, and turns scripts and articles into videos with AI. It runs on your own account. Features, limits and prices are set by Pictory and can change.
  - Q (BN): Pictory Starter প্ল্যানে (4990 BDT) কী কী আছে?
  - A (BN): মাসিক বিলিংয়ে Starter প্ল্যানে মাসে ২,০০০ ক্রেডিট, ১ জন ইউজার ও ১টি ব্র্যান্ড কিট থাকে এবং AI দিয়ে স্ক্রিপ্ট ও আর্টিকেল থেকে ভিডিও বানানো যায়। এটি আপনার নিজের অ্যাকাউন্টে চলে। ফিচার, লিমিট ও দাম Pictory নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- Missing data: Credits, user count and limits for the Personal variant (999 BDT); What the 999 BDT and 4990 BDT prices cover (billing period, duration) and how the two variants differ; Whether the Personal variant is the same as or separate from Starter, and which official Pictory plan it maps to; Refund/replacement policy wording consistent across variants; Account handling and login/access details for buyers; Supported video length, languages, export and watermark details

## /product/riverside-ai-clips-bangladesh

- English meta: **not applied** (validator: price 999 is not a published price of this page)
  - Draft (EN): Buy Riverside in Bangladesh: Personal from 999 BDT or Pro at 4990 BDT for podcast and video recording. Pay by bKash, Nagad or Rocket; WhatsApp support.
- Draft (BN): বাংলাদেশে Riverside কিনুন: Personal ৯৯৯ BDT, Pro ৪৯৯০ BDT। পডকাস্ট ও ভিডিও রেকর্ডিং। bKash, Nagad, Rocket-এ পেমেন্ট; WhatsApp সাপোর্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for Riverside?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Riverside কেনার জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What does Riverside Pro include, and how much is it?
  - A (EN): Riverside Pro costs 4990 BDT and runs on your own account. It records up to 4K video and 48 kHz audio without a watermark, with 15 hours of separate-track downloads. Features, limits and prices are set by Riverside and can change.
  - Q (BN): Riverside Pro-তে কী কী আছে এবং দাম কত?
  - A (BN): Riverside Pro-এর দাম 4990 BDT এবং এটি আপনার নিজের অ্যাকাউন্টে চলে। এতে ওয়াটারমার্ক ছাড়া সর্বোচ্চ 4K ভিডিও ও 48 kHz অডিও রেকর্ড করা যায়, সঙ্গে ১৫ ঘণ্টা আলাদা-ট্র্যাক ডাউনলোড। ফিচার, সীমা ও দাম Riverside নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- FAQ 3
  - Q (EN): Is the Riverside Personal plan a dedicated account, and how long does delivery take?
  - A (EN): Yes, the Personal plan (999 BDT) is a personal account exclusively yours. Delivery is typically 12h via WhatsApp after payment confirmation. For Riverside Pro, delivery timing is confirmed on WhatsApp before payment.
  - Q (BN): Riverside Personal প্ল্যান কি আলাদা অ্যাকাউন্ট, আর ডেলিভারিতে কত সময় লাগে?
  - A (BN): হ্যাঁ, Personal প্ল্যান (999 BDT) শুধুমাত্র আপনার ব্যক্তিগত অ্যাকাউন্ট। ডেলিভারি সাধারণত পেমেন্ট নিশ্চিত হওয়ার পর WhatsApp-এর মাধ্যমে ১২ ঘণ্টার মধ্যে। Riverside Pro-এর ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়।
- Missing data: What the Riverside Personal plan includes (only 'audio-cleanup' is listed; no recording quality, hour limits or AI clips details); Whether Personal is a monthly or other subscription period, and its duration; Pro plan duration/billing period and its replacement or refund terms; Whether the 30-day replacement guarantee applies to Pro as well as Personal; Riverside Pro lastVerifiedDate (2026-12-04) is later than Personal (2026-08-02); price freshness for Personal not confirmed

## /product/semrush-ai-writing-assist-bangladesh

- English meta: **not applied** (validator: price 2499 is not a published price of this page; validator: BDT figure 2499 is not a current catalog price)
  - Draft (EN): Semrush SEO plan at BDT 23940 or a Semrush setup service at BDT 2499 for SEO research and AI writing assist. Pay by bKash, Nagad or Rocket.
- Draft (BN): Semrush SEO BDT 23940, সেটআপ সার্ভিস BDT 2499। SEO রিসার্চ ও AI রাইটিং সহায়তা। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for Semrush?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Semrush কেনার জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): bKash, Nagad, Rocket অথবা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What does the Semrush SEO plan cover?
  - A (EN): The entry SEO plan (BDT 23940) covers 5 websites and tracks 500 keywords daily, with Position Tracking and Site Audit. It runs on your own account, and features, limits and prices are set by Semrush and can change.
  - Q (BN): Semrush SEO প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): প্রাথমিক SEO প্ল্যানে (BDT 23940) ৫টি ওয়েবসাইট ও দৈনিক ৫০০ কিওয়ার্ড ট্র্যাকিং, সাথে Position Tracking ও Site Audit আছে। এটি আপনার নিজের অ্যাকাউন্টে চলে; ফিচার, লিমিট ও মূল্য Semrush নির্ধারণ করে এবং বদলাতে পারে।
- FAQ 3
  - Q (EN): How long does delivery take?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): ডেলিভারি পেতে কতক্ষণ লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপ সময় ভিন্ন হতে পারে।
- Missing data: What exactly the BDT 2499 Setup Service includes and excludes (e.g. whether a Semrush subscription is included); Whether the Setup Service is for a new or existing Semrush account; Refund and replacement terms (to be confirmed by the shop before any guarantee is mentioned); Consistent delivery timing: the Setup Service FAQ says typically 24h, while the SEO plan FAQ says timing is confirmed before payment; Details of the AI writing assist features available through Semrush; Whether Semrush plans above the entry SEO tier are offered; Why the Semrush SEO variant has lastVerifiedDate 2026-12-04 while the Setup Service has 2026-08-02; the price freshness should be confirmed

## /product/surfer-seo-ai-bangladesh

- English meta: **not applied** (validator: price 1299 is not a published price of this page; validator: BDT figure 1299 is not a current catalog price)
  - Draft (EN): Buy Surfer SEO (AI) Personal in Bangladesh for BDT 1299. AI-guided on-page SEO content optimization, with WhatsApp support from AI Premium Shop.
- Draft (BN): বাংলাদেশে Surfer SEO (AI) Personal কিনুন BDT 1299-এ। SEO কনটেন্ট অপটিমাইজেশনের জন্য, হোয়াটসঅ্যাপে সাপোর্টসহ।
- FAQ 1
  - Q (EN): How much is Surfer SEO (AI) Personal in Bangladesh and who is it for?
  - A (EN): The Personal tier is listed at BDT 1299. It is described as best for SEO writers and content teams who need AI-guided on-page optimization.
  - Q (BN): বাংলাদেশে Surfer SEO (AI) Personal-এর দাম কত এবং এটি কাদের জন্য?
  - A (BN): Personal টিয়ারের তালিকাভুক্ত দাম BDT 1299। এটি SEO রাইটার এবং কনটেন্ট টিমের জন্য উপযোগী বলা হয়েছে, যাদের AI-নির্দেশিত অন-পেজ অপটিমাইজেশন দরকার।
- FAQ 2
  - Q (EN): How long does delivery take for Surfer SEO (AI) Personal?
  - A (EN): The page lists delivery as typically 12h via WhatsApp after payment confirmation. The exact delivery time is confirmed before payment.
  - Q (BN): Surfer SEO (AI) Personal ডেলিভারি পেতে কতক্ষণ লাগে?
  - A (BN): পেজে সাধারণত পেমেন্ট নিশ্চিত হওয়ার পর হোয়াটসঅ্যাপে ১২ ঘণ্টা (12h) উল্লেখ আছে। সঠিক ডেলিভারি সময় পেমেন্টের আগে নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): What payment methods can I use for Surfer SEO (AI) Personal?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Surfer SEO (AI) Personal কেনার জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- Missing data: Subscription duration/billing period of the Personal tier; Surfer SEO plan limits and included features (e.g. article/audit quotas); Exact terms of the 30-day replacement guarantee (what it covers, how to claim); not used in the copy to avoid implying a warranty; Refund policy; Tiers other than Personal, if any exist; How access is delivered and set up after payment; Whether support is available in Bangla and support hours

## /product/tome-ai-bangladesh

- English meta: **not applied** (validator: price 899 is not a published price of this page; validator: BDT figure 899 is not a current catalog price)
  - Draft (EN): Buy Tome AI Personal in Bangladesh for BDT 899. Create AI presentations and pitch decks, pay in BDT, with WhatsApp support.
- Draft (BN): বাংলাদেশে Tome AI Personal কিনুন BDT 899-এ। AI দিয়ে প্রেজেন্টেশন ও পিচ ডেক বানান, BDT-তে পেমেন্ট ও WhatsApp সাপোর্টসহ।
- FAQ 1
  - Q (EN): What payment methods can I use for Tome AI Personal?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Tome AI Personal কেনার জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 2
  - Q (EN): How long does delivery take for Tome AI Personal?
  - A (EN): The listed typical delivery is 12h via WhatsApp after payment confirmation. The exact delivery time is confirmed before payment.
  - Q (BN): Tome AI Personal ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): তালিকাভুক্ত সাধারণ ডেলিভারি সময় পেমেন্ট নিশ্চিত হওয়ার পর WhatsApp-এর মাধ্যমে ১২ ঘণ্টা। সঠিক ডেলিভারি সময় পেমেন্টের আগে নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): Who is Tome AI Personal for, and what does it cost?
  - A (EN): It is listed as best for professionals and sales teams needing AI-generated presentations and pitch decks. The Personal tier is priced at BDT 899.
  - Q (BN): Tome AI Personal কাদের জন্য এবং এর দাম কত?
  - A (BN): এটি সেইসব প্রফেশনাল ও সেলস টিমের জন্য উপযুক্ত বলে উল্লেখ আছে যাদের AI দিয়ে প্রেজেন্টেশন ও পিচ ডেক দরকার। Personal টিয়ারের দাম BDT 899।
- Missing data: Subscription duration or validity period of the Personal tier; Features, usage limits and credits included in Tome AI Personal; Refund policy (only a 30-day replacement guarantee is mentioned, not worded as a promise here); How access is delivered and activated; Whether the listed category (ai-image) and capability (thumbnail-creative) are correct for a presentation tool; Official Tome AI plan details to verify the Personal tier

## /product/veed-pro-bangladesh

- English meta: **not applied** (validator: price 999 is not a published price of this page; validator: BDT figure 999 is not a current catalog price)
  - Draft (EN): Buy VEED Pro in Bangladesh: VEED Personal at BDT 999 or Creator at BDT 3490. Pay by bKash, Nagad, Rocket or bank transfer; WhatsApp support.
- Draft (BN): বাংলাদেশে VEED Pro কিনুন: Personal ৯৯৯ টাকা, Creator ৩৪৯০ টাকা। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, WhatsApp সাপোর্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for VEED Pro in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed. This applies to both VEED Creator (BDT 3490) and VEED Pro — Personal (BDT 999).
  - Q (BN): বাংলাদেশে VEED Pro কিনতে কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ড লাগে না। এটি VEED Creator (৩৪৯০ টাকা) ও VEED Pro — Personal (৯৯৯ টাকা) দুটির ক্ষেত্রেই প্রযোজ্য।
- FAQ 2
  - Q (EN): What does the VEED Creator plan include?
  - A (EN): VEED Creator is an online video editor with AI tools and subtitles. On monthly billing the Creator plan has 500 credits a month, 5 GB of storage and 1080p exports without the VEED logo. Price is per user, BDT 3490. It runs on your own account; features, limits and prices are set by VEED and can change.
  - Q (BN): VEED Creator প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): VEED Creator হলো AI টুল ও সাবটাইটেলসহ অনলাইন ভিডিও এডিটর। মাসিক বিলিংয়ে Creator প্ল্যানে মাসে ৫০০ ক্রেডিট, ৫ GB স্টোরেজ ও VEED লোগো ছাড়া 1080p এক্সপোর্ট আছে। দাম প্রতি ইউজার ৩৪৯০ টাকা। এটি আপনার নিজের অ্যাকাউন্টে চলে; ফিচার, লিমিট ও দাম VEED নির্ধারণ করে এবং বদলাতে পারে।
- FAQ 3
  - Q (EN): How long does delivery take for VEED Pro?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan. Please confirm the timing for your chosen plan (Creator or Personal) with support before paying.
  - Q (BN): VEED Pro পেতে কত সময় লাগে?
  - A (BN): প্ল্যানভেদে প্রোভাইডার সেটআপের সময় আলাদা হয়, তাই ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়। পেমেন্টের আগে আপনার বেছে নেওয়া প্ল্যানের (Creator বা Personal) সময় সাপোর্টের সাথে নিশ্চিত করে নিন।
- Missing data: Conflict: the Personal variant FAQ states a typical 12h delivery and a 30-day replacement guarantee, while Creator says timing is confirmed on WhatsApp; the official policy needs confirming before publishing either claim; What the VEED Pro — Personal plan includes (credits, storage, export resolution, logo removal); only 'subtitles-dubbing' is listed; Billing period and duration of access for each variant; Whether the BDT 999 Personal price is monthly or for another period; Refund policy; Official USD price for Personal (only Creator has officialUSD: 20); Whether Creator and Personal are separate plans or tiers of the same VEED Pro offering, and how to choose between them; Renewal and cancellation terms; Verification dates differ (Creator 2026-12-04, Personal 2026-08-02); Personal data may be stale

## /product/zapier-ai-automation-bangladesh

- English meta: **not applied** (validator: price 1299 is not a published price of this page; validator: BDT figure 1299 is not a current catalog price)
  - Draft (EN): Buy Zapier (AI + Automation) Personal in Bangladesh for BDT 1299. Pay by bKash, Nagad, Rocket or bank transfer, with WhatsApp support.
- Draft (BN): বাংলাদেশে Zapier (AI + Automation) Personal কিনুন ১২৯৯ BDT-তে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, WhatsApp সাপোর্টসহ।
- FAQ 1
  - Q (EN): What payment methods can I use to buy Zapier Personal?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed. The price listed is BDT 1299.
  - Q (BN): Zapier Personal কিনতে কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই। তালিকাভুক্ত মূল্য ১২৯৯ BDT।
- FAQ 2
  - Q (EN): How long does delivery take for Zapier Personal?
  - A (EN): Delivery is typically 12h via WhatsApp after payment confirmation. The delivery detail is confirmed before payment.
  - Q (BN): Zapier Personal ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): পেমেন্ট নিশ্চিত হওয়ার পর সাধারণত ১২ ঘণ্টার মধ্যে WhatsApp-এর মাধ্যমে ডেলিভারি দেওয়া হয়। ডেলিভারির এই তথ্য পেমেন্টের আগে নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): Is this a personal account just for me?
  - A (EN): [withheld: mentions shared plans]
  - Q (BN): এটি কি শুধু আমার জন্য ব্যক্তিগত অ্যাকাউন্ট?
  - A (BN): [withheld: mentions shared plans]
- Missing data: Subscription duration (monthly/annual) of the Personal tier; Zapier plan limits (task counts, number of Zaps, included AI features); Which Zapier plan level this Personal tier corresponds to; Renewal and cancellation terms; Whether an existing Zapier account can be used or a new one is created; Refund policy details (only a 30-day replacement guarantee is stated in the data); Other tiers or variants (only Personal is listed)

## /product/zotero-ai-citation-setup-bangladesh

- English meta: **not applied** (validator: price 599 is not a published price of this page)
  - Draft (EN): Zotero citation setup service in Bangladesh for 599 BDT. Get a clean bibliography workflow with WhatsApp support. Pay by bKash, Nagad, Rocket or bank.
- Draft (BN): বাংলাদেশে Zotero সাইটেশন সেটআপ সার্ভিস ৫৯৯ BDT। পরিষ্কার বিবলিওগ্রাফি ওয়ার্কফ্লো ও WhatsApp সাপোর্ট। bKash, Nagad, Rocket বা ব্যাংকে পেমেন্ট।
- FAQ 1
  - Q (EN): Who is the Zotero setup service best for?
  - A (EN): It is best for students and academics who need a Zotero citation workflow set up. The service covers a clean bibliography workflow and comes with WhatsApp support. The price is 599 BDT.
  - Q (BN): Zotero সেটআপ সার্ভিসটি কাদের জন্য সবচেয়ে উপযোগী?
  - A (BN): যেসব শিক্ষার্থী ও একাডেমিকের Zotero সাইটেশন ওয়ার্কফ্লো সেটআপ দরকার, তাদের জন্য এটি সবচেয়ে উপযোগী। সার্ভিসে পরিষ্কার বিবলিওগ্রাফি ওয়ার্কফ্লো এবং WhatsApp সাপোর্ট আছে। মূল্য ৫৯৯ BDT।
- FAQ 2
  - Q (EN): What payment methods can I use, and do I need an international card?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): কোন পেমেন্ট মেথড ব্যবহার করা যাবে, আন্তর্জাতিক কার্ড লাগবে কি?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How long does delivery take for the Zotero setup service?
  - A (EN): The page states delivery is typically 24h via WhatsApp after payment confirmation. The exact timing is confirmed before payment.
  - Q (BN): Zotero সেটআপ সার্ভিস পেতে কত সময় লাগে?
  - A (BN): পেজে বলা আছে, পেমেন্ট নিশ্চিত হওয়ার পর সাধারণত ২৪ ঘণ্টার মধ্যে WhatsApp-এর মাধ্যমে ডেলিভারি হয়। সুনির্দিষ্ট সময় পেমেন্টের আগে নিশ্চিত করা হয়।
- Missing data: Exact steps and scope of the setup (e.g. which devices, browser connector, word processor plugin, citation styles covered); Whether the service includes any AI tool or only Zotero configuration, since the URL says 'AI Citation Setup'; Whether the setup is done remotely or by guide, and how long a session takes; Whether Zotero itself or any paid Zotero storage plan is included in the 599 BDT; Refund or replacement terms specific to a setup service (the 30-day replacement guarantee in the page FAQ is written for access products); What the buyer needs to provide before setup begins

## /product/higgsfield-ai-bangladesh

- English meta: **not applied** (no public catalog record for this route (retired, unpublished, or governed by its own offer file))
  - Draft (EN): Get Higgsfield AI in Bangladesh: cinematic AI video, talking avatars and UGC ads. Pay via bKash, Nagad, Rocket or bank. Price quoted on WhatsApp.
- Draft (BN): বাংলাদেশে Higgsfield AI: সিনেমাটিক ভিডিও, টকিং অ্যাভাটার ও UGC অ্যাড। bKash, Nagad, Rocket বা ব্যাংকে পেমেন্ট। মূল্য WhatsApp-এ জানুন।
- FAQ 1
  - Q (EN): What payment methods can I use for Higgsfield AI?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed on your side.
  - Q (BN): Higgsfield AI-এর জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। আপনার পক্ষে কোনো আন্তর্জাতিক কার্ডের দরকার নেই।
- FAQ 2
  - Q (EN): Who owns the Higgsfield account, and is AI Premium Shop an official partner?
  - A (EN): [withheld: credential wording]
  - Q (BN): Higgsfield অ্যাকাউন্টের মালিক কে, এবং AI Premium Shop কি অফিসিয়াল পার্টনার?
  - A (BN): অ্যাকাউন্টের মালিক আপনি। আপনি নিজের ইমেইল দিয়ে এটি তৈরি করেন এবং রিকভারি অ্যাক্সেস নিজের কাছে রাখেন। AI Premium Shop পেমেন্ট ও সেটআপে সহায়তা করে। আমরা একটি স্বাধীন সার্ভিস এবং Higgsfield-এর কাছ থেকে রিসেলার, অ্যাফিলিয়েট বা পার্টনারশিপের অনুমোদন নেই।
- FAQ 3
  - Q (EN): What is the price of Higgsfield AI, and why is it confirmed on WhatsApp?
  - A (EN): The price is quoted on WhatsApp before payment. Higgsfield's plan pricing changes periodically and this offer has not been re-verified against their current pricing page, so a live figure is given instead of a possibly outdated one.
  - Q (BN): Higgsfield AI-এর মূল্য কত এবং কেন WhatsApp-এ নিশ্চিত করা হয়?
  - A (BN): পেমেন্টের আগে WhatsApp-এ বর্তমান মূল্য জানানো হয়। Higgsfield-এর প্ল্যানের মূল্য নিয়মিত পরিবর্তন হয় এবং এই অফার তাদের বর্তমান প্রাইসিং পেজের সাথে পুনরায় যাচাই করা হয়নি, তাই পুরনো হতে পারে এমন মূল্যের বদলে বর্তমান মূল্য জানানো হয়।
- Missing data: Current BDT price for each Higgsfield plan (individual, team, enterprise); Credit amounts and monthly limits per plan; Delivery or setup time; Refund or cancellation policy; Specific video/image models and resolution or export limits; Whether commercial use of generated content is allowed; Renewal process and who handles monthly renewals; Support channel and hours

## /product/manus-pro-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Manus Pro in Bangladesh for 3490 BDT on your own account. Pay with bKash, Na)
  - Draft (EN): Buy Manus Pro in Bangladesh for 3490 BDT on your own account. Pay with bKash, Nagad, Rocket or bank transfer; no international card needed.
- Draft (BN): Manus Pro কিনুন 3490 BDT-তে, নিজের অ্যাকাউন্টে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How long does delivery take for Manus Pro?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Manus Pro ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): প্ল্যানভেদে প্রোভাইডার সেটআপের সময় আলাদা হয়, তাই ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): What payment methods can I use for Manus Pro?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Manus Pro কেনার জন্য কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket অথবা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ড লাগে না।
- FAQ 3
  - Q (EN): What does Manus Pro include?
  - A (EN): Manus Pro is the paid tier of the Manus autonomous AI agent, on your own account. It has credit-based monthly tiers and includes Agent Mode for multi-step tasks, Wide Research, AI Slides, AI Image, Website Builder and WebDev, and scheduled and concurrent tasks.
  - Q (BN): Manus Pro-তে কী কী পাওয়া যায়?
  - A (BN): Manus Pro হলো Manus AI এজেন্টের পেইড প্ল্যান, আপনার নিজের অ্যাকাউন্টে। এতে ক্রেডিট-ভিত্তিক মাসিক টিয়ার আছে এবং Agent Mode, Wide Research, AI Slides, AI Image, Website Builder ও WebDev, এবং scheduled ও concurrent tasks রয়েছে।
- Missing data: Number of monthly credits included in Manus Pro; Refund or cancellation policy; Subscription duration and renewal terms; What details the buyer must provide for account setup; Stated delivery time range (only 'confirmed on WhatsApp before payment' is available); Differences between Manus Pro and Manus Max beyond price (Max description repeats Pro text); Whether the 3490 price is per month or another period

## /product/manus-team-bangladesh

- English meta: **applied**
- Draft (BN): Manus Team BDT 3490: নামভিত্তিক সিট, SSO, অ্যানালিটিক্স, অ্যাক্সেস কন্ট্রোল। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How long does delivery take for Manus Team?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Manus Team ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপ সময় আলাদা হয়, তাই ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): What payment methods can I use for Manus Team?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Manus Team কেনার জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 3
  - Q (EN): What does the Manus Team plan include?
  - A (EN): [withheld: mentions shared plans]
  - Q (BN): Manus Team প্ল্যানে কী কী আছে?
  - A (BN): [withheld: mentions shared plans]
- Missing data: Whether BDT 3490 is per seat or for the whole team, and the billing period (monthly/yearly); Minimum and maximum number of seats; Credit amount per seat and what happens when credits run out; Refund or cancellation policy; Plan duration and renewal process; How seats are assigned to team members after purchase; Meaning of officialUSD 20 (whether it is the official per-seat price) and whether it may be shown; Clarification of accessType 'personal' on a team plan

## /product/google-ai-plus-bangladesh

- English meta: **applied**
- Draft (BN): আপনার নিজের Google অ্যাকাউন্টে Google AI Plus, BDT 1290। ফ্রি প্ল্যানের চেয়ে বেশি Gemini limit। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): I am a student. Do I need to pay for Google AI Plus?
  - A (EN): Maybe not. On 2 December 2026 Google offered eligible students in Bangladesh aged 18 or over 12 months of Google AI Plus free, to be redeemed before 31 December 2026. Check gemini.google/bd/students first and read Google's terms.
  - Q (BN): আমি একজন শিক্ষার্থী। Google AI Plus-এর জন্য কি আমাকে টাকা দিতে হবে?
  - A (BN): হয়তো না। ২ ডিসেম্বর ২০২৬ তারিখে Google বাংলাদেশের ১৮ বা তার বেশি বয়সী যোগ্য শিক্ষার্থীদের ১২ মাসের Google AI Plus বিনামূল্যে দেওয়ার অফার দিয়েছিল, যা ৩১ ডিসেম্বর ২০২৬-এর আগে redeem করতে হবে। আগে gemini.google/bd/students দেখে নিন এবং Google-এর শর্ত পড়ুন।
- FAQ 2
  - Q (EN): How long does delivery take for Google AI Plus?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Google AI Plus পেতে কতক্ষণ লাগে?
  - A (BN): পেমেন্টের আগে WhatsApp-এ ডেলিভারির সময় নিশ্চিত করা হয়, কারণ প্ল্যানভেদে provider setup-এর সময় আলাদা হয়।
- FAQ 3
  - Q (EN): What payment methods can I use for Google AI Plus?
  - A (EN): bKash, Nagad, Rocket, or bank transfer. No international card needed.
  - Q (BN): Google AI Plus কেনার জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): bKash, Nagad, Rocket অথবা ব্যাংক ট্রান্সফার। কোনো আন্তর্জাতিক কার্ড লাগবে না।
- Missing data: Subscription duration and renewal terms for the BDT 1290 price; Refund or replacement policy; Exact Gemini usage limits and storage included (data only says set by Google and can change); Steps and information the buyer must provide to activate on their own Google account; Whether the student offer is still open after the 2026-12-02 verification date; Support channel and hours after purchase

## /product/google-ai-ultra-bangladesh

- English meta: **not applied** (current description is specific, unique and within the limit)
  - Draft (EN): Buy Google AI Ultra in Bangladesh on your own Google account. 5x at BDT 12090, 20x at BDT 34390. Pay with bKash, Nagad, Rocket or bank transfer.
- Draft (BN): বাংলাদেশে Google AI Ultra কিনুন নিজের Google অ্যাকাউন্টে। 5x BDT 12090, 20x BDT 34390। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What does Google AI Ultra include, and what do the 5x and 20x plans cost?
  - A (EN): Google AI Ultra runs on your own Google account and includes the highest Gemini model limits, advanced video generation access (Veo / Flow), higher NotebookLM limits and a large cloud storage allowance. Google AI Ultra 5x costs BDT 12090 and Google AI Ultra 20x costs BDT 34390.
  - Q (BN): Google AI Ultra-তে কী কী পাওয়া যায় এবং 5x ও 20x প্ল্যানের দাম কত?
  - A (BN): Google AI Ultra আপনার নিজের Google অ্যাকাউন্টে চলে এবং এতে আছে সর্বোচ্চ Gemini মডেল লিমিট, অ্যাডভান্সড ভিডিও জেনারেশন অ্যাক্সেস (Veo / Flow), বেশি NotebookLM লিমিট এবং বড় ক্লাউড স্টোরেজ। Google AI Ultra 5x-এর দাম BDT 12090 এবং Google AI Ultra 20x-এর দাম BDT 34390।
- FAQ 2
  - Q (EN): How long does delivery take for Google AI Ultra?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Google AI Ultra ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডার সেটআপের সময় আলাদা হয়।
- FAQ 3
  - Q (EN): What payment methods can I use for Google AI Ultra?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Google AI Ultra কেনার জন্য কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- Missing data: What exactly differs between the 5x and 20x tiers (limits, storage size, video quotas); Subscription duration / billing period covered by the listed price; Renewal terms and what happens after the period ends; Refund or replacement policy; How access is set up on the buyer's own Google account and what the buyer must provide; Exact cloud storage amount and specific Gemini/Veo/NotebookLM limits; Regional availability or eligibility requirements for Bangladeshi Google accounts; Support channel and hours after purchase

## /product/microsoft-365-copilot-bangladesh

- English meta: **applied**
- Draft (BN): Microsoft 365 Copilot কিনুন: Word, Excel, PowerPoint, Outlook ও Teams-এ Copilot। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What payment methods can I use for Microsoft 365 Copilot?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Microsoft 365 Copilot-এর জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 2
  - Q (EN): How long does delivery take for Microsoft 365 Copilot?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Microsoft 365 Copilot ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপ সময় ভিন্ন হয়, তাই ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): Which Microsoft 365 plans are listed and what do they cost?
  - A (EN): Microsoft 365 Personal is BDT 1990, Microsoft 365 Premium is BDT 3490 and Microsoft 365 Family is BDT 2440. Family covers Word, Excel, PowerPoint and Outlook for 1 to 6 people of one family, with 2 TB of cloud storage, and the AI features go to the subscription owner only. Features, limits and prices are set by Microsoft and can change.
  - Q (BN): কোন কোন Microsoft 365 প্ল্যান আছে এবং দাম কত?
  - A (BN): Microsoft 365 Personal ১৯৯০ BDT, Microsoft 365 Premium ৩৪৯০ BDT এবং Microsoft 365 Family ২৪৪০ BDT। Family প্ল্যানে এক পরিবারের ১ থেকে ৬ জনের জন্য Word, Excel, PowerPoint ও Outlook এবং ২ TB ক্লাউড স্টোরেজ আছে; AI ফিচার শুধু সাবস্ক্রিপশনের মালিক পান। ফিচার, সীমা ও দাম Microsoft নির্ধারণ করে এবং বদলাতে পারে।
- Missing data: Billing period/duration for each plan (monthly, yearly, etc.); Exact difference between Personal and Premium plans; Whether the buyer must already have their own Microsoft 365 tenant for the business Copilot seats, and how setup works; Refund or replacement policy; Concrete delivery time range (only 'confirmed on WhatsApp before payment' is given); Which Copilot AI features Family includes for the owner; Support and after-sales contact details

## /product/deepseek-api-setup-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide); validator: "own account" wording on a page that is not personal-access only)
  - Draft (EN): DeepSeek API setup on your own account, with credit funding from Bangladesh (no intl card) and a Python/Node starter guide. Ask for the fee on WhatsApp.
- Draft (BN): নিজের অ্যাকাউন্টে DeepSeek API সেটআপ, আন্তর্জাতিক কার্ড ছাড়াই বাংলাদেশ থেকে ক্রেডিট ফান্ডিং ও স্টার্টার গাইড। ফি জানতে WhatsApp করুন।
- FAQ 1
  - Q (EN): What does the DeepSeek API Setup service include?
  - A (EN): We set up DeepSeek's developer API (chat and reasoning models) on your own DeepSeek platform account, help you fund credits from Bangladesh without an international card, and hand over working API keys with a starter integration guide for Python and Node.
  - Q (BN): DeepSeek API Setup সার্ভিসে কী কী পাওয়া যায়?
  - A (BN): আপনার নিজের DeepSeek প্ল্যাটফর্ম অ্যাকাউন্টে আমরা DeepSeek-এর ডেভেলপার API (চ্যাট ও রিজনিং মডেল) সেটআপ করি, আন্তর্জাতিক কার্ড ছাড়াই বাংলাদেশ থেকে ক্রেডিট ফান্ডিংয়ে সাহায্য করি এবং Python ও Node-এর স্টার্টার ইন্টিগ্রেশন গাইডসহ কাজ করা API key দিই।
- FAQ 2
  - Q (EN): Who pays for API usage, and what is the service fee?
  - A (EN): Usage is billed by DeepSeek at its official per-token rates. Our one-time setup/service fee is quoted on WhatsApp.
  - Q (BN): API ব্যবহারের খরচ কে দেয় এবং সার্ভিস ফি কত?
  - A (BN): ব্যবহারের খরচ DeepSeek তাদের অফিসিয়াল per-token রেটে বিল করে। আমাদের এককালীন সেটআপ/সার্ভিস ফি WhatsApp-এ জানানো হয়।
- FAQ 3
  - Q (EN): What payment methods can I use, and when is delivery timing confirmed?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer; no international card is needed. Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): কোন পেমেন্ট মাধ্যম ব্যবহার করা যায় এবং ডেলিভারির সময় কখন জানানো হয়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়; আন্তর্জাতিক কার্ড লাগে না। ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডার সেটআপের সময় আলাদা হয়।
- Missing data: Actual one-time setup/service fee in BDT (only quoted on WhatsApp); Typical delivery time range; Minimum DeepSeek credit amount needed and how credit funding works step by step; Whether the 30-day replacement guarantee applies to a service like API setup and what it covers; Refund policy for the service fee; Which DeepSeek models and per-token rates apply currently; What the buyer must provide to start (e.g., existing DeepSeek account or new one); Whether support is available after handover

## /product/qwen-api-setup-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide); validator: "own account" wording on a page that is not personal-access only)
  - Draft (EN): Get Qwen API access via Alibaba Cloud Model Studio on your own account, funded from Bangladesh with no intl card. Ask on WhatsApp for the setup fee.
- Draft (BN): নিজের Alibaba Cloud অ্যাকাউন্টে Qwen API সেটআপ নিন, ইন্টারন্যাশনাল কার্ড ছাড়াই বাংলাদেশ থেকে ফান্ডিং। সার্ভিস ফি জানতে WhatsApp করুন।
- FAQ 1
  - Q (EN): Do I need an international card to set up the Qwen API?
  - A (EN): No. The Qwen API is set up on your own Alibaba Cloud account and funded from Bangladesh without an international card. You can pay us by bKash, Nagad, Rocket, or bank transfer.
  - Q (BN): Qwen API সেটআপের জন্য কি ইন্টারন্যাশনাল কার্ড লাগবে?
  - A (BN): না। Qwen API আপনার নিজের Alibaba Cloud অ্যাকাউন্টে সেটআপ হয় এবং ইন্টারন্যাশনাল কার্ড ছাড়াই বাংলাদেশ থেকে ফান্ড করা যায়। আমাদের পেমেন্ট bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে করা যাবে।
- FAQ 2
  - Q (EN): What does the Qwen API setup include, and how is usage billed?
  - A (EN): It gives you Alibaba Cloud Model Studio access to the Qwen model family (text, coder and vision) on your own account. New accounts typically include free trial quota, per Alibaba's current offer. Ongoing usage is billed by Alibaba Cloud at official rates. Our one-time setup fee is quoted on WhatsApp.
  - Q (BN): Qwen API সেটআপে কী পাওয়া যায় এবং ব্যবহারের বিল কীভাবে হয়?
  - A (BN): আপনার নিজের অ্যাকাউন্টে Alibaba Cloud Model Studio-তে Qwen মডেল ফ্যামিলির (text, coder, vision) API পাবেন। নতুন অ্যাকাউন্টে সাধারণত ফ্রি ট্রায়াল কোটা থাকে, যা Alibaba-র বর্তমান অফার অনুযায়ী। পরবর্তী ব্যবহারের বিল Alibaba Cloud তাদের অফিশিয়াল রেটে করে। আমাদের এককালীন সেটআপ ফি WhatsApp-এ জানানো হয়।
- FAQ 3
  - Q (EN): How long does delivery take for the Qwen API setup?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Qwen API সেটআপ পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্রোভাইডারের সেটআপ সময় প্ল্যান অনুযায়ী ভিন্ন হয়।
- Missing data: Actual one-time setup/service fee in BDT (currently only quoted on WhatsApp); Scope of the 30-day replacement guarantee as it applies to a service like API setup (the page FAQ mentions it, but what is replaced is unclear); Step-by-step process and what the customer must provide; Which specific Qwen models or versions are covered; Size and duration of the free trial quota (depends on Alibaba's current offer); How the Alibaba Cloud account is funded from Bangladesh (top-up method, minimum amount); Refund policy for the setup fee

## /product/luma-dream-machine-bangladesh

- English meta: **applied**
- Draft (BN): Luma Dream Machine বাংলাদেশে, আপনার নিজের অ্যাকাউন্টে। Plus ৳5,190, Pro ৳15,390, Ultra ৳51,190। bKash, Nagad, Rocket বা ব্যাংকে পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for Luma Dream Machine?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Luma Dream Machine কিনতে কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 2
  - Q (EN): How long does delivery take for Luma Dream Machine?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Luma Dream Machine ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): পেমেন্টের আগে WhatsApp-এ ডেলিভারির সময় নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডার সেটআপের সময় আলাদা হতে পারে।
- FAQ 3
  - Q (EN): What are the Luma Dream Machine plans and prices, and is the account my own?
  - A (EN): Plus is BDT 5190, Pro is BDT 15390 and Ultra is BDT 51190. Each is on your own Luma account and covers text-to-video and image-to-video generation, with monthly generation allowances by tier.
  - Q (BN): Luma Dream Machine-এর প্ল্যান ও দাম কত, আর অ্যাকাউন্ট কি আমার নিজের হবে?
  - A (BN): Plus ৳5,190, Pro ৳15,390 এবং Ultra ৳51,190। প্রতিটি প্ল্যান আপনার নিজের Luma অ্যাকাউন্টে, টেক্সট ও ইমেজ থেকে ভিডিও তৈরির সুবিধাসহ, আর টিয়ার অনুযায়ী মাসিক জেনারেশন অ্যালাউন্স আছে।
- Missing data: Actual monthly generation allowance (credits/videos) for Plus, Pro and Ultra; Video resolution, length and commercial-use rights per tier; Refund or replacement policy; Subscription duration/renewal terms (e.g. 1 month) and what happens at expiry; How the account is set up (new account vs existing) and what the buyer must provide; Meaning of officialUSD values and whether to show them (not used in copy)

## /product/recraft-bangladesh

- English meta: **applied**
- Draft (BN): Recraft Basic (BDT 2290) বা Pro (BDT 3490) কিনুন। নিজের অ্যাকাউন্টে ভেক্টর, আইকন ও মকআপ AI টুল। bKash, Nagad বা Rocket-এ পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for Recraft?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Recraft কেনার জন্য কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ড লাগে না।
- FAQ 2
  - Q (EN): How long does delivery take for Recraft?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Recraft ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): পেমেন্টের আগে WhatsApp-এ ডেলিভারির সময় নিশ্চিত করা হয়, কারণ প্ল্যানভেদে প্রোভাইডারের সেটআপ সময় আলাদা হয়।
- FAQ 3
  - Q (EN): What is the price of Recraft Basic and Recraft Pro, and what can I use it for?
  - A (EN): Recraft Basic is BDT 2290 and Recraft Pro is BDT 3490. Both are credit-based monthly plans on your own account, with AI vector image generation, brand style presets, and icon sets and mockups. Example uses: logo and icon concepts, social media brand kits, and e-commerce mockups.
  - Q (BN): Recraft Basic ও Recraft Pro-এর দাম কত এবং এটি দিয়ে কী করা যায়?
  - A (BN): Recraft Basic BDT 2290 এবং Recraft Pro BDT 3490। দুটিই নিজের অ্যাকাউন্টে ক্রেডিটভিত্তিক মাসিক প্ল্যান, যাতে AI ভেক্টর ইমেজ তৈরি, ব্র্যান্ড স্টাইল প্রিসেট এবং আইকন সেট ও মকআপ আছে। ব্যবহার: লোগো ও আইকন কনসেপ্ট, সোশ্যাল মিডিয়া ব্র্যান্ড কিট, ই-কমার্স মকআপ।
- Missing data: Credit amounts included in Basic vs Pro (what the price difference buys); Plan duration and renewal terms; Refund or replacement policy; Commercial-use rights for generated images; Typical delivery time range (only 'confirmed on WhatsApp before payment' is available); How account setup works (own account creation or upgrade of existing account); Support availability after purchase

## /product/photoroom-pro-bangladesh

- English meta: **applied**
- Draft (BN): Photoroom Pro ২,৩৯০ BDT-তে: এক ক্লিকে ব্যাকগ্রাউন্ড রিমুভ, ওয়াটারমার্কহীন এক্সপোর্ট ও ব্যাচ এডিটিং। bKash, Nagad বা Rocket-এ পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for Photoroom Pro?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Photoroom Pro কেনার জন্য কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): Can I use Photoroom Pro for my Daraz or Facebook shop product photos?
  - A (EN): Yes, Daraz/Facebook shop product photos are a listed use case. Photoroom Pro offers one-tap background removal, watermark-free high-res exports, batch editing of up to hundreds of images, and 1,000+ product templates.
  - Q (BN): আমার Daraz বা Facebook শপের প্রোডাক্ট ফটোর জন্য কি Photoroom Pro ব্যবহার করা যাবে?
  - A (BN): হ্যাঁ, Daraz/Facebook শপের প্রোডাক্ট ফটো এর একটি তালিকাভুক্ত ব্যবহার। Photoroom Pro-তে আছে এক ক্লিকে ব্যাকগ্রাউন্ড রিমুভ, ওয়াটারমার্কহীন হাই-রেজ এক্সপোর্ট, শত শত ছবি পর্যন্ত ব্যাচ এডিটিং এবং ১,০০০+ প্রোডাক্ট টেমপ্লেট।
- FAQ 3
  - Q (EN): How long does delivery take for Photoroom Pro?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Photoroom Pro পেতে কতক্ষণ সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যানভেদে প্রোভাইডার সেটআপের সময় আলাদা হয়।
- Missing data: Plan duration (monthly/yearly) and renewal terms for Pro, Max and Ultra; What differs between Pro, Max and Ultra (the capabilities and descriptions are identical across all three variants); Refund or replacement policy; Whether the account is created on the buyer's own email and how access is set up; Usage limits (e.g. export or batch caps) per tier; WhatsApp contact number or link; Whether the BDT price is one-time or recurring

## /product/krea-ai-bangladesh

- English meta: **applied**
- Draft (BN): Krea AI কিনুন বাংলাদেশে: এক প্ল্যানে ৬০+ ইমেজ, ভিডিও, আপস্কেল ও 3D মডেল, নিজের অ্যাকাউন্টে। bKash, Nagad বা Rocket-এ পেমেন্ট। ১৮৯০ BDT থেকে।
- FAQ 1
  - Q (EN): What payment methods can I use for Krea AI?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Krea AI-এর জন্য কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 2
  - Q (EN): How long does delivery take for Krea AI?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Krea AI ডেলিভারি পেতে কতক্ষণ লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপ সময় আলাদা হয়।
- FAQ 3
  - Q (EN): What is included in a Krea AI plan and what does it cost?
  - A (EN): Each plan includes a real-time AI image canvas, 60+ underlying models, video generation and upscaling, and a commercial license on paid plans, on your own account. Prices: Basic 1890 BDT, Pro 7190 BDT, Max 23890 BDT.
  - Q (BN): Krea AI প্ল্যানে কী কী পাওয়া যায় এবং দাম কত?
  - A (BN): প্রতিটি প্ল্যানে আছে রিয়েল-টাইম AI ইমেজ ক্যানভাস, ৬০+ মডেল, ভিডিও জেনারেশন ও আপস্কেলিং এবং পেইড প্ল্যানে কমার্শিয়াল লাইসেন্স, নিজের অ্যাকাউন্টে। দাম: Basic ১৮৯০ BDT, Pro ৭১৯০ BDT, Max ২৩৮৯০ BDT।
- Missing data: Credit amounts or generation limits per tier (Basic, Pro, Max); Differences between Basic, Pro and Max beyond price; Subscription duration and renewal terms (plans are described as monthly, but renewal handling is not stated); Refund or replacement policy; Account setup process and what the buyer needs to provide; Commercial license terms and which tiers count as paid plans; Support availability after purchase

## /product/bolt-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Bolt.new Pro (BDT 4290) or Teams (BDT 5190) in Bangladesh. Pay by bKash, Nag)
  - Draft (EN): Buy Bolt.new Pro (BDT 4290) or Teams (BDT 5190) in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): বাংলাদেশে Bolt.new Pro (৳4290) ও Teams (৳5190) কিনুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Bolt.new?
  - A (EN): You can pay with bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Bolt.new-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যাবে। কোনো ইন্টারন্যাশনাল ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does Bolt.new do, and what is the price of each plan?
  - A (EN): Bolt.new is an in-browser AI development environment from StackBlitz: you describe an app and it scaffolds, runs and deploys full-stack code without any local setup. Bolt.new Pro is BDT 4290 and Bolt.new Teams is BDT 5190.
  - Q (BN): Bolt.new কী কাজ করে এবং প্রতিটি প্ল্যানের দাম কত?
  - A (BN): Bolt.new হলো StackBlitz-এর ব্রাউজারভিত্তিক AI ডেভেলপমেন্ট এনভায়রনমেন্ট: অ্যাপের বর্ণনা দিলে এটি ফুল-স্ট্যাক কোড তৈরি, রান ও ডিপ্লয় করে, লোকাল সেটআপ লাগে না। Bolt.new Pro-এর দাম 4290 BDT এবং Bolt.new Teams-এর দাম 5190 BDT।
- FAQ 3
  - Q (EN): Is the Bolt.new subscription for personal use?
  - A (EN): Both Bolt.new Pro and Bolt.new Teams are listed with personal access type.
  - Q (BN): Bolt.new সাবস্ক্রিপশন কি ব্যক্তিগত ব্যবহারের জন্য?
  - A (BN): Bolt.new Pro এবং Bolt.new Teams উভয়ই personal (ব্যক্তিগত) অ্যাক্সেস টাইপ হিসেবে তালিকাভুক্ত।
- Missing data: Delivery/activation time after payment; Refund or cancellation policy; Subscription duration and renewal terms (monthly/annual); Usage limits or token allowances per tier (Pro vs Teams); Difference in features between Pro and Teams, and how many seats Teams includes; How the subscription is activated (account setup process); Support channel and after-sales support details

## /product/dify-ai-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Dify AI Professional in Bangladesh for BDT 10090. Pay by bKash, Nagad, Rocke)
  - Draft (EN): Buy Dify AI Professional in Bangladesh for BDT 10090. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): বাংলাদেশে Dify AI Professional কিনুন ১০০৯০ BDT-তে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Dify AI?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Dify AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What is Dify AI used for?
  - A (EN): Dify is a platform for building LLM applications. It offers a visual workflow builder, retrieval over your own documents, and agent tooling. It is available as a cloud service and as open-source software you can self-host.
  - Q (BN): Dify AI কী কাজে ব্যবহার হয়?
  - A (BN): Dify হলো LLM অ্যাপ তৈরির একটি প্ল্যাটফর্ম। এতে ভিজ্যুয়াল ওয়ার্কফ্লো বিল্ডার, নিজের ডকুমেন্টে রিট্রিভাল ও এজেন্ট টুলিং আছে। এটি ক্লাউড সার্ভিস হিসেবে এবং সেলফ-হোস্ট করার মতো ওপেন-সোর্স সফটওয়্যার হিসেবে পাওয়া যায়।
- FAQ 3
  - Q (EN): What is the price of Dify AI Professional in Bangladesh?
  - A (EN): Dify AI Professional is listed at BDT 10090. It is a personal access type plan.
  - Q (BN): বাংলাদেশে Dify AI Professional-এর দাম কত?
  - A (BN): Dify AI Professional-এর দাম ১০০৯০ BDT। এটি personal অ্যাক্সেস টাইপের প্ল্যান।
- Missing data: Delivery time and how the plan is delivered/activated (confirmed before payment); Refund or replacement policy; Subscription duration/billing period for the BDT 10090 price; What the Professional tier includes (usage limits, seats, message credits); Whether the plan is cloud-only or includes self-hosting support; Whether the 59 USD official price is monthly or yearly and how it relates to the BDT price; Support availability after purchase

## /product/fireflies-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Fireflies.ai Pro (BDT 3190) or Business (BDT 4990) in Bangladesh. Pay by bKa)
  - Draft (EN): Buy Fireflies.ai Pro (BDT 3190) or Business (BDT 4990) in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): Fireflies.ai Pro (৩১৯০ BDT) ও Business (৪৯৯০ BDT) বাংলাদেশে কিনুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Fireflies.ai?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Fireflies.ai এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does Fireflies.ai do, and which plans are available?
  - A (EN): It is a meeting assistant that joins your calls, records and transcribes them, then produces searchable notes and action items. It works with the common video-conferencing platforms. Two plans are listed: Pro at BDT 3190 and Business at BDT 4990.
  - Q (BN): Fireflies.ai কী করে এবং কোন কোন প্ল্যান আছে?
  - A (BN): এটি একটি মিটিং অ্যাসিস্ট্যান্ট, যা আপনার কল রেকর্ড ও ট্রান্সক্রাইব করে এবং সার্চযোগ্য নোট ও অ্যাকশন আইটেম তৈরি করে। সাধারণ ভিডিও কনফারেন্সিং প্ল্যাটফর্মে কাজ করে। দুটি প্ল্যান আছে: Pro ৩১৯০ BDT এবং Business ৪৯৯০ BDT।
- FAQ 3
  - Q (EN): What is the difference between the Pro and Business plans?
  - A (EN): TO-CONFIRM: the feature, limit and usage differences between Fireflies.ai Pro and Business are not in the page data.
  - Q (BN): Pro এবং Business প্ল্যানের মধ্যে পার্থক্য কী?
  - A (BN): TO-CONFIRM: Fireflies.ai Pro ও Business এর ফিচার, সীমা ও ব্যবহারের পার্থক্য পেজ ডেটায় নেই।
- Missing data: Feature and limit differences between Pro and Business (e.g. transcription minutes, storage, integrations); Subscription duration and renewal terms; Delivery or activation time after payment; Refund or replacement policy; Which video-conferencing platforms are supported; Supported languages for transcription, including Bangla; How access is delivered and what is needed from the buyer to set up the plan; Whether the price applies per user or per month; Official USD price comparison is in data (18 and 29) but display policy is unclear

## /product/fliki-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Fliki কিনুন ১৬৯০ টাকা থেকে। স্ক্রিপ্ট থেকে AI ভয়েসে ভিডিও ও সাবটাইটেল। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How do I pay for Fliki?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Fliki-র জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 2
  - Q (EN): What is Fliki used for?
  - A (EN): Fliki is a text-to-video and text-to-speech tool. It turns scripts, blog posts or ideas into narrated videos using AI voices, with stock media and subtitles. It is often used for social and faceless video content.
  - Q (BN): Fliki দিয়ে কী করা যায়?
  - A (BN): Fliki একটি টেক্সট-টু-ভিডিও ও টেক্সট-টু-স্পিচ টুল। এটি স্ক্রিপ্ট, ব্লগ বা আইডিয়া থেকে AI ভয়েসে ন্যারেটেড ভিডিও তৈরি করে, স্টক মিডিয়া ও সাবটাইটেলসহ। সোশ্যাল ও ফেসলেস ভিডিও কনটেন্টে এটি প্রায়ই ব্যবহৃত হয়।
- FAQ 3
  - Q (EN): What are the Fliki plans and prices in BDT?
  - A (EN): Fliki Basic is BDT 1690, Fliki Standard is BDT 4690 and Fliki Premium is BDT 14690. All three are personal access.
  - Q (BN): Fliki-র প্ল্যান ও দাম কত (BDT)?
  - A (BN): Fliki Basic ১৬৯০ টাকা (BDT 1690), Fliki Standard ৪৬৯০ টাকা (BDT 4690) এবং Fliki Premium ১৪৬৯০ টাকা (BDT 14690)। তিনটিই পার্সোনাল অ্যাক্সেস।
- Missing data: Billing period/duration of each plan (monthly, yearly, etc.); Differences between Basic, Standard and Premium (credits, video minutes, voices, export limits, watermark); Delivery time and how the subscription is delivered after payment; Refund or replacement policy; Whether the plan is on a new account or the buyer's own account; Supported languages and AI voices, including Bangla; Commercial use rights for generated videos; Support and renewal process

## /product/flowise-ai-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Flowise AI in Bangladesh: Starter BDT 5990, Pro BDT 11090. Pay with bKash, N)
  - Draft (EN): Buy Flowise AI in Bangladesh: Starter BDT 5990, Pro BDT 11090. Pay with bKash, Nagad, Rocket or bank transfer. No international card needed.
- Draft (BN): বাংলাদেশে Flowise AI কিনুন: Starter BDT 5990, Pro BDT 11090। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Flowise AI?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Flowise AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What is Flowise AI used for?
  - A (EN): Flowise is a drag-and-drop builder for LLM flows and agents. It is open-source with a hosted cloud option, and is commonly used to prototype chatbots and retrieval pipelines over private data.
  - Q (BN): Flowise AI কী কাজে ব্যবহার হয়?
  - A (BN): Flowise হলো LLM ফ্লো ও এজেন্ট তৈরির ড্র্যাগ-অ্যান্ড-ড্রপ বিল্ডার। এটি ওপেন-সোর্স, ক্লাউড অপশনসহ, এবং চ্যাটবট ও রিট্রিভাল পাইপলাইন প্রোটোটাইপ করতে ব্যবহৃত হয়।
- FAQ 3
  - Q (EN): What are the Flowise AI plans and prices?
  - A (EN): Flowise AI Starter is BDT 5990 and Flowise AI Pro is BDT 11090. Both are listed as personal access.
  - Q (BN): Flowise AI-এর কোন প্ল্যান কত টাকায় পাওয়া যায়?
  - A (BN): Flowise AI Starter BDT 5990 এবং Flowise AI Pro BDT 11090। দুটিই ব্যক্তিগত (personal) অ্যাক্সেস হিসেবে তালিকাভুক্ত।
- Missing data: Concrete differences between Starter and Pro (limits, features, usage allowances); Billing period / subscription duration for each tier; Delivery or activation time (to be confirmed before payment); Refund or replacement policy; Whether the plan is the hosted cloud service or something else, and what setup is included; How a buyer receives and starts using the plan after payment

## /product/gumloop-bangladesh

- English meta: **applied**
- Draft (BN): Gumloop Pro মাত্র ৬৩৯০ BDT। নো-কোড ওয়ার্কস্পেসে রিসার্চ ও কনটেন্টের কাজ অটোমেট করুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What is Gumloop Pro and what can I do with it?
  - A (EN): Gumloop Pro is a no-code workspace for building AI-powered automations on a visual canvas. You can chain together scraping, AI processing and delivery steps to automate research and content workflows.
  - Q (BN): Gumloop Pro কী এবং এটি দিয়ে কী করা যায়?
  - A (BN): Gumloop Pro একটি নো-কোড AI অটোমেশন ওয়ার্কস্পেস। ভিজ্যুয়াল ক্যানভাসে স্ক্র্যাপিং, AI প্রসেসিং ও ডেলিভারি ধাপ যুক্ত করে রিসার্চ ও কনটেন্টের কাজ স্বয়ংক্রিয় করা যায়।
- FAQ 2
  - Q (EN): How do I pay for Gumloop in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Gumloop-এর পেমেন্ট কীভাবে করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How much does Gumloop Pro cost, and is it a personal plan?
  - A (EN): Gumloop Pro is listed at BDT 6390. The access type is listed as personal.
  - Q (BN): Gumloop Pro-এর দাম কত, এবং এটি কি পার্সোনাল অ্যাক্সেস?
  - A (BN): Gumloop Pro-এর তালিকাভুক্ত দাম ৬৩৯০ BDT। অ্যাক্সেসের ধরন পার্সোনাল হিসেবে উল্লেখ আছে।
- Missing data: Subscription duration (monthly/yearly) covered by the BDT 6390 price; Delivery time and how the subscription is delivered after payment; Refund or replacement policy; Credit/usage limits included in Gumloop Pro; Whether the subscription is on the buyer's own account or a new account; Support availability after purchase; Whether the price includes any taxes or fees; Meaning of officialUSD 37 for display purposes (not used in copy to avoid comparison)

## /product/lindy-ai-bangladesh

- English meta: **applied**
- Draft (BN): Lindy AI Team ৫১৯০ BDT-তে: ইমেইল, শিডিউলিং ও লিড ফলো-আপ করার AI এজেন্ট বানান। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What is Lindy AI Team and what can it do?
  - A (EN): Lindy AI Team is an AI agent builder for business workflows. You can create assistants that handle email, scheduling, lead follow-up and other recurring tasks by connecting to the tools you already use.
  - Q (BN): Lindy AI Team কী এবং এটি দিয়ে কী করা যায়?
  - A (BN): Lindy AI Team হলো বিজনেস ওয়ার্কফ্লোর জন্য একটি AI এজেন্ট বিল্ডার। আপনি ইমেইল, শিডিউলিং, লিড ফলো-আপ ও অন্যান্য পুনরাবৃত্ত কাজ করার অ্যাসিস্ট্যান্ট বানাতে পারবেন, যা আপনার ব্যবহৃত টুলগুলোর সাথে যুক্ত হয়।
- FAQ 2
  - Q (EN): How do I pay for Lindy AI in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Lindy AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How much does Lindy AI Team cost?
  - A (EN): Lindy AI Team is listed at BDT 5190 on this page. Please check the billing period and any delivery details, which are confirmed before payment.
  - Q (BN): Lindy AI Team-এর দাম কত?
  - A (BN): এই পেজে Lindy AI Team-এর দাম ৫১৯০ BDT। বিলিং সময়কাল ও ডেলিভারি সংক্রান্ত তথ্য পেমেন্টের আগে নিশ্চিত করা হয়।
- Missing data: Billing period (monthly/yearly) for the BDT 5190 price; Delivery time and how the subscription is delivered/activated; Refund or replacement policy; Usage limits or credits included in the Team tier; Whether the plan is on the buyer's own email/account (accessType says 'personal' but setup steps are not described); Which tools/integrations Lindy connects to; Meaning of officialUSD 29.99 and whether it may be shown to buyers; Renewal and support details

## /product/lovable-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Lovable.dev কিনুন: Lite BDT 1290, Pro BDT 4290, Business BDT 8590। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How do I pay for Lovable.dev in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশ থেকে Lovable.dev-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What is Lovable.dev and what can I build with it?
  - A (EN): Lovable.dev is an AI app builder that turns a written description into a working web application with editable code. It is aimed at shipping functional prototypes and small products without a full development setup.
  - Q (BN): Lovable.dev কী এবং এটি দিয়ে কী বানানো যায়?
  - A (BN): Lovable.dev একটি AI অ্যাপ বিল্ডার, যা লেখা বর্ণনা থেকে কার্যকর ওয়েব অ্যাপ ও এডিটযোগ্য কোড তৈরি করে। দ্রুত প্রোটোটাইপ ও ছোট প্রোডাক্ট বানানোর জন্য এটি উপযোগী।
- FAQ 3
  - Q (EN): Which Lovable.dev plans are available and what do they cost?
  - A (EN): Three plans are listed: Lite at BDT 1290, Pro at BDT 4290 and Business at BDT 8590. All are listed as personal access.
  - Q (BN): Lovable.dev-এর কোন প্ল্যানগুলো পাওয়া যায় এবং দাম কত?
  - A (BN): তিনটি প্ল্যান তালিকাভুক্ত: Lite BDT 1290, Pro BDT 4290 এবং Business BDT 8590। সবগুলোই personal access হিসেবে তালিকাভুক্ত।
- Missing data: Billing period (monthly/yearly) for each price; Differences between Lite, Pro and Business (credits, message limits, features); Delivery time and how the subscription is delivered/activated; Refund or replacement policy; What 'personal' access means in practice for the buyer; Whether the official USD price may be shown on the page (officialUSD is in data but not used); Account/login and security handling details

## /product/meetgeek-bangladesh

- English meta: **applied**
- Draft (BN): MeetGeek Pro (2890 BDT) ও Business (4690 BDT) কিনুন। AI মিটিং রেকর্ডিং, ট্রান্সক্রিপশন ও সামারি। bKash, Nagad বা Rocket-এ পেমেন্ট করা যায়।
- FAQ 1
  - Q (EN): How do I pay for MeetGeek?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): MeetGeek-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 2
  - Q (EN): What does MeetGeek do, and what are the prices in BDT?
  - A (EN): MeetGeek is an automatic meeting recording, transcription and summary tool. It captures calls, generates notes and highlights, and can push summaries into your other work tools. MeetGeek Pro is 2890 BDT and MeetGeek Business is 4690 BDT.
  - Q (BN): MeetGeek কী করে এবং BDT-তে দাম কত?
  - A (BN): MeetGeek একটি স্বয়ংক্রিয় মিটিং রেকর্ডিং, ট্রান্সক্রিপশন ও সামারি টুল। এটি কল ক্যাপচার করে, নোট ও হাইলাইট তৈরি করে এবং সামারি অন্য কাজের টুলে পাঠাতে পারে। MeetGeek Pro-এর দাম 2890 BDT এবং MeetGeek Business-এর দাম 4690 BDT।
- FAQ 3
  - Q (EN): What is the difference between MeetGeek Pro and Business?
  - A (EN): TO-CONFIRM: feature and limit differences between the Pro and Business tiers (the data only lists prices, 2890 BDT and 4690 BDT, with identical descriptions).
  - Q (BN): MeetGeek Pro ও Business-এর মধ্যে পার্থক্য কী?
  - A (BN): TO-CONFIRM: Pro ও Business টিয়ারের ফিচার ও সীমার পার্থক্য (ডেটায় শুধু দাম আছে, বর্ণনা একই)।
- Missing data: Feature and limit differences between MeetGeek Pro and Business (recording hours, team seats, integrations); Subscription duration (monthly/yearly) covered by each price; Delivery time and activation process after payment; Refund or replacement policy; Which work tools summaries can be sent to; Whether access is on the buyer's own account or a new account (accessType says personal, but setup is not described); Supported meeting platforms and languages, including Bangla transcription

## /product/monica-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Monica Pro, Max or Ultra in Bangladesh from BDT 1990. Pay with bKash, Nagad,)
  - Draft (EN): Buy Monica Pro, Max or Ultra in Bangladesh from BDT 1990. Pay with bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): বাংলাদেশে Monica Pro, Max বা Ultra কিনুন ১৯৯০ টাকা থেকে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Monica in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Monica-র জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What can Monica do, and what does each plan cost?
  - A (EN): Monica is an all-in-one AI assistant that runs as a browser extension and app. It can summarise any page, translate, write and rewrite text, and chat with multiple AI models from one place without switching tabs. Prices: Monica Pro BDT 1990, Monica Max BDT 4290, Monica Ultra BDT 17090.
  - Q (BN): Monica দিয়ে কী করা যায়, আর প্রতিটি প্ল্যানের দাম কত?
  - A (BN): Monica একটি অল-ইন-ওয়ান AI অ্যাসিস্ট্যান্ট, যা ব্রাউজার এক্সটেনশন ও অ্যাপ হিসেবে চলে। এতে যেকোনো পেজ সামারি, অনুবাদ, লেখা ও রিরাইট এবং একাধিক AI মডেলের সাথে চ্যাট করা যায়, ট্যাব বদলাতে হয় না। দাম: Monica Pro ১৯৯০ টাকা (BDT 1990), Monica Max ৪২৯০ টাকা (BDT 4290), Monica Ultra ১৭০৯০ টাকা (BDT 17090)।
- FAQ 3
  - Q (EN): What is the difference between Monica Pro, Max and Ultra?
  - A (EN): TO-CONFIRM: the usage limits, features and model access that differ between Pro, Max and Ultra are not in the page data.
  - Q (BN): Monica Pro, Max ও Ultra-র মধ্যে পার্থক্য কী?
  - A (BN): TO-CONFIRM: Pro, Max ও Ultra-র মধ্যে ব্যবহারের সীমা, ফিচার ও মডেল অ্যাক্সেসের পার্থক্য পেজ ডেটায় নেই।
- Missing data: Feature and usage-limit differences between Pro, Max and Ultra; Which AI models are included in each tier; Subscription duration (monthly/yearly) for each price; Delivery time and how the subscription is delivered/activated; Refund or replacement policy; Whether the subscription is for a new account or an existing account; Number of devices allowed; Support contact and after-sales support details

## /product/notebooklm-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide))
  - Draft (EN): Get NotebookLM, Google's research assistant for your own documents, in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer; no intl card needed.
- Draft (BN): NotebookLM — আপনার ডকুমেন্টভিত্তিক Google রিসার্চ অ্যাসিস্ট্যান্ট। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How much does NotebookLM cost in Bangladesh?
  - A (EN): Plan pricing is set by the provider and changes periodically, so AI Premium Shop confirms the current price on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে NotebookLM-এর দাম কত?
  - A (BN): প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম না দিয়ে অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How do I pay for NotebookLM?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): NotebookLM-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। ইন্টারন্যাশনাল ক্রেডিট কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How is NotebookLM delivered?
  - A (EN): The delivery method and timeline are confirmed on WhatsApp when we quote the current price, since they depend on the plan and access model.
  - Q (BN): NotebookLM কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময় প্ল্যান এবং অ্যাক্সেস মডেলের উপর নির্ভর করে, তাই বর্তমান দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: Actual BDT price for any plan (only confirmed on WhatsApp); Specific paid plan names and their usage limits; Delivery method and timeline details; Refund or replacement policy; Subscription duration/renewal terms; Whether a free tier is usable without purchase and what the purchase adds in practice; Support/after-sales contact details beyond WhatsApp

## /product/relevance-ai-bangladesh

- English meta: **applied**
- Draft (BN): Relevance AI Pro BDT 4990: কোড ছাড়া AI এজেন্ট, মাসে ২,৫০০ Action। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What does the Relevance AI Pro plan include and what does it cost?
  - A (EN): Relevance AI Pro is listed at BDT 4990. It lets you build AI agents and tools without code, with 2,500 Actions a month, 2 Build Users and 1 Project. Features, limits and prices are set by Relevance AI and can change.
  - Q (BN): Relevance AI Pro প্ল্যানে কী কী আছে এবং দাম কত?
  - A (BN): Relevance AI Pro-এর দাম BDT 4990। এতে কোড ছাড়া AI এজেন্ট ও টুল তৈরি করা যায়; মাসে ২,৫০০ Action, ২ জন Build User ও ১টি Project আছে। ফিচার, লিমিট ও দাম Relevance AI নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- FAQ 2
  - Q (EN): How can I pay for Relevance AI Pro in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): বাংলাদেশে Relevance AI Pro-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক কার্ডের দরকার নেই।
- FAQ 3
  - Q (EN): How long does delivery take for Relevance AI Pro?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Relevance AI Pro পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডার সেটআপের সময় আলাদা হয়।
- Missing data: Refund or cancellation policy; Actual delivery timeframe (only 'confirmed on WhatsApp' is given); Prices for other Relevance AI plans besides Pro (the All Plans entry gives no price); What happens after the monthly Actions limit is reached; Whether the BDT price covers a single month or another billing period; Renewal and support process after purchase

## /product/stack-ai-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide))
  - Draft (EN): Buy Stack AI in Bangladesh: a no-code builder for AI apps and internal assistants. Pay by bKash, Nagad, Rocket or bank transfer, no intl card needed.
- Draft (BN): Stack AI বাংলাদেশে কিনুন: AI অ্যাপ ও ইন্টারনাল অ্যাসিস্ট্যান্ট তৈরির নো-কোড বিল্ডার। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How much does Stack AI cost in Bangladesh?
  - A (EN): Plan pricing for Stack AI is set by the provider and changes periodically, so we confirm the current price on WhatsApp before you order rather than publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে Stack AI-এর দাম কত?
  - A (BN): Stack AI-এর প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং মাঝে মাঝে পরিবর্তিত হয়। তাই পুরোনো হয়ে যেতে পারে এমন দাম প্রকাশ না করে, অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How do I pay for Stack AI?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Stack AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How is Stack AI delivered?
  - A (EN): The delivery method and timeline depend on the plan and access model, and are confirmed on WhatsApp when we quote the current price.
  - Q (BN): Stack AI কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময় প্ল্যান এবং অ্যাক্সেস মডেলের ওপর নির্ভর করে। বর্তমান দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: Actual plan names, tiers and prices (data only says All Plans and price is quoted on WhatsApp); Delivery method and timeline (confirmed only on WhatsApp); Refund or replacement policy; Plan limits (e.g. usage, workflows, seats) and feature differences between plans; Which data sources and document types can be connected; Whether personal access can be used for teams or commercial use; Subscription duration and renewal terms; Support or after-sales help available

## /product/you-bangladesh

- English meta: **applied**
- Draft (BN): সোর্সসহ উত্তর দেয় এমন AI সার্চ ও রিসার্চ অ্যাসিস্ট্যান্ট You.com নিন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট; দাম WhatsApp-এ জানানো হয়।
- FAQ 1
  - Q (EN): How much does You.com cost in Bangladesh?
  - A (EN): Plan pricing for You.com is set by the provider and changes periodically, so the current price is confirmed on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে You.com-এর দাম কত?
  - A (BN): You.com-এর প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম প্রকাশ না করে অর্ডারের আগে WhatsApp-এ বর্তমান দাম জানানো হয়।
- FAQ 2
  - Q (EN): How do I pay for You.com?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): You.com-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How is You.com delivered?
  - A (EN): The delivery method and timeline are confirmed on WhatsApp when the current price is quoted, since they depend on the plan and access model.
  - Q (BN): You.com কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময় প্ল্যান এবং অ্যাক্সেস মডেলের উপর নির্ভর করে, তাই বর্তমান দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: Current BDT price for each You.com plan (none in data); Which You.com plans or tiers are offered (data only says All Plans); Plan duration or billing period; Specific usage limits or features per plan; Which underlying models can be switched between; Refund or replacement policy; Actual delivery timeline

## /product/aiva-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy AIVA AI music composition in Bangladesh: Standard BDT 2990, Pro BDT 9090. Pa)
  - Draft (EN): Buy AIVA AI music composition in Bangladesh: Standard BDT 2990, Pro BDT 9090. Pay by bKash, Nagad, Rocket or bank transfer, no international card.
- Draft (BN): বাংলাদেশে AIVA AI মিউজিক কম্পোজিশন: Standard ৳2990, Pro ৳9090। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for AIVA?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): AIVA-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What is AIVA used for?
  - A (EN): AIVA is an AI music composition tool focused on soundtrack and score generation. You can create original instrumental pieces in a chosen style and edit the composition. It has licensing tiers for commercial use.
  - Q (BN): AIVA দিয়ে কী করা যায়?
  - A (BN): AIVA হলো সাউন্ডট্র্যাক ও স্কোর তৈরির জন্য একটি AI মিউজিক কম্পোজিশন টুল। নির্দিষ্ট স্টাইলে অরিজিনাল ইনস্ট্রুমেন্টাল তৈরি ও কম্পোজিশন এডিট করা যায়। বাণিজ্যিক ব্যবহারের জন্য লাইসেন্সিং টিয়ার আছে।
- FAQ 3
  - Q (EN): What plans are available and how much do they cost?
  - A (EN): AIVA Standard costs BDT 2990 and AIVA Pro costs BDT 9090. Both are personal access.
  - Q (BN): কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): AIVA Standard-এর দাম BDT 2990 এবং AIVA Pro-এর দাম BDT 9090। দুটিই personal access।
- Missing data: Billing period/duration of each plan (monthly, yearly, etc.); Differences between Standard and Pro (limits, downloads, features); Which licensing tier applies to each plan and what commercial use is allowed; Delivery time and how the plan is delivered after payment; Refund or replacement policy; Whether the subscription is a new account or an upgrade of an existing one; Support availability after purchase

## /product/beautiful-bangladesh

- English meta: **applied**
- Draft (BN): Beautiful.ai Pro মাত্র ৭৬৯০ টাকায়। AI প্রেজেন্টেশন বিল্ডার, ডিজাইন রুল নিজে প্রয়োগ করে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What is Beautiful.ai Pro and who is it for?
  - A (EN): Beautiful.ai Pro is an AI presentation builder that applies design rules automatically as you add content, so slides stay visually consistent without manual layout work. It is aimed at business decks and pitches.
  - Q (BN): Beautiful.ai Pro কী এবং এটি কাদের জন্য?
  - A (BN): Beautiful.ai Pro একটি AI প্রেজেন্টেশন বিল্ডার। কনটেন্ট যোগ করার সাথে সাথে এটি ডিজাইন রুল প্রয়োগ করে, ফলে ম্যানুয়াল লেআউট ছাড়াই স্লাইড সুসংগত থাকে। এটি বিজনেস ডেক ও পিচের জন্য উপযোগী।
- FAQ 2
  - Q (EN): How do I pay for Beautiful.ai in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Beautiful.ai-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How much does Beautiful.ai Pro cost and is it a personal plan?
  - A (EN): Beautiful.ai Pro is listed at BDT 7690 and the access type is personal.
  - Q (BN): Beautiful.ai Pro-এর দাম কত এবং এটি কি পার্সোনাল প্ল্যান?
  - A (BN): Beautiful.ai Pro-এর তালিকাভুক্ত দাম ৭৬৯০ টাকা (BDT 7690) এবং অ্যাক্সেসের ধরন পার্সোনাল।
- Missing data: Subscription duration (monthly/yearly/other) covered by the BDT 7690 price; Delivery time and how access is delivered after payment; Refund or replacement policy; Specific Pro features and limits (number of slides, exports, collaboration); Whether the price includes any taxes or fees; How to contact support after purchase; Whether the account is on the buyer's own email or a new account is created

## /product/captions-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Captions Max (BDT 4290) or Frontier (BDT 11990) in Bangladesh. Pay via bKash)
  - Draft (EN): Buy Captions Max (BDT 4290) or Frontier (BDT 11990) in Bangladesh. Pay via bKash, Nagad, Rocket or bank transfer. No international card needed.
- Draft (BN): Captions Max (4290 টাকা) ও Frontier (11990 টাকা) কিনুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Captions?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Captions-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 2
  - Q (EN): What is Captions used for?
  - A (EN): Captions is an AI video editing app built for talking-head content. It offers automatic subtitles, eye-contact correction, dubbing and editing, aimed at creators producing short-form social video.
  - Q (BN): Captions কী কাজে ব্যবহার করা হয়?
  - A (BN): Captions টকিং-হেড কনটেন্টের জন্য একটি AI ভিডিও এডিটিং অ্যাপ। এতে অটোমেটিক সাবটাইটেল, আই-কন্টাক্ট কারেকশন, ডাবিং ও এডিটিং আছে, যা শর্ট-ফর্ম সোশ্যাল ভিডিও নির্মাতাদের জন্য তৈরি।
- FAQ 3
  - Q (EN): Which Captions plans are available and what do they cost?
  - A (EN): Two plans are listed: Captions Max at BDT 4290 and Captions Frontier at BDT 11990. Both are personal access.
  - Q (BN): Captions-এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): দুটি প্ল্যান আছে: Captions Max ৪২৯০ টাকা (BDT 4290) এবং Captions Frontier ১১৯৯০ টাকা (BDT 11990)। দুটিই পার্সোনাল অ্যাক্সেস।
- Missing data: Differences in features, limits or usage allowances between Captions Max and Captions Frontier; Subscription duration/billing period for each plan; Delivery time and how the plan is delivered after payment; Refund or replacement policy; Whether the plan is a new account or an upgrade of the buyer's existing account; Export quality, watermark and language/dubbing limits per tier; Support channel and after-sales help

## /product/consensus-bangladesh

- English meta: **applied**
- Draft (BN): পিয়ার-রিভিউড গবেষণাপত্রে সাইটেশনসহ Consensus AI সার্চ। Pro ৳3490, Deep ৳11090। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What is Consensus and what is it used for?
  - A (EN): Consensus is an AI search engine over peer-reviewed research papers. You ask a question and get findings drawn from published studies with citations. It is built for literature review and evidence-checking rather than general web search.
  - Q (BN): Consensus কী এবং কীসের জন্য ব্যবহার হয়?
  - A (BN): Consensus হলো পিয়ার-রিভিউড গবেষণাপত্রের উপর একটি AI সার্চ ইঞ্জিন। প্রশ্ন করলে প্রকাশিত গবেষণা থেকে সাইটেশনসহ উত্তর পাওয়া যায়। এটি লিটারেচার রিভিউ ও প্রমাণ যাচাইয়ের জন্য তৈরি, সাধারণ ওয়েব সার্চের জন্য নয়।
- FAQ 2
  - Q (EN): How much do Consensus Pro and Consensus Deep cost?
  - A (EN): Consensus Pro is BDT 3490 and Consensus Deep is BDT 11090. Both are personal access plans.
  - Q (BN): Consensus Pro ও Consensus Deep-এর দাম কত?
  - A (BN): Consensus Pro-এর দাম BDT 3490 এবং Consensus Deep-এর দাম BDT 11090। দুটিই personal access প্ল্যান।
- FAQ 3
  - Q (EN): How do I pay for Consensus without an international credit card?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): আন্তর্জাতিক ক্রেডিট কার্ড ছাড়া Consensus-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- Missing data: Feature and usage-limit differences between Consensus Pro and Consensus Deep (what the extra cost buys); Subscription duration/billing period for each price; Delivery time and how the plan is delivered after payment; Refund or replacement policy; What happens at renewal or expiry; Whether the prices are per month or one-time; Note: officialUSD values exist in data but were intentionally not used to avoid price comparison

## /product/d-id-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy D-ID talking-avatar plans in Bangladesh from BDT 1390. Pay by bKash, Nagad, )
  - Draft (EN): Buy D-ID talking-avatar plans in Bangladesh from BDT 1390. Pay by bKash, Nagad, Rocket or bank transfer; no international card needed.
- Draft (BN): বাংলাদেশে D-ID টকিং-অ্যাভাটার প্ল্যান BDT 1390 থেকে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for D-ID in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশ থেকে D-ID এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does D-ID do?
  - A (EN): D-ID is a talking-avatar platform that animates a photo or digital human to speak your script, with support for multiple languages. It is used for presenter-style videos without filming.
  - Q (BN): D-ID দিয়ে কী করা যায়?
  - A (BN): D-ID একটি টকিং-অ্যাভাটার প্ল্যাটফর্ম। এটি ছবি বা ডিজিটাল হিউম্যানকে আপনার স্ক্রিপ্ট বলাতে পারে, একাধিক ভাষায়। ক্যামেরা ছাড়াই প্রেজেন্টার ভিডিও বানানো যায়।
- FAQ 3
  - Q (EN): Which D-ID plans are available and what do they cost?
  - A (EN): Three plans are listed: D-ID Lite at BDT 1390, D-ID Pro at BDT 4990 and D-ID Advanced at BDT 33490. All three are listed as personal access.
  - Q (BN): D-ID এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): তিনটি প্ল্যান তালিকাভুক্ত: D-ID Lite BDT 1390, D-ID Pro BDT 4990 এবং D-ID Advanced BDT 33490। তিনটিই personal অ্যাক্সেস হিসেবে তালিকাভুক্ত।
- Missing data: What each tier includes (credits, video minutes, resolution, watermark, features); Billing period or plan duration; Delivery or activation time and how access is delivered; Refund or replacement policy; List of supported languages; Commercial-use rights for videos; Which tier suits which type of buyer

## /product/devin-cognition-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Devin Pro (BDT 3490) or Devin Max (BDT 34190) in Bangladesh. Pay with bKash,)
  - Draft (EN): Buy Devin Pro (BDT 3490) or Devin Max (BDT 34190) in Bangladesh. Pay with bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): Devin Pro (৩৪৯০ টাকা) বা Devin Max (৩৪১৯০ টাকা) কিনুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Devin (Cognition) in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Devin (Cognition)-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What does Devin do, and what are the Pro and Max prices?
  - A (EN): Devin is an autonomous AI software engineer from Cognition: it takes a task, plans it, writes and tests code, and iterates in its own environment. Devin Pro is BDT 3490 and Devin Max is BDT 34190. Both are personal access.
  - Q (BN): Devin কী কাজ করে, আর Pro ও Max-এর দাম কত?
  - A (BN): Devin হলো Cognition-এর অটোনমাস AI সফটওয়্যার ইঞ্জিনিয়ার: কাজ নিয়ে পরিকল্পনা করে, কোড লেখে ও টেস্ট করে এবং নিজের এনভায়রনমেন্টে কাজ করে। Devin Pro ৩৪৯০ BDT এবং Devin Max ৩৪১৯০ BDT। দুটিই personal access।
- FAQ 3
  - Q (EN): What is the difference between Devin Pro and Devin Max?
  - A (EN): TO-CONFIRM: usage limits, included features and the practical difference between the Pro and Max tiers. PAGE_DATA only shows the prices (BDT 3490 and BDT 34190).
  - Q (BN): Devin Pro আর Devin Max-এর মধ্যে পার্থক্য কী?
  - A (BN): TO-CONFIRM: Pro ও Max টিয়ারের ব্যবহারের সীমা, অন্তর্ভুক্ত ফিচার ও বাস্তব পার্থক্য। PAGE_DATA-তে শুধু দাম (৩৪৯০ BDT ও ৩৪১৯০ BDT) আছে।
- Missing data: Differences in usage limits and features between Devin Pro and Devin Max; Subscription duration or billing period for each plan; Delivery time and activation process after payment; Refund or replacement policy; Whether the subscription is on the buyer's own account or a new account, and what the buyer needs to provide; Support or after-sales contact details; Relation of officialUSD (20 and 200) to the BDT price; this was not used on the page

## /product/genspark-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Genspark Plus (BDT 4290) or Pro (BDT 42690) in Bangladesh. Pay with bKash, N)
  - Draft (EN): Buy Genspark Plus (BDT 4290) or Pro (BDT 42690) in Bangladesh. Pay with bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): Genspark Plus (৳4290) বা Pro (৳42690) কিনুন বাংলাদেশে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Genspark in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Genspark-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What does Genspark do, and which plans are available?
  - A (EN): Genspark is an AI agent and search assistant that runs multi-step research tasks and compiles the results into structured pages rather than returning a list of links. Two plans are listed: Genspark Plus at BDT 4290 and Genspark Pro at BDT 42690. Both are personal access.
  - Q (BN): Genspark কী করে এবং কোন কোন প্ল্যান আছে?
  - A (BN): Genspark একটি AI এজেন্ট ও সার্চ অ্যাসিস্ট্যান্ট, যা মাল্টি-স্টেপ রিসার্চ চালিয়ে ফলাফল গুছিয়ে উপস্থাপন করে, শুধু লিংকের তালিকা দেয় না। দুটি প্ল্যান আছে: Genspark Plus ৳4290 এবং Genspark Pro ৳42690। দুটিই personal অ্যাক্সেস।
- FAQ 3
  - Q (EN): What is the difference between Genspark Plus and Genspark Pro?
  - A (EN): TO-CONFIRM: usage limits, features and credits that differ between Plus and Pro are not in the data. Only the prices (BDT 4290 and BDT 42690) and tier names are listed.
  - Q (BN): Genspark Plus ও Genspark Pro-এর মধ্যে পার্থক্য কী?
  - A (BN): TO-CONFIRM: Plus ও Pro-এর মধ্যে ব্যবহারের সীমা, ফিচার ও ক্রেডিটের পার্থক্য ডেটায় নেই। শুধু দাম (৳4290 ও ৳42690) এবং টিয়ারের নাম দেওয়া আছে।
- Missing data: Feature, usage-limit and credit differences between Genspark Plus and Pro; Subscription duration or billing period (monthly/yearly) for each price; Delivery or activation time and process after payment; Refund or replacement policy; Whether activation is on the buyer's own account or a new account (accessType only says personal); Support channel and after-sales support details; Reason for the large price gap between Plus and Pro; Any relation of officialUSD values to BDT pricing, not to be shown unless approved

## /product/hailuo-ai-minimax-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Hailuo AI (MiniMax) video generation in Bangladesh from BDT 2690. Pay by bKa)
  - Draft (EN): Buy Hailuo AI (MiniMax) video generation in Bangladesh from BDT 2690. Pay by bKash, Nagad, Rocket or bank transfer; no international card needed.
- Draft (BN): Hailuo AI (MiniMax) দিয়ে টেক্সট বা ছবি থেকে ভিডিও ক্লিপ বানান। BDT 2690 থেকে শুরু; bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How do I pay for Hailuo AI (MiniMax)?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Hailuo AI (MiniMax)-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো ইন্টারন্যাশনাল ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What can I create with Hailuo AI (MiniMax), and which plans are available?
  - A (EN): Hailuo AI (MiniMax) is MiniMax's video generation model. It creates short video clips from text prompts or a starting image, on credit-based plans. Available tiers: Standard at BDT 2690, Pro at BDT 9390 and Master at BDT 20490.
  - Q (BN): Hailuo AI (MiniMax) দিয়ে কী বানানো যায়, আর কোন প্ল্যানগুলো আছে?
  - A (BN): Hailuo AI (MiniMax) হলো MiniMax-এর ভিডিও জেনারেশন মডেল। এটি টেক্সট প্রম্পট বা ছবি থেকে ছোট ভিডিও ক্লিপ তৈরি করে, ক্রেডিট-ভিত্তিক প্ল্যানে। টিয়ার: Standard BDT 2690, Pro BDT 9390 এবং Master BDT 20490।
- FAQ 3
  - Q (EN): Is this a personal plan?
  - A (EN): Yes, all three tiers (Standard, Pro and Master) are listed with a personal access type.
  - Q (BN): এটা কি পার্সোনাল প্ল্যান?
  - A (BN): হ্যাঁ, Standard, Pro ও Master তিনটি টিয়ারই পার্সোনাল অ্যাক্সেস টাইপ হিসেবে তালিকাভুক্ত।
- Missing data: Credits included in each tier (Standard, Pro, Master); Plan duration or validity period; Delivery or activation time; Refund or replacement policy; Video length, resolution and other output limits per tier; Differences in features between Standard, Pro and Master; How the order is fulfilled after payment; Whether commercial use of generated videos is allowed

## /product/jetbrains-ai-assistant-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Get JetBrains AI Pro (BDT 1990) or AI Ultimate (BDT 5190) in Bangladesh. Pay by )
  - Draft (EN): Get JetBrains AI Pro (BDT 1990) or AI Ultimate (BDT 5190) in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): JetBrains AI Pro (BDT 1990) ও AI Ultimate (BDT 5190) বাংলাদেশে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for JetBrains AI Assistant?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): JetBrains AI Assistant-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যাবে। আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does JetBrains AI Assistant do inside the IDE?
  - A (EN): It is an AI assistant built into JetBrains IDEs (IntelliJ, PyCharm, WebStorm and others). It offers code completion, explanation, refactoring and commit-message generation inside the editor you already use.
  - Q (BN): IDE-র ভেতরে JetBrains AI Assistant কী কাজ করে?
  - A (BN): এটি JetBrains IDE-তে (IntelliJ, PyCharm, WebStorm ও অন্যান্য) বিল্ট-ইন AI অ্যাসিস্ট্যান্ট। আপনার ব্যবহৃত এডিটরের ভেতরেই কোড কমপ্লিশন, ব্যাখ্যা, রিফ্যাক্টরিং ও কমিট মেসেজ তৈরি করে।
- FAQ 3
  - Q (EN): What are the prices of JetBrains AI Pro and AI Ultimate?
  - A (EN): JetBrains AI Pro is BDT 1990 and JetBrains AI Ultimate is BDT 5190. Both are listed as personal access.
  - Q (BN): JetBrains AI Pro ও AI Ultimate-এর দাম কত?
  - A (BN): JetBrains AI Pro-এর দাম BDT 1990 এবং JetBrains AI Ultimate-এর দাম BDT 5190। দুটিই ব্যক্তিগত (personal) অ্যাক্সেস হিসেবে তালিকাভুক্ত।
- Missing data: Subscription duration/billing period for each plan (monthly, yearly, etc.); Delivery time and how the plan is activated after payment; Refund or replacement policy; Usage limits/quota differences between AI Pro and AI Ultimate; Whether a separate JetBrains IDE licence is needed; Which JetBrains IDEs are fully supported (list says 'and others'); Whether the personal access is on the buyer's own JetBrains account or a new one; Meaning of officialUSD (10 and 30) and whether it may be shown publicly

## /product/pixverse-bangladesh

- English meta: **applied**
- Draft (BN): PixVerse AI ভিডিও জেনারেটর বাংলাদেশে কিনুন। Standard BDT 1990 থেকে শুরু। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): How do I pay for PixVerse?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): PixVerse-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What is PixVerse and what can it do?
  - A (EN): PixVerse is an AI video generator for short-form content. It offers text-to-video and image-to-video with motion and style controls, and is commonly used for social clips and effects-driven videos.
  - Q (BN): PixVerse কী এবং এটি দিয়ে কী করা যায়?
  - A (BN): PixVerse শর্ট-ফর্ম কনটেন্টের জন্য একটি AI ভিডিও জেনারেটর। এতে টেক্সট ও ছবি থেকে ভিডিও তৈরি করা যায়, সাথে মোশন ও স্টাইল কন্ট্রোল আছে। সোশ্যাল ক্লিপ ও ইফেক্ট-নির্ভর ভিডিওতে এটি বেশি ব্যবহৃত হয়।
- FAQ 3
  - Q (EN): How much do the PixVerse plans cost in BDT?
  - A (EN): PixVerse Standard is BDT 1990, PixVerse Pro is BDT 5190 and PixVerse Premium is BDT 10290.
  - Q (BN): PixVerse প্ল্যানগুলোর দাম টাকায় কত?
  - A (BN): PixVerse Standard BDT 1990, PixVerse Pro BDT 5190 এবং PixVerse Premium BDT 10290।
- Missing data: What each tier (Standard, Pro, Premium) actually includes: credits, generation limits, resolution, video length, watermark; Subscription duration/billing period for each plan; Delivery time and how the plan is delivered after payment; Refund or replacement policy; Whether plans can be renewed or upgraded; Whether the account is created on the buyer's own email (access type is only listed as 'personal')

## /product/poe-bangladesh

- English meta: **applied**
- Draft (BN): Poe বাংলাদেশে ১২৯০ টাকা (BDT 1290) থেকে। এক সাবস্ক্রিপশনে একাধিক চ্যাট ও ইমেজ মডেল। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How can I pay for Poe in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Poe-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What Poe plans are available and what do they cost?
  - A (EN): Three plans are listed: Poe 10K points/day at BDT 1290, Poe 660K points/month at BDT 3490, and Poe 1.65M points/month at BDT 8590. All are personal access.
  - Q (BN): Poe-এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): তিনটি প্ল্যান আছে: Poe 10K points/day BDT 1290, Poe 660K points/month BDT 3490 এবং Poe 1.65M points/month BDT 8590। সবগুলো personal access।
- FAQ 3
  - Q (EN): What is Poe and what can I use it for?
  - A (EN): Poe is Quora's multi-model AI app. One paid subscription gives access to many leading chat and image models, so you don't need to subscribe to each provider separately. It is useful for comparing model outputs side by side.
  - Q (BN): Poe কী এবং এটি দিয়ে কী করা যায়?
  - A (BN): Poe হলো Quora-এর মাল্টি-মডেল AI অ্যাপ। একটি পেইড সাবস্ক্রিপশনে একাধিক শীর্ষ চ্যাট ও ইমেজ মডেল ব্যবহার করা যায়, আলাদা আলাদা সাবস্ক্রিপশন লাগে না। মডেলের আউটপুট পাশাপাশি তুলনা করতে এটি কাজে লাগে।
- Missing data: Delivery time and how the subscription is delivered/activated after payment; Refund or replacement policy; Subscription duration/validity for the 10K points/day plan (daily points, but billing period not stated); Which specific models are included and how many points each model or message uses; Whether points roll over or reset; Whether the account is new or the buyer's existing account; Customer support contact/hours; Whether the officialUSD prices (4.99, 19.99, 49.99) may be shown on the page

## /product/soundraw-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Soundraw কিনুন: ভিডিওর জন্য রয়্যালটি-ফ্রি AI মিউজিক। Creator প্ল্যান ১৯৯০ টাকা। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How can I pay for Soundraw in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশ থেকে Soundraw-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 2
  - Q (EN): What plans and prices are available for Soundraw?
  - A (EN): There are three plans: Soundraw Creator at BDT 1990, Soundraw Artist Starter at BDT 3490, and Soundraw Artist Pro at BDT 5190. All are personal access.
  - Q (BN): Soundraw-এর কী কী প্ল্যান ও দাম আছে?
  - A (BN): তিনটি প্ল্যান আছে: Soundraw Creator ১৯৯০ টাকা (BDT 1990), Soundraw Artist Starter ৩৪৯০ টাকা (BDT 3490) এবং Soundraw Artist Pro ৫১৯০ টাকা (BDT 5190)। সবগুলোই ব্যক্তিগত (personal) অ্যাক্সেস।
- FAQ 3
  - Q (EN): What can I do with Soundraw?
  - A (EN): Soundraw is an AI music generator for creators. You choose mood, genre and length to produce royalty-free background tracks, then customise the arrangement. It is aimed at video and social content soundtracks.
  - Q (BN): Soundraw দিয়ে কী করা যায়?
  - A (BN): Soundraw ক্রিয়েটরদের জন্য একটি AI মিউজিক জেনারেটর। মুড, জঁর ও দৈর্ঘ্য বেছে রয়্যালটি-ফ্রি ব্যাকগ্রাউন্ড ট্র্যাক তৈরি ও অ্যারেঞ্জমেন্ট কাস্টমাইজ করা যায়। এটি ভিডিও ও সোশ্যাল কনটেন্টের সাউন্ডট্র্যাকের জন্য।
- Missing data: Differences between Creator, Artist Starter and Artist Pro (download limits, license scope, commercial use rules); Subscription duration/billing period for the listed prices; Delivery time and how the plan is delivered after payment; Refund or replacement policy; Whether royalty-free tracks can be used on monetised YouTube or client projects; Whether the plan is activated on the buyer's own account or a new account; Support/contact method after purchase

## /product/sourcegraph-cody-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Sourcegraph Cody নিন: পুরো রিপোজিটরির কনটেক্সটসহ AI কোডিং অ্যাসিস্ট্যান্ট। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How much does Sourcegraph Cody cost in Bangladesh?
  - A (EN): Plan pricing is set by the provider and changes periodically, so we confirm the current price on WhatsApp before you order rather than publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে Sourcegraph Cody-এর দাম কত?
  - A (BN): প্ল্যানের মূল্য প্রদানকারী প্রতিষ্ঠান নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম প্রকাশ না করে অর্ডারের আগে WhatsApp-এ বর্তমান দাম জানিয়ে দেওয়া হয়।
- FAQ 2
  - Q (EN): How do I pay for Sourcegraph Cody?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Sourcegraph Cody-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 3
  - Q (EN): How is Sourcegraph Cody delivered?
  - A (EN): The delivery method and timeline are confirmed on WhatsApp when we quote the current price, since they depend on the plan and access model.
  - Q (BN): Sourcegraph Cody কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): বর্তমান দাম জানানোর সময় WhatsApp-এ ডেলিভারির পদ্ধতি ও সময় নিশ্চিত করা হয়, কারণ এটি প্ল্যান ও অ্যাক্সেস মডেলের ওপর নির্ভর করে।
- Missing data: Current BDT price per plan (deliberately not published; confirmed on WhatsApp); Which plans/tiers are actually offered (data only says 'All Plans'); Supported IDEs/editors and languages; Usage limits or included features per plan; Refund or replacement policy; Actual delivery method and timeline; Whether access is on the buyer's own email/account (accessType is 'personal' but not explained)

## /product/tabnine-bangladesh

- English meta: **applied**
- Draft (BN): আপাতত Tabnine-এর অর্ডার নেওয়া হচ্ছে না। AI কোডিং অ্যাসিস্ট্যান্টের চালু বিকল্প জানতে WhatsApp-এ মেসেজ করুন, আমরা সাজেস্ট করব।
- FAQ 1
  - Q (EN): Can I buy Tabnine from AI Premium Shop right now?
  - A (EN): No. We are not taking Tabnine orders at the moment.
  - Q (BN): আমি কি এখন AI Premium Shop থেকে Tabnine কিনতে পারব?
  - A (BN): না, আপাতত Tabnine-এর অর্ডার নেওয়া হচ্ছে না।
- FAQ 2
  - Q (EN): Why are Tabnine orders paused?
  - A (EN): Tabnine no longer shows individual plans: its pricing page now redirects to Tricentis. Because of this, we are not taking Tabnine orders at the moment.
  - Q (BN): Tabnine-এর অর্ডার কেন বন্ধ আছে?
  - A (BN): Tabnine-এর pricing পেজ এখন Tricentis-এ চলে যায় এবং আলাদা ব্যক্তিগত প্ল্যান দেখায় না। তাই আপাতত Tabnine-এর অর্ডার নেওয়া হচ্ছে না।
- FAQ 3
  - Q (EN): I need an AI coding assistant. What should I do?
  - A (EN): Message us on WhatsApp and we will suggest an AI coding assistant that is currently available.
  - Q (BN): আমার একটি AI কোডিং অ্যাসিস্ট্যান্ট দরকার। কী করব?
  - A (BN): WhatsApp-এ আমাদের মেসেজ করুন। বর্তমানে চালু আছে এমন একটি AI কোডিং অ্যাসিস্ট্যান্ট আমরা সাজেস্ট করব।
- Missing data: WhatsApp number or link for the page; Which alternative coding assistants are currently available and their BDT prices; Whether and when Tabnine orders may resume; Whether the page should stay indexed or be redirected/noindexed while Tabnine is unavailable; Pricing, plan details and delivery/refund terms for any replacement product

## /product/tavus-bangladesh

- English meta: **not applied** (validator: payment method outside the approved list in: Buy Tavus Starter in Bangladesh for 3790 BDT. Pay via bKash, Nagad, Rocket or ba)
  - Draft (EN): Buy Tavus Starter in Bangladesh for 3790 BDT. Pay via bKash, Nagad, Rocket or bank transfer, no international credit card needed.
- Draft (BN): বাংলাদেশে Tavus Starter কিনুন 3790 BDT-তে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Tavus?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Tavus-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What is Tavus Starter used for?
  - A (EN): Tavus Starter is an AI video platform for personalized and conversational video. It generates a digital replica that can address individual recipients or hold real-time video conversations. It is primarily an API/business product.
  - Q (BN): Tavus Starter কী কাজে ব্যবহার হয়?
  - A (BN): Tavus Starter পার্সোনালাইজড ও কথোপকথনমূলক ভিডিওর জন্য একটি AI প্ল্যাটফর্ম। এটি ডিজিটাল রেপ্লিকা তৈরি করে, যা ব্যক্তিভিত্তিক ভিডিও বা রিয়েল-টাইম কথোপকথন চালাতে পারে। এটি মূলত একটি API/বিজনেস প্রোডাক্ট।
- FAQ 3
  - Q (EN): How much does Tavus Starter cost in Bangladesh?
  - A (EN): Tavus Starter is listed at 3790 BDT with personal access.
  - Q (BN): বাংলাদেশে Tavus Starter-এর দাম কত?
  - A (BN): Tavus Starter-এর দাম 3790 BDT, পার্সোনাল অ্যাক্সেসসহ।
- Missing data: Billing period/duration covered by the 3790 BDT price; What Tavus Starter includes (video minutes, replica count, API limits, usage caps); Delivery/activation time and process; Refund or replacement policy; Support details after purchase; Whether the personal access suits business/API use in practice; Whether the 3790 BDT price is per month or one-time

## /product/vidu-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide))
  - Draft (EN): Buy Vidu AI video generation in Bangladesh. Standard BDT 1990, Premium BDT 7390. Pay with bKash, Nagad, Rocket or bank transfer; no intl card needed.
- Draft (BN): বাংলাদেশে Vidu AI ভিডিও জেনারেশন কিনুন। Standard ১৯৯০ টাকা, Premium ৭৩৯০ টাকা। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Vidu in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Vidu-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What are the Vidu plans and their prices?
  - A (EN): Two options are listed: Vidu Standard at BDT 1990 and Vidu Premium at BDT 7390. Both are personal access.
  - Q (BN): Vidu-এর কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): দুটি অপশন আছে: Vidu Standard ১৯৯০ টাকা (BDT 1990) এবং Vidu Premium ৭৩৯০ টাকা (BDT 7390)। দুটোই ব্যক্তিগত (personal) অ্যাক্সেস।
- FAQ 3
  - Q (EN): What can Vidu do?
  - A (EN): Vidu is a video generation model from ShengShu Technology. It offers text-to-video and reference-based generation with character consistency features, aimed at short narrative and promotional clips.
  - Q (BN): Vidu দিয়ে কী করা যায়?
  - A (BN): Vidu হলো ShengShu Technology-র ভিডিও জেনারেশন মডেল। এতে টেক্সট থেকে ভিডিও ও রেফারেন্স-ভিত্তিক জেনারেশন এবং ক্যারেক্টার কনসিসটেন্সি ফিচার আছে, যা ছোট নarrative ও প্রচারমূলক ক্লিপের জন্য।
- Missing data: Differences between Standard and Premium (credits, video length, resolution, watermark, commercial use); Subscription duration / validity period; Delivery time and how access is delivered after payment; Refund or replacement policy; Whether the plan is a new account or an upgrade of the buyer's own account; Support contact and hours; Meaning of officialUSD (10 and 43) and whether it may be shown to buyers

## /product/adcreative-bangladesh

- Draft flags: meta_description_bn is 157 chars (> 155)
- English meta: **not applied** (flagged: meta_description_bn is 157 chars (> 155); validator: "no international card" wording (banned site-wide))
  - Draft (EN): Buy AdCreative.ai in Bangladesh: Starter BDT 6690, Professional BDT 42490. Pay with bKash, Nagad, Rocket or bank transfer, no intl card needed.
- Draft (BN): বাংলাদেশে AdCreative.ai কিনুন: Starter ৬৬৯০ টাকা, Professional ৪২৪৯০ টাকা। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for AdCreative.ai?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): AdCreative.ai-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো ইন্টারন্যাশনাল ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What does AdCreative.ai do, and which plans are available?
  - A (EN): AdCreative.ai is an AI ad creative generator that produces conversion-focused banner and social ad designs, with scoring that predicts which creatives will perform best. Two plans are listed: Starter at BDT 6690 and Professional at BDT 42490.
  - Q (BN): AdCreative.ai কী করে এবং কোন কোন প্ল্যান আছে?
  - A (BN): AdCreative.ai একটি AI অ্যাড ক্রিয়েটিভ জেনারেটর, যা কনভার্সন-ফোকাসড ব্যানার ও সোশ্যাল অ্যাড ডিজাইন তৈরি করে এবং পারফরম্যান্স স্কোর দেয়। দুটি প্ল্যান আছে: Starter ৬৬৯০ টাকা (BDT 6690) এবং Professional ৪২৪৯০ টাকা (BDT 42490)।
- FAQ 3
  - Q (EN): Is the plan for personal use?
  - A (EN): Yes, both the Starter and Professional plans are listed with personal access type.
  - Q (BN): প্ল্যানটি কি ব্যক্তিগত ব্যবহারের জন্য?
  - A (BN): হ্যাঁ, Starter ও Professional দুটি প্ল্যানই ব্যক্তিগত (personal) অ্যাক্সেস টাইপে তালিকাভুক্ত।
- Missing data: Differences between Starter and Professional (credits, number of creatives, brands, features); Subscription duration and billing period for each price; Delivery or activation time; Refund or replacement policy; Whether the price is one-time or recurring and how renewal works; Support channel and after-sales help; Meaning of officialUSD (39 and 249) and whether it may be shown on the page

## /product/adobe-creative-cloud-bangladesh

- English meta: **applied**
- Draft (BN): Adobe Creative Cloud Pro ১৭,৯৯০ টাকায়: Photoshop, Illustrator, Premiere Pro ও Firefly AI। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How can I pay for Adobe Creative Cloud in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Adobe Creative Cloud-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What is included in Adobe Creative Cloud Pro?
  - A (EN): It is Adobe's full creative suite, including Photoshop, Illustrator and Premiere Pro and more, with Firefly generative AI built in for image generation, generative fill and AI-assisted editing.
  - Q (BN): Adobe Creative Cloud Pro-তে কী কী আছে?
  - A (BN): এটি Adobe-এর সম্পূর্ণ ক্রিয়েটিভ স্যুট, যার মধ্যে Photoshop, Illustrator, Premiere Pro ও আরও কিছু আছে। এতে Firefly জেনারেটিভ AI বিল্ট-ইন রয়েছে, যা ইমেজ জেনারেশন, জেনারেটিভ ফিল ও AI-সহায়তায় এডিটিংয়ের জন্য।
- FAQ 3
  - Q (EN): What is the price of Adobe Creative Cloud Pro and is it for personal use?
  - A (EN): The price is BDT 17990 and the access type is listed as personal. TO-CONFIRM: billing period (monthly or yearly) is not stated.
  - Q (BN): Adobe Creative Cloud Pro-এর দাম কত এবং এটি কি ব্যক্তিগত ব্যবহারের জন্য?
  - A (BN): দাম ১৭,৯৯০ টাকা (BDT 17990) এবং অ্যাক্সেসের ধরন personal হিসেবে উল্লেখ আছে। TO-CONFIRM: বিলিং সময়কাল (মাসিক বা বার্ষিক) উল্লেখ নেই।
- Missing data: Subscription duration / billing period for the BDT 17990 price; Delivery time and how the subscription is delivered after payment; Refund or replacement policy; Whether the subscription is on the buyer's own account or a new account; Which Creative Cloud apps are included (full list) and any Firefly generative credit limits; Number of devices allowed; Support/contact channel after purchase; Meaning of lastVerifiedDate 2026-11-28 and whether price is current

## /product/adobe-express-premium-bangladesh

- English meta: **applied**
- Draft (BN): Adobe Express Premium বাংলাদেশে ১৯৯০ টাকায়। সোশ্যাল পোস্ট ও ফ্লায়ারের টেমপ্লেট, Firefly AI। bKash বা Nagad-এ পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What is Adobe Express Premium used for?
  - A (EN): It is Adobe's quick design tool for social posts, flyers and short videos. It offers templates, brand kits and Firefly AI generation in a lightweight editor that needs no design experience.
  - Q (BN): Adobe Express Premium কী কাজে ব্যবহার করা হয়?
  - A (BN): এটি Adobe-এর দ্রুত ডিজাইন টুল, যা সোশ্যাল পোস্ট, ফ্লায়ার ও শর্ট ভিডিওর জন্য ব্যবহার করা হয়। এতে টেমপ্লেট, ব্র্যান্ড কিট ও Firefly AI জেনারেশন আছে, এবং ডিজাইনের অভিজ্ঞতা লাগে না।
- FAQ 2
  - Q (EN): How much does Adobe Express Premium cost in Bangladesh?
  - A (EN): The price on this page is BDT 1990.
  - Q (BN): বাংলাদেশে Adobe Express Premium-এর দাম কত?
  - A (BN): এই পেজে দাম ১৯৯০ টাকা (BDT 1990)।
- FAQ 3
  - Q (EN): How do I pay for Adobe Express Premium?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Adobe Express Premium-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- Missing data: Subscription duration (e.g. monthly or yearly) is not stated; Delivery time and how the subscription is delivered/activated; Refund or replacement policy; What 'personal' access means in practice and whether it is on the buyer's own account; Firefly AI generation limits or credits included; Renewal terms and support contact; Whether the official USD 9.99 price is monthly or yearly (not stated, so not mentioned)

## /product/ahrefs-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Ahrefs in Bangladesh: Starter BDT 4990, Lite BDT 21990, Standard BDT 42490. )
  - Draft (EN): Buy Ahrefs in Bangladesh: Starter BDT 4990, Lite BDT 21990, Standard BDT 42490. Pay by bKash, Nagad, Rocket or bank transfer, no international card.
- Draft (BN): বাংলাদেশে Ahrefs কিনুন: Starter ৳4990, Lite ৳21990, Standard ৳42490। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Ahrefs in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Ahrefs-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does Ahrefs do and which plans are available?
  - A (EN): Ahrefs is an SEO toolset covering backlink analysis, keyword research, rank tracking and site audits, with AI content helpers. Three plans are listed: Starter (BDT 4990), Lite (BDT 21990) and Standard (BDT 42490).
  - Q (BN): Ahrefs দিয়ে কী করা যায় এবং কোন প্ল্যানগুলো আছে?
  - A (BN): Ahrefs একটি SEO টুলসেট, যাতে ব্যাকলিংক বিশ্লেষণ, কিওয়ার্ড রিসার্চ, র‍্যাংক ট্র্যাকিং ও সাইট অডিট আছে, সঙ্গে AI কনটেন্ট হেল্পার। তিনটি প্ল্যান আছে: Starter (BDT 4990), Lite (BDT 21990) ও Standard (BDT 42490)।
- FAQ 3
  - Q (EN): TO-CONFIRM: What is the difference between Starter, Lite and Standard, and how long does each plan last?
  - A (EN): TO-CONFIRM: plan limits, feature differences between tiers and subscription duration are not in the data.
  - Q (BN): Starter, Lite ও Standard-এর মধ্যে পার্থক্য কী এবং প্ল্যান কতদিনের?
  - A (BN): TO-CONFIRM: প্ল্যানের লিমিট, টিয়ারভেদে ফিচারের পার্থক্য ও সাবস্ক্রিপশনের মেয়াদ ডেটায় নেই।
- Missing data: Feature and usage limits per tier (Starter, Lite, Standard); Subscription duration and renewal terms; Delivery time and how access is delivered after payment; Refund or replacement policy; Whether the AI content helpers differ by tier; Number of users or projects per plan; Meaning of accessType 'personal' for buyers; Support availability and contact options

## /product/akool-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Akool in Bangladesh: Starter 2290, Pro 5190, Pro Max 10090 BDT. Pay by bKash)
  - Draft (EN): Buy Akool in Bangladesh: Starter 2290, Pro 5190, Pro Max 10090 BDT. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): বাংলাদেশে Akool কিনুন: Starter ২২৯০, Pro ৫১৯০, Pro Max ১০০৯০ টাকা। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Akool?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Akool-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What can I do with Akool?
  - A (EN): Akool is a generative AI platform for marketing visuals. Its capabilities include realistic avatars, face swap, talking photos and streaming avatars, used for personalized ads and campaigns, plus video generation.
  - Q (BN): Akool দিয়ে কী করা যায়?
  - A (BN): Akool মার্কেটিং ভিজ্যুয়ালের জন্য একটি জেনারেটিভ AI প্ল্যাটফর্ম। এতে রিয়েলিস্টিক অ্যাভাটার, ফেস সোয়াপ, টকিং ফটো ও স্ট্রিমিং অ্যাভাটার আছে, যা পার্সোনালাইজড বিজ্ঞাপন ও ক্যাম্পেইনে ব্যবহার হয়। সাথে ভিডিও জেনারেশনও আছে।
- FAQ 3
  - Q (EN): What are the Akool plan prices in BDT?
  - A (EN): Akool Starter is 2290 BDT, Akool Pro is 5190 BDT and Akool Pro Max is 10090 BDT. All three are personal access plans.
  - Q (BN): Akool প্ল্যানগুলোর দাম কত?
  - A (BN): Akool Starter ২২৯০ BDT, Akool Pro ৫১৯০ BDT এবং Akool Pro Max ১০০৯০ BDT। তিনটিই পার্সোনাল অ্যাক্সেস প্ল্যান।
- Missing data: Differences between Starter, Pro and Pro Max (credits, video minutes, limits, features); Subscription duration/billing period for each price; Delivery time and activation process after payment; Refund or replacement policy; Whether access is on the buyer's own account or a new account (account setup details); Commercial-use rights for generated content; Support and renewal details

## /product/amazon-q-developer-bangladesh

- English meta: **not applied** (validator: payment method outside the approved list in: Buy Amazon Q Developer Pro in Bangladesh for 3290 BDT. Pay by bKash, Nagad, Rock)
  - Draft (EN): Buy Amazon Q Developer Pro in Bangladesh for 3290 BDT. Pay by bKash, Nagad, Rocket or bank transfer, no international credit card needed.
- Draft (BN): Amazon Q Developer Pro বাংলাদেশে ৩২৯০ BDT-তে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 1
  - Q (EN): What is Amazon Q Developer Pro?
  - A (EN): It is AWS's AI developer assistant, offered here as the paid Pro tier per user. It provides code completion and agents in the IDE and CLI, plus AWS-aware help for infrastructure, debugging and cost questions.
  - Q (BN): Amazon Q Developer Pro কী?
  - A (BN): এটি AWS-এর AI ডেভেলপার অ্যাসিস্ট্যান্ট, এখানে ব্যবহারকারী প্রতি পেইড Pro টিয়ার হিসেবে দেওয়া হয়। এতে IDE ও CLI-তে কোড কমপ্লিশন ও এজেন্ট এবং ইনফ্রাস্ট্রাকচার, ডিবাগিং ও খরচ সংক্রান্ত AWS-বিষয়ক সহায়তা আছে।
- FAQ 2
  - Q (EN): How much does Amazon Q Developer Pro cost in Bangladesh?
  - A (EN): The price on this page is 3290 BDT. The official price listed in PAGE_DATA is 19 USD.
  - Q (BN): বাংলাদেশে Amazon Q Developer Pro-এর দাম কত?
  - A (BN): এই পেজে দাম ৩২৯০ BDT। PAGE_DATA-তে অফিসিয়াল দাম 19 USD উল্লেখ আছে।
- FAQ 3
  - Q (EN): How do I pay for Amazon Q Developer?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Amazon Q Developer-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- Missing data: Billing period (monthly or yearly) for the 3290 BDT price; Delivery time and how the subscription is delivered/activated after payment; Refund or replacement policy; Whether the 3290 BDT price includes any fees, taxes or exchange-rate terms; Supported IDEs and setup requirements; Whether the subscription is on the buyer's own AWS account or identity and what is needed to set it up (accessType says personal); Support channel and after-sales support details

## /product/argil-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Argil Pro in Bangladesh for BDT 8590. AI avatar video platform for creators.)
  - Draft (EN): Buy Argil Pro in Bangladesh for BDT 8590. AI avatar video platform for creators. Pay with bKash, Nagad, Rocket or bank transfer; no international card.
- Draft (BN): বাংলাদেশে Argil Pro কিনুন ৮৫৯০ BDT-তে। ক্রিয়েটরদের AI অ্যাভাটার ভিডিও প্ল্যাটফর্ম। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How do I pay for Argil in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Argil-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো ইন্টারন্যাশনাল ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What is Argil Pro and what can it do?
  - A (EN): Argil Pro is an AI avatar video platform for creators. You can generate talking videos of your own avatar with body language control, built for short-form social content at scale.
  - Q (BN): Argil Pro কী এবং এটি দিয়ে কী করা যায়?
  - A (BN): Argil Pro ক্রিয়েটরদের জন্য একটি AI অ্যাভাটার ভিডিও প্ল্যাটফর্ম। এতে নিজের অ্যাভাটারের টকিং ভিডিও বানানো যায়, বডি-ল্যাঙ্গুয়েজ কন্ট্রোলসহ, যা শর্ট-ফর্ম সোশ্যাল কনটেন্টের জন্য তৈরি।
- FAQ 3
  - Q (EN): How much does Argil Pro cost in Bangladesh?
  - A (EN): Argil Pro is listed at BDT 8590. It is a personal-access plan.
  - Q (BN): বাংলাদেশে Argil Pro-এর দাম কত?
  - A (BN): Argil Pro-এর দাম ৮৫৯০ BDT। এটি পার্সোনাল অ্যাক্সেস প্ল্যান।
- Missing data: Delivery time and how the subscription is delivered/activated after payment; Refund or replacement policy; Subscription duration (monthly/other) and what the BDT 8590 covers; Pro plan limits (video minutes, number of avatars, resolution, credits); Whether the plan is on the buyer's own account or a new account; Whether bKash/Nagad payment includes any fees; Support channel for after-purchase help; officialUSD 50 is present but comparison/conversion is not allowed, so no savings claim was made

## /product/assemblyai-bangladesh

- Draft flags: meta_description_bn is 158 chars (> 155)
- English meta: **not applied** (flagged: meta_description_bn is 158 chars (> 155); validator: "no international card" wording (banned site-wide))
  - Draft (EN): Get AssemblyAI, the speech AI API for transcription and summarization, in Bangladesh. Pay with bKash, Nagad, Rocket or bank transfer; no intl card.
- Draft (BN): AssemblyAI স্পিচ AI API বাংলাদেশে নিন। ট্রান্সক্রিপশন ও সামারাইজেশনের জন্য। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 1
  - Q (EN): What is AssemblyAI used for?
  - A (EN): AssemblyAI is a speech AI API for developers. It offers transcription, speaker detection, summarization and audio intelligence models, and is commonly used to build voice features into apps.
  - Q (BN): AssemblyAI কী কাজে ব্যবহার হয়?
  - A (BN): AssemblyAI ডেভেলপারদের জন্য একটি স্পিচ AI API। এতে ট্রান্সক্রিপশন, স্পিকার ডিটেকশন, সামারাইজেশন ও অডিও ইন্টেলিজেন্স মডেল আছে, এবং সাধারণত অ্যাপে ভয়েস ফিচার তৈরিতে ব্যবহৃত হয়।
- FAQ 2
  - Q (EN): How can I pay for AssemblyAI in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে AssemblyAI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো ইন্টারন্যাশনাল ক্রেডিট কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How much does AssemblyAI cost and how is it delivered?
  - A (EN): Plan pricing is set by the provider and changes periodically, so the current price is confirmed on WhatsApp before you order. The delivery method and timeline are also confirmed on WhatsApp when the price is quoted, as they depend on the plan and access model.
  - Q (BN): AssemblyAI-এর দাম কত এবং কীভাবে ডেলিভারি হয়?
  - A (BN): প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়, তাই অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়। দাম জানানোর সময় ডেলিভারির পদ্ধতি ও সময়ও WhatsApp-এ নিশ্চিত করা হয়, কারণ এটি প্ল্যান ও অ্যাক্সেস মডেলের ওপর নির্ভর করে।
- Missing data: Current BDT price per plan (none published in PAGE_DATA); Which plans or usage tiers are available (tier is only 'All Plans'); Actual delivery method and timeline; Refund or support policy; Usage limits, free credits or API quota details; Languages supported for transcription; How access is provided (own account details, API key setup)

## /product/augment-code-bangladesh

- English meta: **applied**
- Draft (BN): Augment Code Standard ৩৪৯০ BDT-তে: বড় কোডবেসের AI কোডিং অ্যাসিস্ট্যান্ট, VS Code ও JetBrains-এ এজেন্ট মোড। bKash, Nagad, Rocket-এ পেমেন্ট।
- FAQ 1
  - Q (EN): How do I pay for Augment Code?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Augment Code-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What is Augment Code Standard and how much does it cost?
  - A (EN): Augment Code Standard is an AI coding assistant built for large real-world codebases, with a deep context engine that understands your whole repository. It costs BDT 3490.
  - Q (BN): Augment Code Standard কী এবং এর দাম কত?
  - A (BN): Augment Code Standard বড় কোডবেসের জন্য তৈরি একটি AI কোডিং অ্যাসিস্ট্যান্ট, যার কনটেক্সট ইঞ্জিন পুরো রিপোজিটরি বোঝে। দাম ৩৪৯০ BDT।
- FAQ 3
  - Q (EN): Which code editors does Augment Code work with?
  - A (EN): Augment Code Standard offers agent mode in VS Code and JetBrains.
  - Q (BN): Augment Code কোন কোড এডিটরে ব্যবহার করা যায়?
  - A (BN): Augment Code Standard-এ VS Code ও JetBrains-এ এজেন্ট মোড পাওয়া যায়।
- Missing data: Subscription duration (monthly or other period) for the BDT 3490 price; Delivery time and how the subscription is delivered/activated; Refund or replacement policy; Usage limits, message or request quotas of the Standard tier; Whether the plan is a new account or upgrade of the buyer's existing account; Support channel and contact details; Other tiers or variants available

## /product/cartesia-bangladesh

- English meta: **not applied** (current description is specific, unique and within the limit)
  - Draft (EN): Buy Cartesia Pro, Startup or Scale in Bangladesh. Real-time voice AI (TTS, STT, voice cloning) on your own account, pay in BDT. Pro from 1290 BDT.
- Draft (BN): বাংলাদেশে Cartesia Pro, Startup বা Scale কিনুন। TTS, STT ও ভয়েস ক্লোনিং আপনার নিজের অ্যাকাউন্টে, টাকায় পেমেন্ট। Pro ১২৯০ BDT থেকে।
- FAQ 1
  - Q (EN): Which Cartesia plans are available and what do they cost?
  - A (EN): Three plans are listed: Cartesia Pro at 1290 BDT, Cartesia Startup at 8390 BDT and Cartesia Scale at 50990 BDT. Pro includes 100K credits a month, Startup 1.25M credits a month and Scale 8M credits a month.
  - Q (BN): Cartesia-এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): তিনটি প্ল্যান আছে: Cartesia Pro ১২৯০ BDT, Cartesia Startup ৮৩৯০ BDT এবং Cartesia Scale ৫০৯৯০ BDT। Pro-তে মাসে 100K ক্রেডিট, Startup-এ 1.25M ক্রেডিট এবং Scale-এ 8M ক্রেডিট আছে।
- FAQ 2
  - Q (EN): What can I do with Cartesia?
  - A (EN): Cartesia is a real-time voice AI platform. Its listed capabilities are text to speech (Sonic), speech to text (Ink), voice cloning, voice agent tools and API access. Pro includes instant voice cloning and a commercial use licence, while Startup adds Pro voice cloning.
  - Q (BN): Cartesia দিয়ে কী করা যায়?
  - A (BN): Cartesia একটি রিয়েল-টাইম ভয়েস AI প্ল্যাটফর্ম। এতে লেখা থেকে কণ্ঠ (Sonic TTS), কথা থেকে লেখা (Ink STT), ভয়েস ক্লোনিং, ভয়েস এজেন্ট টুল ও API আছে। Pro-তে instant voice cloning ও commercial use licence আছে, আর Startup-এ Pro voice cloning আছে।
- FAQ 3
  - Q (EN): Will the plan be on my own account, and can I pay in taka?
  - A (EN): Yes. The listing says the plan is set up on your own email's Cartesia account (personal access) and payment is in taka (BDT).
  - Q (BN): প্ল্যান কি আমার নিজের অ্যাকাউন্টে হবে, আর কি টাকায় পেমেন্ট করা যাবে?
  - A (BN): হ্যাঁ। লিস্টিং অনুযায়ী আপনার নিজের ইমেইলের Cartesia অ্যাকাউন্টে plan হবে (personal access) এবং পেমেন্ট টাকায় (BDT)।
- Missing data: Delivery or activation time after payment; Refund or cancellation policy; Whether the price is monthly or for another billing period, and renewal terms; Accepted payment methods (e.g. bKash, Nagad); Whether the plan is activated on the buyer's existing Cartesia account or a new one; Language support, including Bangla voice support in Cartesia; Support available from AI Premium Shop after purchase; Why Pro is 1290 BDT vs officialUSD 5: no exchange rate or pricing explanation given (officialUSD not used in copy)

## /product/civitai-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Civitai Bronze, Silver or Gold in Bangladesh from 1990 BDT. Pay with bKash, )
  - Draft (EN): Buy Civitai Bronze, Silver or Gold in Bangladesh from 1990 BDT. Pay with bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): বাংলাদেশে Civitai Bronze, Silver বা Gold কিনুন ১৯৯০ BDT থেকে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Civitai in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Civitai-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What are the Civitai plans and prices?
  - A (EN): Civitai Bronze is 1990 BDT, Civitai Silver is 4290 BDT and Civitai Gold is 8590 BDT. All three are personal access.
  - Q (BN): Civitai-এর প্ল্যান ও দাম কত?
  - A (BN): Civitai Bronze ১৯৯০ BDT, Civitai Silver ৪২৯০ BDT এবং Civitai Gold ৮৫৯০ BDT। তিনটিই ব্যক্তিগত (personal) অ্যাক্সেস।
- FAQ 3
  - Q (EN): What does a Civitai membership include?
  - A (EN): Civitai is a community hub for AI image models. Paid memberships include on-site generation credits, model training and early access to community-created styles and checkpoints.
  - Q (BN): Civitai মেম্বারশিপে কী কী পাওয়া যায়?
  - A (BN): Civitai হলো AI ইমেজ মডেলের একটি কমিউনিটি হাব। পেইড মেম্বারশিপে অন-সাইট জেনারেশন ক্রেডিট, মডেল ট্রেনিং এবং কমিউনিটির তৈরি স্টাইল ও চেকপয়েন্টে আর্লি অ্যাক্সেস থাকে।
- Missing data: Delivery time and how the membership is delivered after payment; Refund or replacement policy; Subscription duration (e.g. monthly) for each tier; Credit amounts and training limits per tier (Bronze, Silver, Gold); Differences between tiers beyond price; Whether prices include any fees or can change; Support contact and after-sales help

## /product/clipdrop-pro-bangladesh

- English meta: **applied**
- Draft (BN): Clipdrop Pro বাংলাদেশে: ব্যাকগ্রাউন্ড রিমুভ, রিলাইটিং, আপস্কেল ও ক্লিনআপ। মূল্য 2690 BDT; bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How do I pay for Clipdrop Pro?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Clipdrop Pro-এর পেমেন্ট কীভাবে করব?
  - A (BN): আপনি bKash, Nagad, Rocket অথবা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো ইন্টারন্যাশনাল ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What can I do with Clipdrop Pro?
  - A (EN): Clipdrop Pro is an AI image toolbox with background removal, relighting, upscaling, cleanup and text-to-image in one place. It is popular with e-commerce sellers for fast product-photo work.
  - Q (BN): Clipdrop Pro দিয়ে কী কী করা যায়?
  - A (BN): Clipdrop Pro একটি AI ইমেজ টুলবক্স, যেখানে ব্যাকগ্রাউন্ড রিমুভ, রিলাইটিং, আপস্কেল, ক্লিনআপ ও টেক্সট-টু-ইমেজ এক জায়গায় পাওয়া যায়। ই-কমার্স বিক্রেতাদের মধ্যে প্রোডাক্ট ফটোর কাজে এটি জনপ্রিয়।
- FAQ 3
  - Q (EN): What is the price of Clipdrop Pro?
  - A (EN): The listed price for Clipdrop Pro is 2690 BDT.
  - Q (BN): Clipdrop Pro-এর দাম কত?
  - A (BN): Clipdrop Pro-এর তালিকাভুক্ত মূল্য 2690 BDT।
- Missing data: Billing period/duration covered by the 2690 BDT price (e.g. monthly or yearly); Delivery time and how the product is delivered after payment; Refund or replacement policy; Usage limits or credits included in the Pro tier; What 'personal' access type means for the buyer in practice; Whether the subscription is renewable and how renewal works; Why provider is listed as 'Jasper' for a Clipdrop product

## /product/colossyan-bangladesh

- English meta: **applied**
- Draft (BN): Colossyan Professional: ডকুমেন্ট ও স্লাইড থেকে AI অ্যাভাটার ট্রেনিং ভিডিও, ১৫১৯০ BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What is Colossyan Professional used for?
  - A (EN): It is an AI avatar video platform focused on workplace learning. You can turn documents and slides into presenter-led training videos in many languages, with no filming required.
  - Q (BN): Colossyan Professional কী কাজে ব্যবহার হয়?
  - A (BN): এটি ওয়ার্কপ্লেস লার্নিংয়ের জন্য একটি AI অ্যাভাটার ভিডিও প্ল্যাটফর্ম। ডকুমেন্ট ও স্লাইড থেকে বহু ভাষায় প্রেজেন্টার-লেড ট্রেনিং ভিডিও বানানো যায়, শুটিংয়ের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): How do I pay for Colossyan in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Colossyan-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How much does Colossyan Professional cost?
  - A (EN): The Colossyan Professional price on this page is 15190 BDT.
  - Q (BN): Colossyan Professional-এর দাম কত?
  - A (BN): এই পেজে Colossyan Professional-এর দাম ১৫১৯০ BDT।
- Missing data: Subscription duration (monthly/annual) covered by the 15190 BDT price; Delivery time and how access is delivered after payment; Refund or replacement policy; Plan limits (video minutes, number of avatars, supported languages, seats); What 'personal' access type means in practice and whether team use is allowed; Whether the 15190 BDT price is a fixed or changing rate vs. the 89 USD official price; Password/login handling and account setup details (not answered; needs confirmation)

## /product/coursera-plus-bangladesh

- English meta: **not applied** (current description is specific, unique and within the limit)
  - Draft (EN): [withheld: mentions shared plans]
- Draft (BN): [withheld: mentions shared plans]
- FAQ 1
  - Q (EN): How do I pay for Coursera Plus?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Coursera Plus-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 2
  - Q (EN): What does Coursera Plus Monthly include?
  - A (EN): [withheld: mentions shared plans]
  - Q (BN): Coursera Plus Monthly-তে কী কী পাওয়া যায়?
  - A (BN): [withheld: mentions shared plans]
- FAQ 3
  - Q (EN): What is the price of Coursera Plus Monthly in Bangladesh?
  - A (EN): Coursera Plus Monthly is listed at BDT 4190. The listed official price is USD 24.
  - Q (BN): বাংলাদেশে Coursera Plus Monthly-এর দাম কত?
  - A (BN): Coursera Plus Monthly-এর তালিকাভুক্ত দাম ৪১৯০ টাকা (BDT 4190)। তালিকাভুক্ত অফিসিয়াল দাম USD 24।
- Missing data: Delivery time and how access is delivered after payment; Refund or cancellation policy; Whether access is on the buyer's own account or a new account (accessType says only 'personal'); Subscription duration and renewal terms for the Monthly plan; Whether other tiers (e.g. annual) exist; Which courses or certificates are excluded from Coursera Plus; Support or contact channel for after-sales help

## /product/datacamp-bangladesh

- English meta: **applied**
- Draft (BN): DataCamp Premium ৩,২৯০ BDT-তে। Python, SQL, R ও মেশিন লার্নিং শিখুন ব্রাউজারেই কোডিং করে। bKash, Nagad, Rocket বা ব্যাংকে পেমেন্ট।
- FAQ 1
  - Q (EN): How can I pay for DataCamp Premium in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে DataCamp Premium-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What can I learn with DataCamp Premium?
  - A (EN): It is an interactive learning platform for data skills, with Python, SQL, R, machine learning and AI courses, in-browser coding exercises, and career tracks with certification.
  - Q (BN): DataCamp Premium দিয়ে কী শেখা যায়?
  - A (BN): এটি ডেটা স্কিলের ইন্টার‌্যাক্টিভ লার্নিং প্ল্যাটফর্ম, যেখানে Python, SQL, R, মেশিন লার্নিং ও AI কোর্স, ব্রাউজারে কোডিং প্র্যাকটিস এবং সার্টিফিকেশনসহ ক্যারিয়ার ট্র্যাক আছে।
- FAQ 3
  - Q (EN): What is the price of DataCamp Premium and is it a personal plan?
  - A (EN): DataCamp Premium costs 3,290 BDT on this page and the access type is personal. The billing period is not stated in the data.
  - Q (BN): DataCamp Premium-এর দাম কত এবং এটি কি ব্যক্তিগত প্ল্যান?
  - A (BN): এই পেজে DataCamp Premium-এর দাম ৩,২৯০ BDT এবং অ্যাক্সেসের ধরন ব্যক্তিগত (personal)। বিলিংয়ের মেয়াদ ডেটায় উল্লেখ নেই।
- Missing data: Subscription duration/billing period for the 3,290 BDT price; Delivery time and how access is delivered after payment; Refund or replacement policy; Whether the 3,290 BDT price is for a monthly or annual plan (officialUSD 19 has no period either); Which courses, tracks and certificates are included, and whether certificates are recognised; Activation method and any regional or device limits

## /product/decktopus-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Decktopus Pro কিনুন ৪২৯০ টাকায়। সেলস ও পিচ ডেকের AI প্রেজেন্টেশন টুল। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What is Decktopus Pro and what is it used for?
  - A (EN): Decktopus Pro is an AI presentation generator. You answer a few questions and get a structured, designed deck with suggested content, forms and embeds, aimed at sales and pitch use.
  - Q (BN): Decktopus Pro কী এবং কী কাজে লাগে?
  - A (BN): Decktopus Pro একটি AI প্রেজেন্টেশন জেনারেটর। কয়েকটি প্রশ্নের উত্তর দিলে সাজানো ও ডিজাইন করা ডেক তৈরি হয়, সাথে থাকে প্রস্তাবিত কনটেন্ট, ফর্ম ও এম্বেড। এটি সেলস ও পিচের কাজের জন্য।
- FAQ 2
  - Q (EN): How do I pay for Decktopus in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Decktopus-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How much does Decktopus Pro cost on AI Premium Shop?
  - A (EN): Decktopus Pro is listed at BDT 4290. The page data lists the official price as USD 24.99.
  - Q (BN): AI Premium Shop-এ Decktopus Pro-র দাম কত?
  - A (BN): Decktopus Pro-র দাম ৪২৯০ টাকা (BDT 4290)। পেজের তথ্যে অফিসিয়াল মূল্য USD 24.99 উল্লেখ আছে।
- Missing data: Delivery time and how the subscription is delivered/activated; Refund or replacement policy; Subscription duration (monthly/yearly) covered by the BDT 4290 price; Plan limits (number of decks, AI credits, export options); Whether the account is personal and what that means for the buyer (accessType says 'personal' only); Support channel and after-sales support details; Whether the BDT 4290 price is per month or one-time

## /product/deepgram-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Get Deepgram speech-to-text and voice AI API in Bangladesh. Pay by bKash, Nagad,)
  - Draft (EN): Get Deepgram speech-to-text and voice AI API in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): বাংলাদেশে Deepgram স্পিচ-টু-টেক্সট ও ভয়েস AI API নিন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How much does Deepgram cost in Bangladesh?
  - A (EN): Deepgram plan pricing is set by the provider and changes periodically. We confirm the current price on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে Deepgram-এর দাম কত?
  - A (BN): Deepgram-এর প্ল্যান মূল্য প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম প্রকাশ না করে অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How do I pay for Deepgram?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Deepgram-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How is Deepgram delivered?
  - A (EN): The delivery method and timeline are confirmed on WhatsApp when we quote the current price, since they depend on the plan and access model.
  - Q (BN): Deepgram কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময় প্ল্যান এবং অ্যাক্সেস মডেলের ওপর নির্ভর করে, তাই বর্তমান দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: Current BDT price for any Deepgram plan (data says it is quoted on WhatsApp); Specific delivery method and timeline; Refund or replacement policy; Credit amounts or plan sizes included; Supported languages (e.g. Bangla transcription support); Usage limits and credit expiry; WhatsApp contact number or link for the page; Support and after-sales details

## /product/designs-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Designs.ai কিনুন: লোগো, ভিডিও, AI রাইটার ও ডিজাইন টুল এক সাবস্ক্রিপশনে। 1990 BDT থেকে শুরু। bKash, Nagad-এ পেমেন্ট।
- FAQ 1
  - Q (EN): How do I pay for Designs.ai in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Designs.ai-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What tools come with a Designs.ai subscription?
  - A (EN): Designs.ai is an AI creative suite with a logo maker, video maker, AI writer and design tools under one subscription, built for quick marketing asset production.
  - Q (BN): Designs.ai সাবস্ক্রিপশনে কী কী টুল পাওয়া যায়?
  - A (BN): Designs.ai একটি AI ক্রিয়েটিভ স্যুট, যেখানে এক সাবস্ক্রিপশনে লোগো মেকার, ভিডিও মেকার, AI রাইটার ও ডিজাইন টুল আছে। এটি দ্রুত মার্কেটিং অ্যাসেট তৈরির জন্য বানানো।
- FAQ 3
  - Q (EN): What are the Designs.ai plans and prices?
  - A (EN): There are three plans: Designs.ai Go at 1990 BDT, Designs.ai Plus at 6690 BDT and Designs.ai Pro at 13490 BDT. All three are listed as personal access.
  - Q (BN): Designs.ai-এর প্ল্যান ও দাম কত?
  - A (BN): তিনটি প্ল্যান আছে: Designs.ai Go 1990 BDT, Designs.ai Plus 6690 BDT এবং Designs.ai Pro 13490 BDT। তিনটিই personal access হিসেবে তালিকাভুক্ত।
- Missing data: Billing period/duration of each plan (monthly, yearly, etc.); What differs between Go, Plus and Pro (credits, limits, features); Delivery time and how access is delivered after payment; Refund or replacement policy; Commercial-use or licence terms for created assets; Support/contact options after purchase

## /product/envato-elements-bangladesh

- English meta: **not applied** (validator: unlimited in: Envato Elements in Bangladesh: unlimited creative asset downloads with commercia; current description is specific, unique and within the limit)
  - Draft (EN): Envato Elements in Bangladesh: unlimited creative asset downloads with commercial licensing. Core from 5,690 BDT. Pay by bKash, Nagad or Rocket.
- Draft (BN): বাংলাদেশে Envato Elements: কমার্শিয়াল লাইসেন্সসহ আনলিমিটেড ক্রিয়েটিভ অ্যাসেট ডাউনলোড। Core ৫,৬৯০ টাকা থেকে। bKash, Nagad বা Rocket-এ পেমেন্ট।
- FAQ 1
  - Q (EN): How do I pay for Envato Elements in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Envato Elements-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What kinds of creative assets does Envato Elements include?
  - A (EN): It is an unlimited-download subscription for creative assets: stock video, templates, graphics, fonts, music and WordPress themes, with simple commercial licensing.
  - Q (BN): Envato Elements-এ কী ধরনের ক্রিয়েটিভ অ্যাসেট পাওয়া যায়?
  - A (BN): এটি ক্রিয়েটিভ অ্যাসেটের আনলিমিটেড-ডাউনলোড সাবস্ক্রিপশন: স্টক ভিডিও, টেমপ্লেট, গ্রাফিক্স, ফন্ট, মিউজিক ও WordPress থিম, সহজ কমার্শিয়াল লাইসেন্সসহ।
- FAQ 3
  - Q (EN): What are the Envato Elements plans and prices?
  - A (EN): Three plans are listed: Core at 5690 BDT, Plus at 10090 BDT and Ultimate at 44190 BDT. All are listed as personal access.
  - Q (BN): Envato Elements-এর প্ল্যান ও দাম কত?
  - A (BN): তিনটি প্ল্যান আছে: Core ৫৬৯০ BDT, Plus ১০০৯০ BDT এবং Ultimate ৪৪১৯০ BDT। সবগুলো personal access হিসেবে তালিকাভুক্ত।
- Missing data: Billing period/duration of each plan (monthly, yearly, etc.); Delivery time and how access is delivered after payment; Refund or replacement policy; Differences between Core, Plus and Ultimate (download limits, license scope, number of projects); Details of the commercial license (allowed uses, client work); Whether the price is a one-time or recurring charge; Whether the AI tools included in Envato Elements are part of the plans

## /product/fathom-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Fathom Premium মাত্র ৳3490। Zoom, Meet ও Teams-এর AI নোটটেকার। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What does Fathom Premium do?
  - A (EN): Fathom Premium is an AI notetaker for Zoom, Meet and Teams. It records, transcribes and summarizes calls instantly, with action items and CRM sync.
  - Q (BN): Fathom Premium কী কাজ করে?
  - A (BN): Fathom Premium হলো Zoom, Meet ও Teams-এর জন্য একটি AI নোটটেকার। এটি কল রেকর্ড, ট্রান্সক্রাইব ও সাথে সাথে সামারি করে, সাথে অ্যাকশন আইটেম ও CRM সিংক থাকে।
- FAQ 2
  - Q (EN): How do I pay for Fathom in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশ থেকে Fathom-এর পেমেন্ট কীভাবে করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো ইন্টারন্যাশনাল ক্রেডিট কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How much does Fathom Premium cost and is the access personal?
  - A (EN): Fathom Premium is listed at BDT 3490. The access type is listed as personal.
  - Q (BN): Fathom Premium-এর দাম কত এবং অ্যাক্সেস কি ব্যক্তিগত?
  - A (BN): Fathom Premium-এর দাম BDT 3490। অ্যাক্সেসের ধরন ব্যক্তিগত (personal) হিসেবে উল্লেখ আছে।
- Missing data: Subscription duration (monthly/yearly) for the BDT 3490 price; Delivery time and activation process after payment; Refund or replacement policy; Whether it is a new account or an upgrade of the buyer's own account; Details of the free tier vs Premium differences and any usage limits; Meaning and display of officialUSD 20 (not used; no comparison allowed); Support channel and contact details

## /product/figma-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Figma seats in Bangladesh from BDT 1,290. Pay by bKash, Nagad, Rocket or ban)
  - Draft (EN): Buy Figma seats in Bangladesh from BDT 1,290. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed. Collab, Dev and Full seats.
- Draft (BN): বাংলাদেশে Figma সিট কিনুন ১,২৯০ টাকা থেকে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না। Collab, Dev ও Full সিট।
- FAQ 1
  - Q (EN): How can I pay for Figma in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Figma-র জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): Which Figma seat types are available and what do they cost?
  - A (EN): Three seats are listed: Figma Collab seat at BDT 1290, Figma Dev seat at BDT 2690, and Figma Full seat at BDT 3490.
  - Q (BN): Figma-র কোন কোন সিট পাওয়া যায় এবং দাম কত?
  - A (BN): তিনটি সিট আছে: Figma Collab seat ১২৯০ BDT, Figma Dev seat ২৬৯০ BDT এবং Figma Full seat ৩৪৯০ BDT।
- FAQ 3
  - Q (EN): What can I do with Figma?
  - A (EN): Figma is a collaborative interface-design tool for UI/UX design, prototyping and design systems in the browser, with Figma AI features for faster drafting and asset search.
  - Q (BN): Figma দিয়ে কী কী করা যায়?
  - A (BN): Figma একটি collaborative ইন্টারফেস ডিজাইন টুল। ব্রাউজারে UI/UX ডিজাইন, প্রোটোটাইপিং ও ডিজাইন সিস্টেম করা যায়, সঙ্গে দ্রুত ড্রাফটিং ও অ্যাসেট সার্চের জন্য Figma AI ফিচার আছে।
- Missing data: Billing period for the listed prices (monthly, yearly or other); Exact differences in permissions between Collab, Dev and Full seats; Delivery or activation time and process after payment; Refund or replacement policy; Whether the seat is on the buyer's own email or a new account, and what the buyer must provide to start; Meaning of officialUSD and whether it may be shown on the page; Whether Figma AI features have usage limits per seat; Support channel and how to contact after purchase

## /product/framer-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Framer Basic (2690 BDT) or Framer Pro (7690 BDT) in Bangladesh. Pay by bKash)
  - Draft (EN): Buy Framer Basic (2690 BDT) or Framer Pro (7690 BDT) in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): Framer Basic (2690 BDT) বা Framer Pro (7690 BDT) কিনুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Framer?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Framer-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What does Framer cost here?
  - A (EN): Framer Basic is 2690 BDT and Framer Pro is 7690 BDT. Both are listed as personal access.
  - Q (BN): এখানে Framer-এর দাম কত?
  - A (BN): Framer Basic-এর দাম 2690 BDT এবং Framer Pro-এর দাম 7690 BDT। দুটিই পার্সোনাল অ্যাক্সেস হিসেবে তালিকাভুক্ত।
- FAQ 3
  - Q (EN): What can I do with Framer?
  - A (EN): Framer is a website builder where you design and publish production sites visually, with AI page generation, CMS and hosting built in. No code is required to ship a polished site.
  - Q (BN): Framer দিয়ে কী করা যায়?
  - A (BN): Framer একটি ওয়েবসাইট বিল্ডার, যেখানে ভিজ্যুয়ালি ডিজাইন ও পাবলিশ করা যায়। AI পেজ জেনারেশন, CMS ও হোস্টিং সহ আছে। পালিশড সাইট চালু করতে কোড লাগে না।
- Missing data: Feature and limit differences between Framer Basic and Framer Pro (pages, sites, CMS items, bandwidth, etc.); Subscription duration/billing period covered by the listed prices; Delivery time and how the subscription is delivered/activated; Refund or replacement policy; Whether the subscription is activated on the buyer's own account or a new account; Renewal process and renewal price; Meaning of the officialUSD values (15 and 45) and whether they may be shown to buyers; Custom domain and hosting details per tier; Support/contact channels and hours

## /product/frase-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Frase SEO content optimization in Bangladesh. Pay by bKash, Nagad, Rocket or)
  - Draft (EN): Buy Frase SEO content optimization in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed. Starter from BDT 8390.
- Draft (BN): বাংলাদেশে Frase SEO কনটেন্ট টুল কিনুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না। Starter ৳8390 থেকে।
- FAQ 1
  - Q (EN): How do I pay for Frase?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Frase-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): Which Frase plans are available and what do they cost?
  - A (EN): Three plans are listed: Frase Starter at BDT 8390, Frase Professional at BDT 21990, and Frase Scale at BDT 50990. All are listed as personal access.
  - Q (BN): Frase-এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): তিনটি প্ল্যান তালিকাভুক্ত: Frase Starter BDT 8390, Frase Professional BDT 21990 এবং Frase Scale BDT 50990। সবগুলো personal access হিসেবে উল্লেখ আছে।
- FAQ 3
  - Q (EN): What does Frase do?
  - A (EN): Frase is an SEO content optimization tool. It analyzes top-ranking pages for a keyword and guides AI-assisted briefs and drafts that match search intent.
  - Q (BN): Frase কী কাজ করে?
  - A (BN): Frase একটি SEO কনটেন্ট অপটিমাইজেশন টুল। এটি কোনো কিওয়ার্ডের টপ-র‍্যাংকিং পেজ বিশ্লেষণ করে এবং সার্চ ইনটেন্টের সাথে মিলিয়ে AI-সহায়তায় ব্রিফ ও ড্রাফট তৈরিতে সহায়তা করে।
- Missing data: Delivery time and how the plan is activated after payment; Refund or replacement policy; Subscription duration (monthly/yearly) and renewal terms; Feature and usage limits per tier (Starter, Professional, Scale); What the BDT price covers versus the officialUSD price, and whether the plan is on the buyer's own account; Who each tier suits (e.g. freelancers vs agencies); Support channel and after-sales help

## /product/haiper-ai-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide))
  - Draft (EN): Haiper AI in Bangladesh: text-to-video and image animation on credit-based plans. Pay by bKash, Nagad, Rocket or bank transfer, no intl card needed.
- Draft (BN): বাংলাদেশে Haiper AI: টেক্সট-টু-ভিডিও ও ইমেজ অ্যানিমেশন, ক্রেডিট-ভিত্তিক প্ল্যান। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How much does Haiper AI cost in Bangladesh?
  - A (EN): Plan pricing is set by the provider and changes periodically, so the current price is confirmed on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে Haiper AI-এর দাম কত?
  - A (BN): প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম না দিয়ে অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How do I pay for Haiper AI?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Haiper AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How is Haiper AI delivered?
  - A (EN): The delivery method and timeline are confirmed on WhatsApp when we quote the current price, since they depend on the plan and access model.
  - Q (BN): Haiper AI কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময় প্ল্যান এবং অ্যাক্সেস মডেলের ওপর নির্ভর করে, তাই বর্তমান দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: Current plan prices in BDT; Credit amounts per plan and how credits are used; Video length, resolution and watermark/commercial-use limits; Plan duration and renewal terms; Concrete delivery timeline and method; Refund or replacement policy

## /product/hyperwrite-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy HyperWrite Premium (3490 BDT) or Ultra (7690 BDT) in Bangladesh. Pay by bKas)
  - Draft (EN): Buy HyperWrite Premium (3490 BDT) or Ultra (7690 BDT) in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): HyperWrite Premium (3490 BDT) বা Ultra (7690 BDT) কিনুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for HyperWrite in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে HyperWrite-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What is the price of HyperWrite Premium and HyperWrite Ultra?
  - A (EN): HyperWrite Premium is 3490 BDT and HyperWrite Ultra is 7690 BDT. Both are personal access plans.
  - Q (BN): HyperWrite Premium ও HyperWrite Ultra-এর দাম কত?
  - A (BN): HyperWrite Premium-এর দাম 3490 BDT এবং HyperWrite Ultra-এর দাম 7690 BDT। দুটিই ব্যক্তিগত (personal) অ্যাক্সেস।
- FAQ 3
  - Q (EN): What can HyperWrite do?
  - A (EN): HyperWrite is an AI writing assistant with hundreds of purpose-built tools, including flexible autowrite, message replies, summarizers and research helpers that work across the web via a browser extension.
  - Q (BN): HyperWrite দিয়ে কী কী করা যায়?
  - A (BN): HyperWrite একটি AI রাইটিং অ্যাসিস্ট্যান্ট, যাতে শত শত টুল আছে, যেমন অটোরাইট, মেসেজ রিপ্লাই, সামারাইজার ও রিসার্চ হেল্পার, যা ব্রাউজার এক্সটেনশনের মাধ্যমে ওয়েবে সর্বত্র কাজ করে।
- Missing data: Differences in features or usage limits between HyperWrite Premium and Ultra; Subscription duration (e.g. monthly) and renewal terms; Delivery time and how the subscription is delivered after payment; Refund or replacement policy; Supported browsers for the extension; Whether the official USD price comparison may be shown on the page (officialUSD is present but not used)

## /product/jenni-ai-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Jenni AI Plus (BDT 5190) or Pro (BDT 12490) in Bangladesh. Pay via bKash, Na)
  - Draft (EN): Buy Jenni AI Plus (BDT 5190) or Pro (BDT 12490) in Bangladesh. Pay via bKash, Nagad, Rocket or bank transfer. No international card needed.
- Draft (BN): Jenni AI Plus (BDT 5190) ও Pro (BDT 12490) কিনুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Jenni AI?
  - A (EN): You can pay with bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Jenni AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What is Jenni AI used for?
  - A (EN): Jenni AI is an AI writing assistant built for academic essays and papers. It offers autocomplete that writes alongside you, in-text citations from real sources, and paraphrasing tools.
  - Q (BN): Jenni AI কী কাজে ব্যবহার হয়?
  - A (BN): Jenni AI একাডেমিক প্রবন্ধ ও পেপারের জন্য তৈরি একটি AI রাইটিং অ্যাসিস্ট্যান্ট। এতে সাথে সাথে লেখার অটোকমপ্লিট, রিয়েল সোর্স থেকে সাইটেশন ও প্যারাফ্রেজিং টুল আছে।
- FAQ 3
  - Q (EN): What are the prices of Jenni AI Plus and Pro?
  - A (EN): Jenni AI Plus is BDT 5190 and Jenni AI Pro is BDT 12490. Both are listed as personal access.
  - Q (BN): Jenni AI Plus ও Pro-এর দাম কত?
  - A (BN): Jenni AI Plus-এর দাম BDT 5190 এবং Jenni AI Pro-এর দাম BDT 12490। দুটিই ব্যক্তিগত (personal) অ্যাক্সেস হিসেবে তালিকাভুক্ত।
- Missing data: Feature or usage-limit differences between Plus and Pro; Subscription duration / billing period for each price; Delivery or activation time (to be confirmed before payment); Refund or replacement policy; How the subscription is activated for the buyer; Customer support channel and hours

## /product/krisp-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide))
  - Draft (EN): Buy Krisp AI noise cancellation in Bangladesh. Core 2890 BDT, Advanced 5190 BDT. Pay with bKash, Nagad, Rocket or bank transfer, no intl card needed.
- Draft (BN): বাংলাদেশে Krisp AI নয়েজ ক্যান্সেলেশন কিনুন। Core ২৮৯০ BDT, Advanced ৫১৯০ BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Krisp?
  - A (EN): You can pay with bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Krisp-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What does Krisp do, and does it work with my calling app?
  - A (EN): Krisp is AI noise cancellation for calls. It removes background noise, echo and other voices from both sides of any call, and also provides meeting transcription and notes. It works with every calling app.
  - Q (BN): Krisp কী কাজ করে, এবং আমার কলিং অ্যাপে কি চলবে?
  - A (BN): Krisp কলের জন্য AI নয়েজ ক্যান্সেলেশন। এটি কলের দুই পাশ থেকেই ব্যাকগ্রাউন্ড শব্দ, ইকো ও অন্য কণ্ঠ দূর করে, সঙ্গে মিটিং ট্রান্সক্রিপশন ও নোটস দেয়। এটি সব কলিং অ্যাপে কাজ করে।
- FAQ 3
  - Q (EN): What are the prices of Krisp Core and Krisp Advanced?
  - A (EN): Krisp Core is 2890 BDT and Krisp Advanced is 5190 BDT. Both are personal access.
  - Q (BN): Krisp Core ও Krisp Advanced-এর দাম কত?
  - A (BN): Krisp Core ২৮৯০ BDT এবং Krisp Advanced ৫১৯০ BDT। দুটিই পার্সোনাল অ্যাক্সেস।
- Missing data: Difference in features or limits between Krisp Core and Krisp Advanced (e.g. meeting minutes, transcription limits); Subscription duration/billing period covered by the listed prices; Delivery time and how the subscription is delivered/activated; Refund or replacement policy; Whether the subscription is a new account or renewal on the buyer's own account; Supported devices/operating systems; Whether a free plan exists and how the shop price compares (no comparison written; officialUSD not used)

## /product/lalal-bangladesh

- English meta: **applied**
- Draft (BN): LALAL.AI Lite: গান থেকে ভোকাল ও ইনস্ট্রুমেন্ট আলাদা করুন। মাসে ৯০ ফাস্ট মিনিট, BDT 1990। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for LALAL.AI Lite?
  - A (EN): You can pay with bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): LALAL.AI Lite-এর জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ডের দরকার নেই।
- FAQ 2
  - Q (EN): What does the LALAL.AI Lite plan include and how much is it?
  - A (EN): LALAL.AI Lite is BDT 1990 and is for personal use on your own account. It splits a song into vocals and instruments with AI, with 90 minutes a month in the fast queue, a 2 GB upload limit per file and batch processing. Features, limits and prices are set by LALAL.AI and can change.
  - Q (BN): LALAL.AI Lite প্ল্যানে কী কী পাওয়া যায় এবং দাম কত?
  - A (BN): LALAL.AI Lite-এর দাম BDT 1990, আপনার নিজের অ্যাকাউন্টে ব্যক্তিগত ব্যবহারের জন্য। AI দিয়ে গান থেকে ভোকাল ও ইনস্ট্রুমেন্ট আলাদা করা যায়; ফাস্ট কিউতে মাসে ৯০ মিনিট, প্রতি ফাইলে ২ GB আপলোড সীমা ও ব্যাচ প্রসেসিং আছে। ফিচার, সীমা ও দাম LALAL.AI ঠিক করে এবং বদলাতে পারে।
- FAQ 3
  - Q (EN): How long does delivery take for LALAL.AI Lite?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): LALAL.AI Lite পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যানভেদে প্রোভাইডারের সেটআপের সময় আলাদা হয়।
- Missing data: Refund or cancellation policy for LALAL.AI Lite; Subscription duration and whether BDT 1990 is per month or another period; What happens after the 90 fast minutes are used up; Prices and details for plans other than Lite (the general LALAL.AI entry has no price); Supported audio file formats and output stem types; Concrete delivery time range (only 'confirmed on WhatsApp' is available)

## /product/linkedin-learning-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে LinkedIn Learning: হাজারো কোর্স ও প্রোফাইলে দেখানো সার্টিফিকেট। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): How much does LinkedIn Learning cost in Bangladesh?
  - A (EN): The provider sets plan pricing and changes it periodically, so we confirm the current price on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে LinkedIn Learning-এর দাম কত?
  - A (BN): প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম না দিয়ে অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How do I pay for LinkedIn Learning?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): LinkedIn Learning-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 3
  - Q (EN): How is LinkedIn Learning delivered?
  - A (EN): The delivery method and timeline are confirmed on WhatsApp when we quote the current price, since they depend on the plan and access model.
  - Q (BN): LinkedIn Learning কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময় প্ল্যান এবং অ্যাক্সেস মডেলের ওপর নির্ভর করে। তাই দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: Current price per plan (intentionally not published; confirmed on WhatsApp); Which plans/tiers are offered (data says only 'All Plans') and which include AI coaching; Plan duration/validity; Actual delivery method and timeline; Refund or replacement policy; Whether certificates are issued for every course; Course language and any subtitle availability

## /product/linkedin-premium-business-bangladesh

- English meta: **not applied** (validator: payment method outside the approved list in: Buy LinkedIn Premium Business in Bangladesh for BDT 8690. Pay via bKash, Nagad, )
  - Draft (EN): Buy LinkedIn Premium Business in Bangladesh for BDT 8690. Pay via bKash, Nagad, Rocket or bank transfer, with no international credit card required.
- Draft (BN): LinkedIn Premium Business কিনুন ৮৬৯০ টাকায়। বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for LinkedIn Premium Business?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): LinkedIn Premium Business-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does LinkedIn Premium Business include and what is the price?
  - A (EN): It is LinkedIn's business networking plan with unlimited profile browsing, more InMail, company growth insights and AI-assisted outreach for sales and business development. The price is BDT 8690.
  - Q (BN): LinkedIn Premium Business-এ কী কী আছে এবং দাম কত?
  - A (BN): এটি LinkedIn-এর বিজনেস নেটওয়ার্কিং প্ল্যান, যাতে আছে আনলিমিটেড প্রোফাইল ব্রাউজিং, বেশি InMail, কোম্পানি গ্রোথ ইনসাইট ও সেলস এবং বিজনেস ডেভেলপমেন্টের জন্য AI-সহায়ক আউটরিচ। দাম BDT 8690।
- FAQ 3
  - Q (EN): Is this a personal plan and how long does it last?
  - A (EN): TO-CONFIRM: The access type is listed as personal, but the subscription duration is missing from the data and must be confirmed.
  - Q (BN): এটি কি ব্যক্তিগত প্ল্যান এবং কত সময়ের জন্য চলবে?
  - A (BN): TO-CONFIRM: অ্যাক্সেস টাইপ personal (ব্যক্তিগত) দেওয়া আছে, তবে সাবস্ক্রিপশনের মেয়াদ ডেটায় নেই এবং নিশ্চিত করতে হবে।
- Missing data: Subscription duration (monthly/annual) and renewal terms; Delivery time and how the plan is activated, to be confirmed before payment; Refund or replacement policy; Whether it is activated on the buyer's own LinkedIn account or a new one; Exact included limits, e.g. number of InMail credits; Meaning of the 69.99 official USD price and whether any comparison may be shown; Account/login requirements for the buyer

## /product/linkedin-premium-career-bangladesh

- English meta: **applied**
- Draft (BN): LinkedIn Premium Career মাত্র ৳4490। প্রোফাইল ভিউয়ার, InMail, স্যালারি ইনসাইট, AI রাইটিং ও LinkedIn Learning। bKash বা Nagad-এ পেমেন্ট।
- FAQ 1
  - Q (EN): What does LinkedIn Premium Career include?
  - A (EN): It is LinkedIn's job-seeker plan. It lets you see who viewed your profile and includes InMail credits, salary insights, AI-powered profile and message writing, and full LinkedIn Learning access.
  - Q (BN): LinkedIn Premium Career প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): এটি LinkedIn-এর জব-সিকার প্ল্যান। এতে কারা আপনার প্রোফাইল দেখেছে তা জানা যায় এবং InMail ক্রেডিট, স্যালারি ইনসাইট, AI-চালিত প্রোফাইল ও মেসেজ রাইটিং এবং পূর্ণ LinkedIn Learning অ্যাক্সেস রয়েছে।
- FAQ 2
  - Q (EN): How can I pay for LinkedIn Premium Career in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশ থেকে LinkedIn Premium Career-এর পেমেন্ট কীভাবে করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How much does LinkedIn Premium Career cost, and is it a personal plan?
  - A (EN): The price is BDT 4490. The access type is listed as personal.
  - Q (BN): LinkedIn Premium Career-এর দাম কত এবং এটি কি পার্সোনাল প্ল্যান?
  - A (BN): দাম BDT 4490। অ্যাক্সেসের ধরন পার্সোনাল হিসেবে উল্লেখ করা আছে।
- Missing data: Subscription duration (e.g. 1 month or longer) and whether it renews; Delivery time and how activation is done after payment; Refund or replacement policy; Whether it is activated on the buyer's own LinkedIn account or a new one; Meaning of the officialUSD 39.99 figure (billing period) and any comparison to be shown; Eligibility restrictions (e.g. prior Premium trial or existing subscription); Usage limits such as InMail credit count per month; Support channel and after-sales support details

## /product/looka-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Get Looka, the AI logo and brand kit generator, in Bangladesh. Pay by bKash, Nag)
  - Draft (EN): Get Looka, the AI logo and brand kit generator, in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): Looka AI লোগো ও ব্র্যান্ড কিট বাংলাদেশে পান। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How much does Looka cost in Bangladesh?
  - A (EN): Looka plan pricing is set by the provider and changes periodically, so the current price is confirmed on WhatsApp before you order instead of being published here.
  - Q (BN): বাংলাদেশে Looka-এর দাম কত?
  - A (BN): Looka-এর প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই অর্ডারের আগে WhatsApp-এ বর্তমান দাম জানিয়ে নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How do I pay for Looka?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Looka-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How is Looka delivered?
  - A (EN): The delivery method and timeline are confirmed on WhatsApp when the current price is quoted, since they depend on the plan and access model.
  - Q (BN): Looka কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময়সীমা প্ল্যান ও অ্যাক্সেস মডেলের উপর নির্ভর করে। তাই দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: Current Looka price in BDT (data gives none; confirmed on WhatsApp); Which specific plans are offered (data says tier 'All Plans' only); Delivery method and timeline details; Refund or cancellation policy; Subscription duration and renewal terms; What the brand kit includes in detail and any usage limits or file formats; Whether logos can be used commercially and who owns them; Support or after-sales help details

## /product/ltx-studio-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide))
  - Draft (EN): Buy LTX Studio in Bangladesh: Lite BDT 2690, Standard BDT 5990, Pro BDT 21390. Pay by bKash, Nagad, Rocket or bank transfer, no intl card needed.
- Draft (BN): বাংলাদেশে LTX Studio কিনুন: Lite ২৬৯০, Standard ৫৯৯০, Pro ২১৩৯০ টাকা। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for LTX Studio in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে LTX Studio-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What does LTX Studio do, and what is the price of each plan?
  - A (EN): LTX Studio is an AI filmmaking studio from Lightricks that turns a script or idea into a full storyboard with consistent characters, shots, voice and music, then renders scenes. It is built for narrative video, not just clips. Prices: Lite BDT 2690, Standard BDT 5990, Pro BDT 21390.
  - Q (BN): LTX Studio দিয়ে কী করা যায় এবং প্রতিটি প্ল্যানের দাম কত?
  - A (BN): LTX Studio হলো Lightricks-এর AI ফিল্মমেকিং স্টুডিও, যা স্ক্রিপ্ট বা আইডিয়া থেকে কনসিসটেন্ট ক্যারেক্টার, শট, ভয়েস ও মিউজিকসহ স্টোরিবোর্ড তৈরি করে এবং দৃশ্য রেন্ডার করে। এটি শুধু ক্লিপ নয়, narrative video-র জন্য তৈরি। দাম: Lite ২৬৯০ টাকা (BDT 2690), Standard ৫৯৯০ টাকা (BDT 5990), Pro ২১৩৯০ টাকা (BDT 21390)।
- FAQ 3
  - Q (EN): What is the difference between Lite, Standard and Pro?
  - A (EN): TO-CONFIRM: usage limits, credits, resolution and feature differences between the Lite, Standard and Pro tiers are not in the data.
  - Q (BN): Lite, Standard ও Pro প্ল্যানের মধ্যে পার্থক্য কী?
  - A (BN): TO-CONFIRM: Lite, Standard ও Pro প্ল্যানের ব্যবহারসীমা, ক্রেডিট, রেজোলিউশন ও ফিচারের পার্থক্য ডেটায় নেই।
- Missing data: Differences between Lite, Standard and Pro (credits, generation limits, resolution, export, commercial use); Subscription duration and renewal terms; Delivery time and how access is delivered after payment; Refund or replacement policy; Whether the subscription is on the buyer's own account or a new one (accessType only says personal); Meaning of officialUSD relative to the BDT price (not to be compared without approval)

## /product/magnific-ai-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Magnific AI কিনুন: Premium ২৯৯০, Plus ৬৩৯০, Pro ১৫৩৯০ টাকা। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): How do I pay for Magnific AI in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Magnific AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What are the Magnific AI plans and prices?
  - A (EN): Three plans are listed: Magnific AI Premium at 2990 BDT, Magnific AI Plus at 6390 BDT and Magnific AI Pro at 15390 BDT. All are personal access.
  - Q (BN): Magnific AI-এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): তিনটি প্ল্যান আছে: Magnific AI Premium ২৯৯০ টাকা (BDT), Magnific AI Plus ৬৩৯০ টাকা (BDT) এবং Magnific AI Pro ১৫৩৯০ টাকা (BDT)। সবগুলো personal access।
- FAQ 3
  - Q (EN): What is Magnific AI used for?
  - A (EN): It is an AI image upscaler and enhancer known for adding realistic detail while enlarging. It is widely used to sharpen AI-generated art, product photos and portraits for print and web.
  - Q (BN): Magnific AI কী কাজে ব্যবহার হয়?
  - A (BN): এটি একটি AI ইমেজ আপস্কেলার ও এনহ্যান্সার, যা ছবি বড় করার সময় বাস্তবসম্মত ডিটেইল যোগ করে। AI-generated আর্ট, প্রোডাক্ট ফটো ও পোর্ট্রেট প্রিন্ট ও ওয়েবের জন্য শার্প করতে এটি বহুল ব্যবহৃত।
- Missing data: Subscription duration (monthly/yearly) for each tier; Differences between Premium, Plus and Pro (credits, upscale limits, resolution caps); Delivery time and how the plan is delivered after payment; Refund or replacement policy; Whether commercial use is allowed; Setup or activation steps after purchase

## /product/marketmuse-bangladesh

- English meta: **applied**
- Draft (BN): MarketMuse এখন Siteimprove-এর অংশ, আলাদা প্ল্যান বিক্রি হয় না। কনটেন্ট রিসার্চের চালু বিকল্প জানতে WhatsApp-এ মেসেজ করুন।
- FAQ 1
  - Q (EN): Can I still buy a MarketMuse plan?
  - A (EN): No. MarketMuse is now part of Siteimprove and no longer sells its own plans on marketmuse.com.
  - Q (BN): আমি কি এখনও MarketMuse প্ল্যান কিনতে পারি?
  - A (BN): না। MarketMuse এখন Siteimprove-এর অংশ এবং marketmuse.com-এ আলাদা প্ল্যান আর বিক্রি হয় না।
- FAQ 2
  - Q (EN): What can I do if I need content research and optimization?
  - A (EN): Message us on WhatsApp and we will suggest a tool that is currently available.
  - Q (BN): কনটেন্ট রিসার্চ ও অপ্টিমাইজেশনের জন্য আমি কী করতে পারি?
  - A (BN): WhatsApp-এ আমাদের মেসেজ করুন। আমরা বর্তমানে চালু আছে এমন একটি টুলের পরামর্শ দেব।
- FAQ 3
  - Q (EN): What is the price of MarketMuse in BDT?
  - A (EN): TO-CONFIRM: No price is listed in PAGE_DATA, and the page says MarketMuse plans are no longer sold.
  - Q (BN): MarketMuse-এর দাম বাংলাদেশি টাকায় কত?
  - A (BN): TO-CONFIRM: PAGE_DATA-তে কোনো দাম নেই, এবং পেজ অনুযায়ী MarketMuse-এর প্ল্যান আর বিক্রি হয় না।
- Missing data: BDT price (none listed; likely not applicable since plans are discontinued); Which alternative tools AI Premium Shop would suggest and their prices; WhatsApp contact number or link for the page; Whether Siteimprove offers any MarketMuse-related plan and how a buyer could access it; Reply time for WhatsApp enquiries

## /product/mistral-le-chat-pro-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide))
  - Draft (EN): Buy Mistral Le Chat Pro in Bangladesh for 2690 BDT, or the Student plan for 1390 BDT. Pay with bKash, Nagad, Rocket or bank transfer, no intl card needed.
- Draft (BN): Mistral Le Chat Pro বাংলাদেশে ২৬৯০ BDT, স্টুডেন্ট প্ল্যান ১৩৯০ BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How can I pay for Mistral Le Chat Pro in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required. The same payment methods are listed for the Student plan.
  - Q (BN): বাংলাদেশে Mistral Le Chat Pro-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না। স্টুডেন্ট প্ল্যানের জন্যও একই পেমেন্ট পদ্ধতি দেওয়া আছে।
- FAQ 2
  - Q (EN): Who can buy Mistral Le Chat Pro Student at 1390 BDT?
  - A (EN): Only students who pass Mistral's own verification. Mistral limits the student price to 12 months and to people who have not used its paid plan before. It runs on your own account, and features, limits and prices are set by Mistral AI and can change.
  - Q (BN): ১৩৯০ BDT-তে Mistral Le Chat Pro Student কারা কিনতে পারবেন?
  - A (BN): শুধু যারা Mistral-এর নিজস্ব স্টুডেন্ট যাচাই পাস করবেন। Mistral এই স্টুডেন্ট দাম সর্বোচ্চ ১২ মাস দেয় এবং আগে পেইড প্ল্যান ব্যবহার করেননি এমন ব্যক্তিদের জন্য। এটি আপনার নিজের অ্যাকাউন্টে চলে, আর ফিচার, সীমা ও দাম Mistral AI ঠিক করে এবং পরিবর্তন হতে পারে।
- FAQ 3
  - Q (EN): How long does delivery take for Mistral Le Chat Pro Student?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Mistral Le Chat Pro Student ডেলিভারি হতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডার সেটআপের সময় আলাদা হয়।
- Missing data: Delivery time for the standard Mistral Le Chat Pro (2690 BDT) plan; Refund or cancellation policy; Subscription duration/renewal terms for the Pro plan (billing period); Whether the Pro plan runs on the buyer's own account or a new one (accessType says personal, but setup steps are not described); Usage limits and model names for Pro (not stated in data); What a buyer needs to provide to start the order; Support/contact details beyond WhatsApp mention

## /product/motion-array-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Motion Array: Premiere Pro ও After Effects টেমপ্লেট, ফুটেজ, মিউজিক ও প্লাগিন। bKash, Nagad বা Rocket-এ পেমেন্ট। ২৬৯০ BDT থেকে।
- FAQ 1
  - Q (EN): How do I pay for Motion Array in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Motion Array-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What do I get with Motion Array and which plans are available?
  - A (EN): It is an all-in-one subscription for video creators with Premiere Pro and After Effects templates, presets, stock footage, music and plugins from the Artlist family. Plans: AI Voiceover at 2690 BDT, Video Templates at 4190 BDT, and Everything at 6890 BDT. All are personal access.
  - Q (BN): Motion Array-তে কী কী পাব এবং কোন প্ল্যানগুলো আছে?
  - A (BN): এটি ভিডিও ক্রিয়েটরদের জন্য অল-ইন-ওয়ান সাবস্ক্রিপশন, যেখানে Artlist পরিবারের Premiere Pro ও After Effects টেমপ্লেট, প্রিসেট, স্টক ফুটেজ, মিউজিক ও প্লাগিন আছে। প্ল্যান: AI Voiceover ২৬৯০ BDT, Video Templates ৪১৯০ BDT এবং Everything ৬৮৯০ BDT। সবগুলো ব্যক্তিগত (personal) অ্যাক্সেস।
- FAQ 3
  - Q (EN): TO-CONFIRM: How long does delivery take, and what is the subscription duration and refund policy?
  - A (EN): TO-CONFIRM: delivery time, subscription duration and refund policy are not in PAGE_DATA.
  - Q (BN): ডেলিভারিতে কত সময় লাগে, সাবস্ক্রিপশনের মেয়াদ কত এবং রিফান্ড নীতি কী?
  - A (BN): TO-CONFIRM: ডেলিভারি সময়, সাবস্ক্রিপশনের মেয়াদ ও রিফান্ড নীতির তথ্য PAGE_DATA-তে নেই।
- Missing data: Delivery time and how delivery works after payment; Subscription duration (monthly/annual) and renewal terms; Refund or replacement policy; Differences between the three tiers (what AI Voiceover, Video Templates and Everything each include); Whether the AI Voiceover tier includes any voiceover limits or languages (including Bangla); Commercial usage and licensing terms for templates, footage and music; Why officialUSD prices exist in data but are not to be compared or shown on the page (confirm display policy); Support channel and hours

## /product/moz-pro-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Moz Pro in Bangladesh: keyword research, link analysis and rank tracking. Pay vi)
  - Draft (EN): Moz Pro in Bangladesh: keyword research, link analysis and rank tracking. Pay via bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): বাংলাদেশে Moz Pro: কিওয়ার্ড রিসার্চ, লিংক বিশ্লেষণ ও র‍্যাংক ট্র্যাকিং। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Moz Pro?
  - A (EN): You can pay with bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Moz Pro-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): What can I do with Moz Pro?
  - A (EN): Moz Pro is an SEO software suite with keyword research, link analysis with Domain Authority metrics, rank tracking and on-page optimization recommendations.
  - Q (BN): Moz Pro দিয়ে কী কী করা যায়?
  - A (BN): Moz Pro একটি SEO সফটওয়্যার স্যুট, যেখানে আছে কিওয়ার্ড রিসার্চ, Domain Authority-সহ লিংক বিশ্লেষণ, র‍্যাংক ট্র্যাকিং এবং অন-পেজ অপটিমাইজেশনের সুপারিশ।
- FAQ 3
  - Q (EN): What are the Moz Pro prices in Bangladesh?
  - A (EN): Moz Pro Standard is 16890 BDT, Moz Pro Medium is 30590 BDT and Moz Pro Large is 50990 BDT. All three are listed as personal access.
  - Q (BN): বাংলাদেশে Moz Pro-এর দাম কত?
  - A (BN): Moz Pro Standard-এর দাম 16890 BDT, Moz Pro Medium-এর দাম 30590 BDT এবং Moz Pro Large-এর দাম 50990 BDT। তিনটিই personal access হিসেবে তালিকাভুক্ত।
- Missing data: What differs between Standard, Medium and Large (limits on keywords, tracked sites, campaigns, users); Billing period the prices cover (monthly, yearly or other); Delivery time and how access is delivered after payment; Refund or replacement policy; Whether a free trial exists; What exactly 'personal' access means for the buyer; Support or after-sales contact details

## /product/napkin-ai-bangladesh

- English meta: **applied**
- Draft (BN): Napkin AI Plus (২২৯০ BDT) ও Pro (৫১৯০ BDT) কিনুন। লেখা থেকে এডিটযোগ্য ডায়াগ্রাম ও ইনফোগ্রাফিক। bKash, Nagad বা Rocket-এ পেমেন্ট।
- FAQ 1
  - Q (EN): How do I pay for Napkin AI in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Napkin AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 2
  - Q (EN): What does Napkin AI do?
  - A (EN): It turns written text into visuals. Paste a paragraph and get editable diagrams, flowcharts and infographics for docs, decks and social posts.
  - Q (BN): Napkin AI কী কাজ করে?
  - A (BN): এটি লেখা থেকে ভিজ্যুয়াল তৈরি করে। প্যারাগ্রাফ পেস্ট করলে ডক, ডেক ও সোশ্যাল পোস্টের জন্য এডিটযোগ্য ডায়াগ্রাম, ফ্লোচার্ট ও ইনফোগ্রাফিক পাওয়া যায়।
- FAQ 3
  - Q (EN): What are the prices of Napkin AI Plus and Pro?
  - A (EN): Napkin AI Plus is 2290 BDT and Napkin AI Pro is 5190 BDT. Both are personal access plans.
  - Q (BN): Napkin AI Plus ও Pro-এর দাম কত?
  - A (BN): Napkin AI Plus-এর দাম ২২৯০ BDT এবং Napkin AI Pro-এর দাম ৫১৯০ BDT। দুটিই personal access।
- Missing data: Feature and usage-limit differences between Plus and Pro; Subscription duration/billing period for each price; Delivery time and how the plan is delivered, to be confirmed before payment; Refund or replacement policy; Whether a free Napkin AI tier exists and how it compares; Export formats and commercial-use terms; How the plan is activated (own account vs new account)

## /product/ocoya-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide))
  - Draft (EN): Buy Ocoya in Bangladesh: Starter BDT 6990, Team BDT 19290, Agency BDT 48490. Pay by bKash, Nagad, Rocket or bank transfer, no intl card needed.
- Draft (BN): বাংলাদেশে Ocoya কিনুন: Starter ৳6990, Team ৳19290, Agency ৳48490। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Ocoya?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Ocoya-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does Ocoya do and what plans are available?
  - A (EN): Ocoya is an AI social media management platform: generate captions and graphics, schedule across all major networks and track performance from one dashboard. Plans listed: Starter at BDT 6990, Team at BDT 19290 and Agency at BDT 48490.
  - Q (BN): Ocoya দিয়ে কী করা যায় এবং কী কী প্ল্যান আছে?
  - A (BN): Ocoya একটি AI সোশ্যাল মিডিয়া ম্যানেজমেন্ট প্ল্যাটফর্ম: ক্যাপশন ও গ্রাফিক্স তৈরি, সব নেটওয়ার্কে শিডিউল ও পারফরম্যান্স ট্র্যাকিং এক ড্যাশবোর্ড থেকে। প্ল্যান: Starter ৳6990, Team ৳19290 এবং Agency ৳48490।
- FAQ 3
  - Q (EN): What type of access do the Ocoya plans give?
  - A (EN): All three plans (Starter, Team and Agency) are listed with personal access.
  - Q (BN): Ocoya প্ল্যানগুলোতে কী ধরনের অ্যাক্সেস পাওয়া যায়?
  - A (BN): Starter, Team ও Agency, তিনটি প্ল্যানই personal অ্যাক্সেস হিসেবে তালিকাভুক্ত।
- Missing data: Delivery time and how the plan is delivered after payment; Refund or replacement policy; Differences between Starter, Team and Agency (seats, social accounts, post limits, AI credits); Subscription duration (monthly/yearly) that the BDT prices cover; Which social networks are supported; Whether the plan is a new account or an upgrade of the buyer's own account; Meaning of officialUSD figures and whether they may be shown publicly; Support/after-sales contact details

## /product/paperpal-bangladesh

- English meta: **applied**
- Draft (BN): Paperpal AI একাডেমিক রাইটিং অ্যাসিস্ট্যান্ট: ভাষা সম্পাদনা, জার্নাল-সাবমিশন চেক, প্যারাফ্রেজিং। bKash, Nagad বা Rocket-এ পেমেন্ট করুন।
- FAQ 1
  - Q (EN): How much does Paperpal cost in Bangladesh?
  - A (EN): Paperpal plan pricing is set by the provider and changes periodically, so the current price is confirmed on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে Paperpal-এর দাম কত?
  - A (BN): Paperpal-এর প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম প্রকাশ না করে অর্ডারের আগে WhatsApp-এ বর্তমান দাম জানানো হয়।
- FAQ 2
  - Q (EN): How can I pay for Paperpal in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Paperpal-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How is Paperpal delivered?
  - A (EN): The delivery method and timeline are confirmed on WhatsApp when we quote the current price, since they depend on the plan and access model.
  - Q (BN): Paperpal কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময়সীমা প্ল্যান ও অ্যাক্সেস মডেলের ওপর নির্ভর করে, তাই বর্তমান দাম জানানোর সময় WhatsApp-এ নিশ্চিত করা হয়।
- Missing data: Actual plan prices in BDT (only confirmed on WhatsApp); Specific plan names and what each includes (tier is only 'All Plans'); Subscription duration options; Delivery method and timeline details; Refund or support policy; Usage limits such as word or document caps; Whether the subscription is on the buyer's own account or a new one (accessType is only 'personal')

## /product/pitch-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Pitch Plus মাত্র 2290 BDT। টেমপ্লেট, রিয়েল-টাইম কোলাবরেশন ও ভিউ অ্যানালিটিক্স। bKash বা Nagad-এ পেমেন্ট করুন।
- FAQ 1
  - Q (EN): How do I pay for Pitch?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Pitch-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): How much does Pitch Plus cost?
  - A (EN): Pitch Plus is listed at 2290 BDT. The official price is listed as 12 USD.
  - Q (BN): Pitch Plus-এর দাম কত?
  - A (BN): Pitch Plus-এর দাম 2290 BDT। অফিশিয়াল মূল্য 12 USD হিসেবে তালিকাভুক্ত।
- FAQ 3
  - Q (EN): What can I do with Pitch Plus?
  - A (EN): Pitch Plus is presentation software for teams. It offers templates, real-time collaboration, analytics on who viewed your deck, and AI-assisted first drafts. The access type is personal.
  - Q (BN): Pitch Plus দিয়ে কী করা যায়?
  - A (BN): Pitch Plus টিমের জন্য প্রেজেন্টেশন সফটওয়্যার। এতে টেমপ্লেট, রিয়েল-টাইম কোলাবরেশন, কে আপনার ডেক দেখেছে তার অ্যানালিটিক্স এবং AI ড্রাফটের সুবিধা আছে। অ্যাক্সেসের ধরন personal।
- Missing data: Delivery time and how the subscription is delivered after payment; Refund or replacement policy; Subscription duration (e.g. monthly or yearly) for the 2290 BDT price; What the personal access type means in practice (own account vs. upgrade of existing account); Whether other Pitch tiers exist and how they differ; Plan limits (number of presentations, team members, storage); Whether the 12 USD official price is monthly or annual

## /product/playground-ai-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide))
  - Draft (EN): Playground AI in Bangladesh: create graphics, posters and product mockups from text. Pay by bKash, Nagad, Rocket or bank transfer, no intl card needed.
- Draft (BN): বাংলাদেশে Playground AI: টেক্সট থেকে গ্রাফিক্স, পোস্টার ও মকআপ তৈরি করুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How much does Playground AI cost in Bangladesh?
  - A (EN): Plan pricing is set by the provider and changes periodically, so the current price is confirmed on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে Playground AI-এর দাম কত?
  - A (BN): প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং মাঝে মাঝে বদলায়। তাই পুরনো হয়ে যাওয়া দাম না দিয়ে অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How do I pay for Playground AI?
  - A (EN): You can pay via bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Playground AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): What can I create with Playground AI?
  - A (EN): It is an AI image creation and editing platform where you can generate graphics, posters and product mockups from text, with templates aimed at practical design work rather than only art.
  - Q (BN): Playground AI দিয়ে কী তৈরি করা যায়?
  - A (BN): এটি একটি AI ইমেজ তৈরি ও এডিটিং প্ল্যাটফর্ম, যেখানে টেক্সট থেকে গ্রাফিক্স, পোস্টার ও মকআপ তৈরি করা যায়। শুধু আর্ট নয়, বাস্তব ডিজাইন কাজের জন্যও টেমপ্লেট রয়েছে।
- Missing data: Current price in BDT for Playground AI (only confirmed on WhatsApp); Delivery method and timeline (confirmed on WhatsApp at quote time); Refund or replacement policy; What 'All Plans' tier includes and which plans are actually offered; Usage limits, image generation quotas and commercial-use terms; Subscription duration options; What 'personal' access type means for the buyer in practice

## /product/playht-bangladesh

- English meta: **applied**
- Draft (BN): ২৮ নভেম্বর ২০২৬-এ play.ht খোলা যায়নি, তাই PlayHT অর্ডার আপাতত বন্ধ। চালু AI ভয়েস টুলের বিকল্প জানতে WhatsApp করুন।
- FAQ 1
  - Q (EN): Can I order PlayHT from AI Premium Shop right now?
  - A (EN): No. The PlayHT website (play.ht) could not be reached when we checked on 28 Nov 2026, so we are not taking PlayHT orders at the moment.
  - Q (BN): আমি কি এখন AI Premium Shop থেকে PlayHT অর্ডার করতে পারব?
  - A (BN): না। ২৮ নভেম্বর ২০২৬-এ যাচাইয়ের সময় PlayHT-এর ওয়েবসাইট (play.ht) খোলা যায়নি, তাই আপাতত PlayHT-এর অর্ডার নেওয়া হচ্ছে না।
- FAQ 2
  - Q (EN): I need AI voice generation. What can I do?
  - A (EN): Message us on WhatsApp and we will suggest a tool that is currently available.
  - Q (BN): আমার AI ভয়েস তৈরির টুল দরকার। আমি কী করতে পারি?
  - A (BN): WhatsApp-এ আমাদের মেসেজ করুন। বর্তমানে চালু আছে এমন একটি টুলের পরামর্শ আমরা দেব।
- FAQ 3
  - Q (EN): What is the price of PlayHT and when will orders reopen?
  - A (EN): TO-CONFIRM: PlayHT price in BDT and whether or when PlayHT orders will resume.
  - Q (BN): PlayHT-এর দাম কত এবং অর্ডার আবার কবে চালু হবে?
  - A (BN): TO-CONFIRM: PlayHT-এর BDT দাম এবং অর্ডার আবার চালু হবে কি না বা কবে।
- Missing data: PlayHT price in BDT (no pricing in PAGE_DATA); Whether and when PlayHT orders will resume; Which alternative AI voice tools are currently offered, with prices; What the capabilities 'tts' and 'voice-clone' mean for this listing, plus plan limits; WhatsApp contact number/link for the page; Delivery and refund details, if orders reopen

## /product/plus-ai-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Plus AI কিনুন: Google Slides ও PowerPoint-এ প্রম্পট থেকে পূর্ণ ডেক। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট। ২৬৯০ BDT থেকে।
- FAQ 1
  - Q (EN): How can I pay for Plus AI in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Plus AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does Plus AI do and which tools does it work in?
  - A (EN): Plus AI is an AI presentation maker that works inside Google Slides and PowerPoint. You can generate full decks from a prompt or document, then edit them natively in the tools you already use.
  - Q (BN): Plus AI কী করে এবং কোন টুলে কাজ করে?
  - A (BN): Plus AI একটি AI প্রেজেন্টেশন মেকার, যা Google Slides ও PowerPoint-এর ভিতরে কাজ করে। প্রম্পট বা ডকুমেন্ট থেকে সম্পূর্ণ ডেক তৈরি করে আপনার পরিচিত টুলেই এডিট করা যায়।
- FAQ 3
  - Q (EN): What are the Plus AI plans and prices?
  - A (EN): Plus AI Basic is 2690 BDT, Plus AI Pro is 4290 BDT and Plus AI Max is 40990 BDT. All three are personal access.
  - Q (BN): Plus AI-এর প্ল্যান ও দাম কত?
  - A (BN): Plus AI Basic ২৬৯০ BDT, Plus AI Pro ৪২৯০ BDT এবং Plus AI Max ৪০৯৯০ BDT। তিনটিই ব্যক্তিগত (personal) অ্যাক্সেস।
- Missing data: What differs between Basic, Pro and Max (usage limits, features); Subscription duration/billing period for each price; Delivery time and how access is delivered after payment; Refund or replacement policy; Whether prices are monthly or yearly (officialUSD 15/25/240 is given without period); Whether it works for Google Slides and PowerPoint on all plans or any device/version requirements

## /product/predis-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Predis.ai in Bangladesh: Core at 5490 BDT, Rise at 13490 BDT. Pay by bKash, )
  - Draft (EN): Buy Predis.ai in Bangladesh: Core at 5490 BDT, Rise at 13490 BDT. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): বাংলাদেশে Predis.ai কিনুন: Core ৫৪৯০ BDT, Rise ১৩৪৯০ BDT। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Predis.ai in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Predis.ai এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does Predis.ai do?
  - A (EN): It is an AI social media content generator that turns a one-line idea into ready-to-post creatives, carousels, reels and captions, with scheduling and competitor analysis built in.
  - Q (BN): Predis.ai দিয়ে কী করা যায়?
  - A (BN): এটি একটি AI সোশ্যাল মিডিয়া কনটেন্ট জেনারেটর, যা এক লাইনের আইডিয়া থেকে পোস্ট, ক্যারাউসেল, রিল ও ক্যাপশন তৈরি করে। এতে শিডিউলিং এবং কম্পিটিটর অ্যানালাইসিসও আছে।
- FAQ 3
  - Q (EN): What are the Predis.ai plans and prices?
  - A (EN): Predis.ai Core is 5490 BDT and Predis.ai Rise is 13490 BDT. Both are personal access plans.
  - Q (BN): Predis.ai এর কোন প্ল্যানের দাম কত?
  - A (BN): Predis.ai Core ৫৪৯০ BDT এবং Predis.ai Rise ১৩৪৯০ BDT। দুটিই পার্সোনাল অ্যাকসেস প্ল্যান।
- Missing data: Billing period (monthly/yearly) for the listed prices; Differences between Core and Rise (credits, posts, brands, limits); Delivery time and how the subscription is delivered; Refund or replacement policy; Whether a free trial is available; How officialUSD values (32, 79) should be presented, if at all; Renewal and cancellation terms; Account setup and access method (what the buyer receives)

## /product/qodo-bangladesh

- English meta: **applied**
- Draft (BN): Qodo Pro Team: ২,০০০ ক্রেডিটের প্যাক BDT 5190, প্রায় ১৯টি পুল-রিকোয়েস্ট রিভিউ। bKash, Nagad বা Rocket-এ পেমেন্ট করা যায়।
- FAQ 1
  - Q (EN): What do I get with Qodo Pro Team and what does it cost?
  - A (EN): The Qodo Pro Team 2,000-credit pack for AI code review costs BDT 5190 and covers about 19 pull-request reviews. It runs on your own account. Features, limits and prices are set by Qodo and can change.
  - Q (BN): Qodo Pro Team-এ কী পাব এবং দাম কত?
  - A (BN): AI কোড রিভিউয়ের জন্য Qodo Pro Team-এর ২,০০০ ক্রেডিটের প্যাকের দাম BDT 5190, যা দিয়ে প্রায় ১৯টি পুল-রিকোয়েস্ট রিভিউ হয়। এটি আপনার নিজের অ্যাকাউন্টে চলে। ফিচার, সীমা ও দাম Qodo নির্ধারণ করে এবং বদলাতে পারে।
- FAQ 2
  - Q (EN): How can I pay for Qodo Pro Team from Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): বাংলাদেশ থেকে Qodo Pro Team-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How long does delivery take for Qodo Pro Team?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Qodo Pro Team পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যানভেদে প্রোভাইডারের সেটআপ সময় আলাদা হয়।
- Missing data: Refund or cancellation policy; What one credit covers and how credits are used beyond the 'about 19 pull-request reviews' estimate; Whether the 2,000 credits renew monthly and how a pack is renewed or topped up (capabilities say '2,000 credits a month' but the description calls it a pack); Maximum team size or number of members per pack; Supported Git platforms, IDEs and programming languages; Prices for other Qodo plans (the generic Qodo variant has no price); How account setup works for the buyer and what details are needed from them; WhatsApp contact number or link for the page

## /product/read-ai-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy Read AI Pro (3390 BDT) or Enterprise (5090 BDT) in Bangladesh. Pay with bKas)
  - Draft (EN): Buy Read AI Pro (3390 BDT) or Enterprise (5090 BDT) in Bangladesh. Pay with bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): Read AI Pro (3390 BDT) বা Enterprise (5090 BDT) কিনুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Read AI in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Read AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does Read AI do, and what are the plan prices?
  - A (EN): Read AI is an AI copilot for meetings, email and messaging, with summaries, speaker coaching metrics and workflow reports that connect meetings to your inbox and chats. Read AI Pro costs 3390 BDT and Read AI Enterprise costs 5090 BDT.
  - Q (BN): Read AI কী কাজ করে এবং প্ল্যানগুলোর দাম কত?
  - A (BN): Read AI মিটিং, ইমেইল ও মেসেজিংয়ের জন্য একটি AI কোপাইলট, যাতে সামারি, স্পিকার কোচিং মেট্রিকস ও ওয়ার্কফ্লো রিপোর্ট আছে, যা মিটিংকে আপনার ইনবক্স ও চ্যাটের সঙ্গে যুক্ত করে। Read AI Pro-এর দাম 3390 BDT এবং Read AI Enterprise-এর দাম 5090 BDT।
- FAQ 3
  - Q (EN): What is the difference between Read AI Pro and Enterprise?
  - A (EN): TO-CONFIRM: feature, limit and usage differences between the Pro and Enterprise tiers are not in the page data. Only the prices differ in the data we have: 3390 BDT for Pro and 5090 BDT for Enterprise.
  - Q (BN): Read AI Pro ও Enterprise-এর মধ্যে পার্থক্য কী?
  - A (BN): TO-CONFIRM: Pro ও Enterprise টিয়ারের ফিচার, লিমিট ও ব্যবহারের পার্থক্য পেজ ডেটায় নেই। বর্তমান ডেটায় শুধু দামের পার্থক্য আছে: Pro 3390 BDT এবং Enterprise 5090 BDT।
- Missing data: Feature and limit differences between Read AI Pro and Enterprise; Subscription duration and renewal terms; Delivery time after payment; Refund or replacement policy; How access is set up for the buyer (personal account details, which email is used); Supported meeting platforms (e.g. which video tools work); Whether Enterprise suits teams or only individuals; Language support, including Bangla meetings; Why the BDT price differs from the official USD price (officialUSD is in the data but must not be compared)

## /product/relayapp-bangladesh

- English meta: **applied**
- Draft (BN): Relay.app সেপ্টেম্বর ২০২৬-এ বন্ধ হয়ে গেছে, আর কেনা যায় না। ওয়ার্কফ্লো অটোমেশনের চালু বিকল্পের জন্য AI Premium Shop-কে WhatsApp করুন।
- FAQ 1
  - Q (EN): Can I still buy Relay.app?
  - A (EN): No. According to its own website, Relay.app shut down in September 2026, so it can no longer be purchased.
  - Q (BN): আমি কি এখনও Relay.app কিনতে পারি?
  - A (BN): না। Relay.app নিজের ওয়েবসাইটের ঘোষণা অনুযায়ী সেপ্টেম্বর ২০২৬-এ বন্ধ হয়ে গেছে, তাই এটি আর কেনা যায় না।
- FAQ 2
  - Q (EN): I need workflow automation. What should I do?
  - A (EN): Message us on WhatsApp and we will suggest a tool that is currently available.
  - Q (BN): আমার ওয়ার্কফ্লো অটোমেশন দরকার। কী করব?
  - A (BN): WhatsApp-এ আমাদের মেসেজ করুন। বর্তমানে চালু আছে এমন একটি টুল আমরা সাজেস্ট করব।
- FAQ 3
  - Q (EN): What was Relay.app used for?
  - A (EN): Relay.app was listed under the ai-workspace category, with capabilities including automation, agents and approvals. It can no longer be purchased.
  - Q (BN): Relay.app কী কাজে ব্যবহৃত হতো?
  - A (BN): Relay.app ai-workspace ক্যাটাগরিতে ছিল এবং এর সক্ষমতার মধ্যে ছিল automation, agents ও approvals। এটি আর কেনা যায় না।
- Missing data: Which replacement workflow automation tools are currently available and their BDT prices; Whether existing Relay.app subscribers have any refund or support options; Exact shutdown date in September 2026; WhatsApp contact number or link for the page; Whether this page should stay live, be redirected, or be marked as discontinued

## /product/resemble-ai-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Get Resemble AI voice cloning and speech generation in Bangladesh. Pay with bKas)
  - Draft (EN): Get Resemble AI voice cloning and speech generation in Bangladesh. Pay with bKash, Nagad, Rocket or bank transfer; no international card needed.
- Draft (BN): বাংলাদেশে Resemble AI ভয়েস ক্লোনিং ও স্পিচ জেনারেশন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How much does Resemble AI cost in Bangladesh?
  - A (EN): Plan pricing is set by the provider and changes periodically, so the current price is confirmed on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে Resemble AI-এর দাম কত?
  - A (BN): প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম না দিয়ে অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How do I pay for Resemble AI?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Resemble AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How is Resemble AI delivered?
  - A (EN): The delivery method and timeline are confirmed on WhatsApp when we quote the current price, since they depend on the plan and access model.
  - Q (BN): Resemble AI কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময় প্ল্যান এবং অ্যাক্সেস মডেলের ওপর নির্ভর করে, তাই দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: Current price in BDT for each plan; Specific plan names and what each includes; Usage limits (e.g. voice clones, characters or minutes); Supported languages, including whether Bangla is supported; Delivery timeline and method; Refund or support policy; What 'personal' access type means in practice (own account or not); Recording requirements for creating a custom voice

## /product/rytr-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে Rytr কিনুন: Lite BDT 1890, Personal BDT 3290, Pro BDT 8390। ৩০+ ভাষায় ৪০+ টেমপ্লেট। bKash, Nagad বা Rocket-এ পেমেন্ট।
- FAQ 1
  - Q (EN): How do I pay for Rytr in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Rytr-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What are the Rytr plans and their prices?
  - A (EN): Rytr is listed in three tiers: Lite at BDT 1890, Personal at BDT 3290 and Pro at BDT 8390.
  - Q (BN): Rytr-এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): Rytr তিনটি টিয়ারে আছে: Lite BDT 1890, Personal BDT 3290 এবং Pro BDT 8390।
- FAQ 3
  - Q (EN): What can I write with Rytr?
  - A (EN): Rytr is an AI writing assistant with 40+ content templates for emails, ads, blogs and product descriptions, in 30+ languages.
  - Q (BN): Rytr দিয়ে কী কী লেখা যায়?
  - A (BN): Rytr একটি AI রাইটিং অ্যাসিস্ট্যান্ট, যাতে ইমেইল, অ্যাড, ব্লগ ও প্রোডাক্ট ডেসক্রিপশনের জন্য ৪০+ টেমপ্লেট আছে এবং ৩০+ ভাষায় লেখা যায়।
- Missing data: Subscription duration or billing period for each tier (monthly, yearly or other); Delivery time and how the subscription is delivered after payment; Refund or replacement policy; What the tiers differ in (word limits, features, usage caps); the descriptions are identical across tiers; What personal access means in practice for the buyer; Whether the BDT price is a fixed price and whether the officialUSD values (9, 19, 49) may be shown publicly; Support and contact channel after purchase

## /product/scispace-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে SciSpace কিনুন: PDF-এর সাথে চ্যাট ও লিটারেচার রিভিউয়ের AI রিসার্চ টুল। Premium ৳3490। bKash, Nagad বা Rocket-এ পেমেন্ট।
- FAQ 1
  - Q (EN): What can I do with SciSpace?
  - A (EN): SciSpace is an AI research assistant for academic papers. You can chat with PDFs, get complex passages explained, run literature reviews and find related work. It is widely used by thesis and journal writers.
  - Q (BN): SciSpace দিয়ে কী কী করা যায়?
  - A (BN): SciSpace একাডেমিক পেপারের জন্য একটি AI রিসার্চ অ্যাসিস্ট্যান্ট। এতে PDF-এর সাথে চ্যাট, কঠিন অংশের ব্যাখ্যা, লিটারেচার রিভিউ এবং সম্পর্কিত কাজ খুঁজে পাওয়া যায়। থিসিস ও জার্নাল লেখকদের কাছে এটি জনপ্রিয়।
- FAQ 2
  - Q (EN): How do I pay for SciSpace in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে SciSpace-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো ইন্টারন্যাশনাল ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): Which SciSpace plans are available and what do they cost?
  - A (EN): Three personal-access plans are listed: SciSpace Premium at BDT 3490, SciSpace Advanced at BDT 15390 and SciSpace Max at BDT 34190.
  - Q (BN): SciSpace-এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): তিনটি পার্সোনাল অ্যাকসেস প্ল্যান আছে: SciSpace Premium ৩৪৯০ BDT, SciSpace Advanced ১৫৩৯০ BDT এবং SciSpace Max ৩৪১৯০ BDT।
- Missing data: Differences in features, usage limits or credits between Premium, Advanced and Max; Subscription duration (monthly/yearly) covered by each price; Delivery or activation time and how delivery is confirmed before payment; Refund or replacement policy; Whether the subscription is on the buyer's own account or a new account (setup process); Account and login handling process; Renewal and cancellation terms

## /product/scite-bangladesh

- Draft flags: meta_description_en is 156 chars (> 155)
- English meta: **not applied** (flagged: meta_description_en is 156 chars (> 155); validator: over 155 characters (156))
  - Draft (EN): Get Scite in Bangladesh: see if papers are supported or contrasted by later work. Pay by bKash, Nagad, Rocket or bank transfer. Price confirmed on WhatsApp.
- Draft (BN): বাংলাদেশে Scite নিন: Smart Citations দেখায় স্টাডি সমর্থিত না বিরোধিত। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট। দাম WhatsApp-এ জানানো হয়।
- FAQ 1
  - Q (EN): How much does Scite cost in Bangladesh?
  - A (EN): Scite plan pricing is set by the provider and changes periodically, so we confirm the current price on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে Scite-এর দাম কত?
  - A (BN): Scite-এর প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং মাঝে মাঝে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম প্রকাশ না করে অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How do I pay for Scite?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Scite-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 3
  - Q (EN): How is Scite delivered?
  - A (EN): The delivery method and timeline depend on the plan and access model, and are confirmed on WhatsApp when we quote the current price, before payment.
  - Q (BN): Scite কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময় প্ল্যান এবং অ্যাক্সেস মডেলের ওপর নির্ভর করে। দাম জানানোর সময় WhatsApp-এ তা পেমেন্টের আগে নিশ্চিত করা হয়।
- Missing data: Current price in BDT for each Scite plan (only confirmed on WhatsApp); Which plans or tiers are offered (data only says 'All Plans'); Delivery method and timeline details; Refund or replacement policy; Subscription duration/validity period; Plan features and usage limits (e.g., AI assistant limits); Whether access is on the buyer's own personal account (accessType is 'personal' but no setup details); Support or after-sales help details

## /product/se-ranking-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy SE Ranking in Bangladesh: Core at 21990 BDT or Growth at 47590 BDT. Pay by b)
  - Draft (EN): Buy SE Ranking in Bangladesh: Core at 21990 BDT or Growth at 47590 BDT. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): বাংলাদেশে SE Ranking কিনুন: Core ২১৯৯০ ও Growth ৪৭৫৯০ BDT। বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারে পেমেন্ট, ইন্টারন্যাশনাল কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How can I pay for SE Ranking in Bangladesh?
  - A (EN): You can pay with bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে SE Ranking-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো ইন্টারন্যাশনাল ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does SE Ranking include, and what is the price of each plan?
  - A (EN): SE Ranking is an all-in-one SEO platform with rank tracking, competitor research, site audit and an AI writing assistant for SEO content. SE Ranking Core is 21990 BDT and SE Ranking Growth is 47590 BDT.
  - Q (BN): SE Ranking-এ কী কী আছে এবং প্রতিটি প্ল্যানের দাম কত?
  - A (BN): SE Ranking একটি অল-ইন-ওয়ান SEO প্ল্যাটফর্ম, যেখানে র‍্যাংক ট্র্যাকিং, কম্পিটিটর রিসার্চ, সাইট অডিট ও SEO কনটেন্টের জন্য AI রাইটিং অ্যাসিস্ট্যান্ট আছে। SE Ranking Core ২১৯৯০ BDT এবং SE Ranking Growth ৪৭৫৯০ BDT।
- FAQ 3
  - Q (EN): What is the difference between SE Ranking Core and Growth?
  - A (EN): TO-CONFIRM: the feature and limit differences between the Core and Growth tiers (e.g. number of projects, keywords, users) are not in the page data.
  - Q (BN): SE Ranking Core ও Growth-এর মধ্যে পার্থক্য কী?
  - A (BN): TO-CONFIRM: Core ও Growth টিয়ারের ফিচার ও লিমিটের পার্থক্য (যেমন প্রজেক্ট, কীওয়ার্ড, ইউজার সংখ্যা) পেজ ডেটায় নেই।
- Missing data: Feature and limit differences between Core and Growth (projects, keywords tracked, users, reports); Subscription duration / billing period for the listed prices; Delivery or activation time after payment; Refund or replacement policy; How access is delivered and set up for the buyer (personal access details); Whether the listed BDT price is a one-time or recurring price; Support and renewal process

## /product/simplified-bangladesh

- English meta: **applied**
- Draft (BN): Simplified AI ওয়ার্কস্পেস টাকায়: Pro ৳4990, Business ৳13490, Growth ৳33990। ডিজাইন, AI রাইটিং, ভিডিও এডিটিং ও শিডিউলিং। bKash/Nagad-এ পেমেন্ট।
- FAQ 1
  - Q (EN): What can I do with Simplified?
  - A (EN): Simplified is an all-in-one AI marketing workspace that combines design, AI writing, video editing and social scheduling in a single tool. It is aimed at small teams replacing several subscriptions.
  - Q (BN): Simplified দিয়ে কী কী করা যায়?
  - A (BN): Simplified একটি অল-ইন-ওয়ান AI মার্কেটিং ওয়ার্কস্পেস, যেখানে ডিজাইন, AI রাইটিং, ভিডিও এডিটিং ও সোশ্যাল শিডিউলিং এক টুলে পাওয়া যায়। এটি মূলত ছোট টিমের জন্য, যারা একাধিক সাবস্ক্রিপশনের বদলে একটি টুল চান।
- FAQ 2
  - Q (EN): How do I pay for Simplified without an international credit card?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): আন্তর্জাতিক ক্রেডিট কার্ড ছাড়া Simplified-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): What are the Simplified plan prices in BDT?
  - A (EN): Simplified Pro is 4990 BDT, Simplified Business is 13490 BDT and Simplified Growth is 33990 BDT. All three are listed as personal access.
  - Q (BN): Simplified প্ল্যানগুলোর দাম টাকায় কত?
  - A (BN): Simplified Pro ৪৯৯০ টাকা (BDT 4990), Simplified Business ১৩৪৯০ টাকা (BDT 13490) এবং Simplified Growth ৩৩৯৯০ টাকা (BDT 33990)। তিনটিই পার্সোনাল অ্যাকসেস হিসেবে তালিকাভুক্ত।
- Missing data: Differences in limits/features between Pro, Business and Growth tiers; Billing period/duration of each plan (monthly, yearly, etc.); Delivery time and activation process after payment; Refund or replacement policy; Whether the plan is a new account or an upgrade of the buyer's own account; Number of seats/users per tier, given the copy targets small teams; Support/after-sales contact details

## /product/skillshare-bangladesh

- English meta: **applied**
- Draft (BN): [withheld: mentions shared plans]
- FAQ 1
  - Q (EN): [withheld: mentions shared plans]
  - A (EN): [withheld: mentions shared plans]
  - Q (BN): [withheld: mentions shared plans]
  - A (BN): [withheld: mentions shared plans]
- FAQ 2
  - Q (EN): [withheld: mentions shared plans]
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): [withheld: mentions shared plans]
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): [withheld: mentions shared plans]
  - A (EN): The delivery method and timeline depend on the plan and access model, and they are confirmed on WhatsApp when the current price is quoted.
  - Q (BN): [withheld: mentions shared plans]
  - A (BN): ডেলিভারির পদ্ধতি ও সময় প্ল্যান এবং অ্যাক্সেস মডেলের ওপর নির্ভর করে। বর্তমান দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: [withheld: mentions shared plans]; Concrete delivery method and timeline; Refund or cancellation policy; Subscription duration/billing period options; What 'All Plans' tier covers and how plans differ; Whether the account is on the buyer's own email (accessType says personal, but no detail given); Support availability after purchase; Category is 'ai-workspace' but the product is a learning platform; no AI-specific features listed

## /product/slidesai-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy SlidesAI Pro (BDT 2390) or Premium (BDT 4490) in Bangladesh. Pay by bKash, N)
  - Draft (EN): Buy SlidesAI Pro (BDT 2390) or Premium (BDT 4490) in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): SlidesAI Pro (BDT 2390) ও Premium (BDT 4490) কিনুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for SlidesAI in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে SlidesAI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does SlidesAI do, and how much do the plans cost?
  - A (EN): SlidesAI is an AI add-on for Google Slides: paste your text and it structures it into a designed presentation automatically. SlidesAI Pro costs BDT 2390 and SlidesAI Premium costs BDT 4490.
  - Q (BN): SlidesAI কী কাজ করে এবং প্ল্যানগুলোর দাম কত?
  - A (BN): SlidesAI হলো Google Slides-এর একটি AI অ্যাড-অন: টেক্সট পেস্ট করলে এটি স্বয়ংক্রিয়ভাবে ডিজাইন করা প্রেজেন্টেশনে সাজিয়ে দেয়। SlidesAI Pro-এর দাম BDT 2390 এবং SlidesAI Premium-এর দাম BDT 4490।
- FAQ 3
  - Q (EN): Is the SlidesAI plan for personal use?
  - A (EN): Yes, both SlidesAI Pro and SlidesAI Premium are listed with personal access.
  - Q (BN): SlidesAI প্ল্যান কি ব্যক্তিগত ব্যবহারের জন্য?
  - A (BN): হ্যাঁ, SlidesAI Pro ও SlidesAI Premium দুটিই ব্যক্তিগত (personal) অ্যাক্সেস হিসেবে তালিকাভুক্ত।
- Missing data: Differences in limits/features between SlidesAI Pro and Premium (e.g. slide or presentation limits); Subscription duration (monthly/yearly) for each plan; Delivery time and how the plan is activated after payment; Refund or replacement policy; Whether it works with a buyer's existing Google account; Support contact/process after purchase

## /product/speechify-premium-bangladesh

- English meta: **applied**
- Draft (BN): Speechify Premium ৳4990 — আর্টিকেল, PDF, বই ও ইমেইল প্রাকৃতিক AI ভয়েসে পড়ে শোনায়। bKash, Nagad বা Rocket-এ পেমেন্ট করা যাবে।
- FAQ 1
  - Q (EN): What is Speechify Premium and what can it read aloud?
  - A (EN): Speechify Premium is a text-to-speech app that reads articles, PDFs, books and emails aloud in natural AI voices at adjustable speed. It is popular with students and professionals who prefer listening to reading.
  - Q (BN): Speechify Premium কী এবং এটি কী কী পড়ে শোনাতে পারে?
  - A (BN): Speechify Premium একটি টেক্সট-টু-স্পিচ অ্যাপ। এটি আর্টিকেল, PDF, বই ও ইমেইল প্রাকৃতিক AI ভয়েসে, ইচ্ছামতো গতিতে পড়ে শোনায়। যারা পড়ার বদলে শুনতে পছন্দ করেন, সেই শিক্ষার্থী ও পেশাজীবীদের কাছে এটি জনপ্রিয়।
- FAQ 2
  - Q (EN): How do I pay for Speechify Premium in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required. The price on this page is BDT 4990.
  - Q (BN): বাংলাদেশে Speechify Premium-এর পেমেন্ট কীভাবে করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যাবে। আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না। এই পেজে মূল্য ৳4990।
- FAQ 3
  - Q (EN): Is this a personal plan, and how long does delivery take?
  - A (EN): TO-CONFIRM: The page lists this as a personal access type, but delivery time, subscription duration and activation steps are not provided.
  - Q (BN): এটি কি ব্যক্তিগত প্ল্যান, এবং ডেলিভারি পেতে কতক্ষণ লাগে?
  - A (BN): TO-CONFIRM: এটি personal access type হিসেবে উল্লেখ আছে, তবে ডেলিভারির সময়, সাবস্ক্রিপশনের মেয়াদ ও অ্যাক্টিভেশনের ধাপ তথ্যে নেই।
- Missing data: Subscription duration (monthly/yearly) covered by the BDT 4990 price; Delivery or activation time and process; Refund or replacement policy; Supported devices/platforms (iOS, Android, web, Chrome); Available languages and voices, including whether Bangla is supported; Features and limits included in Premium tier; How the personal account is set up for the buyer; Meaning of officialUSD 29 (billing period) and whether it may be shown to buyers

## /product/storyblocks-bangladesh

- English meta: **not applied** (validator: unlimited in: Storyblocks in Bangladesh: unlimited royalty-free video footage, After Effects t)
  - Draft (EN): Storyblocks in Bangladesh: unlimited royalty-free video footage, After Effects templates, images and audio. Pay by bKash, Nagad, Rocket or bank transfer.
- Draft (BN): বাংলাদেশে Storyblocks: রয়্যালটি-ফ্রি ভিডিও ফুটেজ, After Effects টেমপ্লেট, ছবি ও অডিও। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How much does Storyblocks cost in Bangladesh?
  - A (EN): Plan pricing is set by the provider and changes periodically, so the current price is confirmed on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে Storyblocks-এর দাম কত?
  - A (BN): প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম না দিয়ে অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How do I pay for Storyblocks?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Storyblocks-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): What does Storyblocks include?
  - A (EN): It is an unlimited stock media subscription with royalty-free video footage, After Effects templates, images and audio for video production at a flat rate.
  - Q (BN): Storyblocks-এ কী কী পাওয়া যায়?
  - A (BN): এটি একটি আনলিমিটেড স্টক মিডিয়া সাবস্ক্রিপশন, যেখানে ভিডিও প্রোডাকশনের জন্য রয়্যালটি-ফ্রি ভিডিও ফুটেজ, After Effects টেমপ্লেট, ছবি ও অডিও পাওয়া যায়।
- Missing data: Current BDT price per plan (confirmed only on WhatsApp); Delivery method and timeline (confirmed on WhatsApp, depends on plan and access model); Subscription duration and plan options under 'All Plans'; Refund or replacement policy; Commercial/license usage terms for downloaded media; Download limits or resolution/format details (e.g. 4K availability); What 'personal' access type means in practice for the buyer

## /product/sudowrite-bangladesh

- English meta: **not applied** (validator: authorization/reseller claim; validator: "no international card" wording (banned site-wide); validator: authorization wording without a negation in: Buy Sudowrite, the AI fiction writing partner, in Bangladesh from BDT 3,290.)
  - Draft (EN): Buy Sudowrite, the AI fiction writing partner, in Bangladesh from BDT 3,290. Pay with bKash, Nagad, Rocket or bank transfer. No intl card needed.
- Draft (BN): ফিকশনের AI রাইটিং পার্টনার Sudowrite কিনুন ৩,২৯০ BDT থেকে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for Sudowrite in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে Sudowrite এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): Which Sudowrite plans are available and what do they cost?
  - A (EN): Three plans are listed: Sudowrite Hobby and Student at 3290 BDT, Sudowrite Professional at 4990 BDT, and Sudowrite Max at 10090 BDT. All are personal access.
  - Q (BN): Sudowrite এর কোন কোন প্ল্যান আছে এবং দাম কত?
  - A (BN): তিনটি প্ল্যান আছে: Sudowrite Hobby and Student ৩২৯০ BDT, Sudowrite Professional ৪৯৯০ BDT এবং Sudowrite Max ১০০৯০ BDT। সবগুলোই personal access।
- FAQ 3
  - Q (EN): What is Sudowrite used for?
  - A (EN): Sudowrite is an AI writing partner built specifically for fiction. You can describe, rewrite and brainstorm story beats, generate prose in your voice, and plan whole novels with Story Bible.
  - Q (BN): Sudowrite কী কাজে ব্যবহার করা হয়?
  - A (BN): Sudowrite ফিকশনের জন্য তৈরি একটি AI রাইটিং পার্টনার। এতে গল্পের বিট ব্রেনস্টর্ম ও রিরাইট করা, নিজের ভয়েসে গদ্য তৈরি এবং Story Bible দিয়ে পুরো উপন্যাস পরিকল্পনা করা যায়।
- Missing data: Delivery time and how the subscription is delivered/activated after payment; Refund or replacement policy; Subscription duration (monthly/yearly) for each plan; Feature and usage limit differences between Hobby and Student, Professional and Max; Eligibility proof required for the Hobby and Student tier; Whether the plan is a new account or an upgrade on the buyer's existing account; Support and contact options after purchase

## /product/synthflow-ai-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Synthflow AI in Bangladesh: no-code AI phone agent builder. Pay with bKash, Naga)
  - Draft (EN): Synthflow AI in Bangladesh: no-code AI phone agent builder. Pay with bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): বাংলাদেশে Synthflow AI: নো-কোড AI ফোন এজেন্ট বিল্ডার। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): What can I do with Synthflow AI?
  - A (EN): Synthflow AI is a no-code AI phone agent builder. You can create voice assistants that answer calls, book appointments and qualify leads, connected to your calendar and CRM.
  - Q (BN): Synthflow AI দিয়ে কী করা যায়?
  - A (BN): Synthflow AI একটি নো-কোড AI ফোন এজেন্ট বিল্ডার। এর মাধ্যমে কল রিসিভ, অ্যাপয়েন্টমেন্ট বুকিং ও লিড কোয়ালিফাই করা ভয়েস অ্যাসিস্ট্যান্ট তৈরি করা যায়, যা আপনার ক্যালেন্ডার ও CRM-এর সঙ্গে যুক্ত থাকে।
- FAQ 2
  - Q (EN): How do I pay for Synthflow AI from Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশ থেকে Synthflow AI-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How much does Synthflow AI cost and how is it delivered?
  - A (EN): Plan pricing is set by the provider and changes periodically, so the current price is confirmed on WhatsApp before you order. The delivery method and timeline are also confirmed on WhatsApp when the price is quoted, as they depend on the plan and access model.
  - Q (BN): Synthflow AI-এর দাম কত এবং কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে পরিবর্তিত হয়, তাই অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়। দাম জানানোর সময় ডেলিভারি পদ্ধতি ও সময়সীমাও WhatsApp-এ নিশ্চিত করা হয়, কারণ তা প্ল্যান ও অ্যাক্সেস মডেলের উপর নির্ভর করে।
- Missing data: Current BDT price per plan (intentionally not published; confirmed on WhatsApp); Actual delivery method and timeline; Which plans or tiers are available (data only says 'All Plans'); Refund or replacement policy; Subscription duration/renewal terms; Usage limits (call minutes, number of agents) per plan; Supported languages, including Bangla voice support; Supported calendar/CRM integrations; Support/after-sales contact details beyond WhatsApp

## /product/tldv-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy tl;dv Pro (BDT 4990) or Business (BDT 6690) in Bangladesh. Pay by bKash, Nag)
  - Draft (EN): Buy tl;dv Pro (BDT 4990) or Business (BDT 6690) in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): tl;dv Pro (৪৯৯০ BDT) বা Business (৬৬৯০ BDT) বাংলাদেশে কিনুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How do I pay for tl;dv?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): tl;dv-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 2
  - Q (EN): What does tl;dv do and which meeting platforms does it work with?
  - A (EN): tl;dv is a meeting recorder and AI notetaker. It offers timestamps, clips and multi-meeting AI reports across Zoom, Meet and Teams, with translation into 30+ languages.
  - Q (BN): tl;dv কী কাজ করে এবং কোন মিটিং প্ল্যাটফর্মে ব্যবহার করা যায়?
  - A (BN): tl;dv একটি মিটিং রেকর্ডার ও AI নোটটেকার। এতে টাইমস্ট্যাম্প, ক্লিপ ও মাল্টি-মিটিং AI রিপোর্ট পাওয়া যায়, Zoom, Meet ও Teams জুড়ে, এবং ৩০+ ভাষায় অনুবাদসহ।
- FAQ 3
  - Q (EN): What are the prices of tl;dv Pro and tl;dv Business?
  - A (EN): tl;dv Pro is BDT 4990 and tl;dv Business is BDT 6690. Both are listed as personal access.
  - Q (BN): tl;dv Pro ও tl;dv Business-এর দাম কত?
  - A (BN): tl;dv Pro ৪৯৯০ BDT এবং tl;dv Business ৬৬৯০ BDT। দুটিই পার্সোনাল অ্যাক্সেস হিসেবে তালিকাভুক্ত।
- Missing data: Subscription duration (e.g. monthly or yearly) for each price; Delivery time and how the subscription is delivered/activated; Refund or replacement policy; Feature differences between Pro and Business (data shows identical descriptions); Usage limits such as recording hours or number of meetings; Whether the plan is on the buyer's own email/account or a new one; Support contact and after-sales help

## /product/vizard-bangladesh

- English meta: **applied**
- Draft (BN): Vizard কিনুন বাংলাদেশে: লম্বা ভিডিও থেকে সাবটাইটেলসহ ভার্টিকাল ক্লিপ বানান। Creator BDT 4990, Business BDT 6690। bKash-এ পেমেন্ট।
- FAQ 1
  - Q (EN): How do I pay for Vizard?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Vizard-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 2
  - Q (EN): What does Vizard do and how much does it cost?
  - A (EN): Vizard is an AI clipping tool: upload a long video or podcast and it finds the best moments, cuts them into subtitled vertical clips and scores each for viral potential. Vizard Creator is BDT 4990 and Vizard Business is BDT 6690.
  - Q (BN): Vizard কী কাজ করে এবং দাম কত?
  - A (BN): Vizard একটি AI ক্লিপিং টুল: লম্বা ভিডিও বা পডকাস্ট আপলোড করলে এটি সেরা মুহূর্ত খুঁজে সাবটাইটেলসহ ভার্টিকাল ক্লিপ বানায় এবং প্রতিটি ক্লিপের ভাইরাল সম্ভাবনার স্কোর দেয়। Vizard Creator-এর দাম BDT 4990 এবং Vizard Business-এর দাম BDT 6690।
- FAQ 3
  - Q (EN): What is the difference between Vizard Creator and Vizard Business?
  - A (EN): TO-CONFIRM: the feature, usage-limit and plan-duration differences between the Creator and Business tiers are not in the page data.
  - Q (BN): Vizard Creator ও Vizard Business-এর মধ্যে পার্থক্য কী?
  - A (BN): TO-CONFIRM: Creator ও Business টিয়ারের ফিচার, ব্যবহারের সীমা ও মেয়াদের পার্থক্য পেজ ডেটায় নেই।
- Missing data: Feature and usage-limit differences between Creator and Business (e.g. minutes, export limits, watermark); Subscription duration (monthly/yearly) for each price; Delivery time and how the subscription is delivered after payment; Refund or replacement policy; What the 'personal' access type means for the buyer, and how account access/login works; Whether the BDT prices include any fees or taxes; Which languages the subtitles support

## /product/voiceflow-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Get Voiceflow in Bangladesh: build AI chat and voice agents. Pay by bKash, Nagad)
  - Draft (EN): Get Voiceflow in Bangladesh: build AI chat and voice agents. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed.
- Draft (BN): বাংলাদেশে Voiceflow নিন: AI চ্যাট ও ভয়েস এজেন্ট বানান। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): How much does Voiceflow cost in Bangladesh?
  - A (EN): Voiceflow plan pricing is set by the provider and changes periodically. We confirm the current price on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে Voiceflow-এর দাম কত?
  - A (BN): Voiceflow-এর প্ল্যান মূল্য প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম প্রকাশ না করে, অর্ডারের আগে WhatsApp-এ বর্তমান দাম জানিয়ে দেওয়া হয়।
- FAQ 2
  - Q (EN): How do I pay for Voiceflow?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Voiceflow-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How is Voiceflow delivered?
  - A (EN): The delivery method and timeline are confirmed on WhatsApp when we quote the current price, since they depend on the plan and access model.
  - Q (BN): Voiceflow কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময়সীমা প্ল্যান ও অ্যাক্সেস মডেলের ওপর নির্ভর করে। বর্তমান দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: Actual plan names and prices in BDT (only 'All Plans' tier listed, no price); Specific delivery timeline and method; Refund or cancellation policy; Plan limits (number of agents, seats, usage) and included features per plan; Subscription duration and renewal terms; Support or after-sales help details; Meaning of 'personal' access type for the buyer

## /product/wellsaid-labs-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Get WellSaid Labs AI voice-over in Bangladesh. Pay by bKash, Nagad, Rocket or ba)
  - Draft (EN): Get WellSaid Labs AI voice-over in Bangladesh. Pay by bKash, Nagad, Rocket or bank transfer, no international card needed. Confirm price on WhatsApp.
- Draft (BN): বাংলাদেশে WellSaid Labs AI ভয়েস-ওভার। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না। দাম WhatsApp-এ জানুন।
- FAQ 1
  - Q (EN): How much does WellSaid Labs cost in Bangladesh?
  - A (EN): Plan pricing is set by the provider and changes periodically, so we confirm the current price on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে WellSaid Labs-এর দাম কত?
  - A (BN): প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে পরিবর্তন হয়। তাই পুরনো হয়ে যেতে পারে এমন দাম প্রকাশ না করে, অর্ডারের আগে WhatsApp-এ বর্তমান দাম নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How do I pay for WellSaid Labs?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): WellSaid Labs-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 3
  - Q (EN): How is WellSaid Labs delivered?
  - A (EN): The delivery method and timeline are confirmed on WhatsApp when we quote the current price, since they depend on the plan and access model.
  - Q (BN): WellSaid Labs কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময় প্ল্যান এবং অ্যাক্সেস মডেলের ওপর নির্ভর করে, তাই দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: Current BDT price per plan (deliberately not published; confirmed on WhatsApp); Specific plan names and what each plan includes (PAGE_DATA only says 'All Plans'); Number or names of available voice avatars; Usage limits, commercial-use or licensing terms; Subscription duration and renewal terms; Actual delivery timeline and access model; Refund or replacement policy; Supported languages

## /product/wolframalpha-pro-bangladesh

- English meta: **applied**
- Draft (BN): WolframAlpha Pro বাংলাদেশে ১৯৯০ BDT-তে। গণিত, পরিসংখ্যান ও ফিজিক্সের ধাপে ধাপে সমাধান। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): How can I pay for WolframAlpha Pro in Bangladesh?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): বাংলাদেশে WolframAlpha Pro-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 2
  - Q (EN): What does WolframAlpha Pro help with, and which plans are available?
  - A (EN): It is a computational knowledge engine with step-by-step solutions for math, statistics, physics and data analysis, with file upload and practice problems. Two personal plans are listed: WolframAlpha Pro at 1990 BDT and WolframAlpha Pro Premium at 2290 BDT.
  - Q (BN): WolframAlpha Pro দিয়ে কী কাজ করা যায় এবং কোন প্ল্যান আছে?
  - A (BN): এটি একটি কম্পিউটেশনাল নলেজ ইঞ্জিন, যা গণিত, পরিসংখ্যান, ফিজিক্স ও ডেটা অ্যানালাইসিসের ধাপে ধাপে সমাধান দেয়; ফাইল আপলোড ও প্র্যাকটিস প্রবলেমও আছে। দুটি পার্সোনাল প্ল্যান তালিকাভুক্ত: WolframAlpha Pro ১৯৯০ BDT এবং WolframAlpha Pro Premium ২২৯০ BDT।
- FAQ 3
  - Q (EN): Who is WolframAlpha Pro suitable for?
  - A (EN): The page describes it as a staple for STEM students, covering math, statistics, physics and data analysis with worked steps.
  - Q (BN): WolframAlpha Pro কাদের জন্য উপযোগী?
  - A (BN): পেজের বর্ণনা অনুযায়ী এটি STEM শিক্ষার্থীদের জন্য অপরিহার্য টুল, যেখানে গণিত, পরিসংখ্যান, ফিজিক্স ও ডেটা অ্যানালাইসিসের সমাধান ধাপে ধাপে দেখানো হয়।
- Missing data: Difference between WolframAlpha Pro and Pro Premium (features, limits); Subscription duration/billing period for each plan; Delivery time and how the subscription is delivered/activated; Refund or replacement policy; Whether the subscription is on the buyer's own account or a new account; Renewal terms; Login/account setup details (not written in FAQs)

## /product/wondershare-filmora-bangladesh

- English meta: **applied**
- Draft (BN): [withheld: mentions shared plans]
- FAQ 1
  - Q (EN): What does the Filmora Basic plan include?
  - A (EN): [withheld: mentions shared plans]
  - Q (BN): Filmora Basic প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): [withheld: mentions shared plans]
- FAQ 2
  - Q (EN): [withheld: mentions shared plans]
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): [withheld: mentions shared plans]
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 3
  - Q (EN): How long does delivery take for Filmora?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan. The delivery method is also confirmed on WhatsApp.
  - Q (BN): Filmora ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যানভেদে প্রোভাইডারের সেটআপ সময় আলাদা হয়। ডেলিভারির পদ্ধতিও WhatsApp-এ নিশ্চিত করা হয়।
- Missing data: Prices for plans other than Filmora Basic (the general Filmora entry has no price; it is confirmed on WhatsApp); Refund policy; Billing period or duration of the Basic plan; Supported operating systems and system requirements; Details of the access model (what the buyer receives and how it is activated); Whether Filmora AI features (smart cutout, AI copilot, text-based editing) are included in the Basic plan; WhatsApp contact number/link for the page

## /product/x-premium-bangladesh

- English meta: **applied**
- Draft (BN): বাংলাদেশে X Premium কিনুন: Grok AI, ভেরিফিকেশন, লম্বা পোস্ট ও কম বিজ্ঞাপন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): How much does X Premium cost in Bangladesh?
  - A (EN): Plan pricing is set by the provider and changes periodically, so the current price is confirmed on WhatsApp before you order instead of publishing a figure that may be out of date.
  - Q (BN): বাংলাদেশে X Premium-এর দাম কত?
  - A (BN): প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই পুরোনো হয়ে যেতে পারে এমন দাম না দিয়ে অর্ডারের আগে WhatsApp-এ বর্তমান দাম জানিয়ে দেওয়া হয়।
- FAQ 2
  - Q (EN): How do I pay for X Premium?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): X Premium-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- FAQ 3
  - Q (EN): How is X Premium delivered?
  - A (EN): The delivery method and timeline depend on the plan and access model. They are confirmed on WhatsApp when the current price is quoted, before payment.
  - Q (BN): X Premium কীভাবে ডেলিভারি দেওয়া হয়?
  - A (BN): ডেলিভারির পদ্ধতি ও সময় প্ল্যান ও অ্যাক্সেস মডেলের ওপর নির্ভর করে। বর্তমান দাম জানানোর সময় WhatsApp-এ তা নিশ্চিত করা হয়।
- Missing data: Current BDT price for any X Premium tier (none published in PAGE_DATA); Names and differences of the individual X Premium tiers (only 'All Plans' is listed); Current Grok usage limits per tier (described only as set by X and changing); Subscription duration or billing period; Refund or cancellation policy; Actual delivery method and timeline; Whether it is activated on the buyer's own X account; Whether payment is confirmed before or after the price quote on WhatsApp

## /product/ai-developer-starter-pack-bangladesh

- English meta: **applied**
- Draft (BN): Bolt.new, Replit Core ও GitHub Copilot এক বান্ডেলে, শিক্ষার্থী ডেভেলপারদের জন্য। bKash, Nagad বা Rocket-এ পেমেন্ট। দাম WhatsApp-এ নিশ্চিত।
- FAQ 1
  - Q (EN): What is included in the AI Developer Starter Pack?
  - A (EN): It bundles Bolt.new, Replit Core and GitHub Copilot together for students starting out in development. Exact plan tiers are confirmed on WhatsApp when we quote the current bundle price.
  - Q (BN): AI Developer Starter Pack-এ কী কী আছে?
  - A (BN): ডেভেলপমেন্ট শুরু করা শিক্ষার্থীদের জন্য এতে Bolt.new, Replit Core ও GitHub Copilot একসাথে আছে। বর্তমান বান্ডেল দাম জানানোর সময় সঠিক প্ল্যান টিয়ার WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How much does the AI Developer Starter Pack cost in Bangladesh?
  - A (EN): Bundle pricing depends on the current price of each included tool, so the up-to-date bundle price is confirmed on WhatsApp before you order.
  - Q (BN): বাংলাদেশে AI Developer Starter Pack-এর দাম কত?
  - A (BN): বান্ডেলের দাম অন্তর্ভুক্ত প্রতিটি টুলের বর্তমান দামের উপর নির্ভর করে, তাই অর্ডারের আগে হালনাগাদ দাম WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): How do I pay for the AI Developer Starter Pack?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): AI Developer Starter Pack-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- Missing data: Actual bundle price in BDT (only confirmed on WhatsApp); Exact plan tiers of Bolt.new, Replit Core and GitHub Copilot included; Subscription duration/validity of the bundle; Delivery time and how the bundle is delivered after payment; Refund or replacement policy; Whether the bundle is student-only or open to any buyer; Whether the tools are activated on the buyer's own account

## /product/buddypro-bangladesh

- English meta: **applied**
- Draft (BN): BuddyPro: WhatsApp-এর AI চ্যাটবট প্ল্যাটফর্ম, কাস্টমার রিপ্লাই, অর্ডার প্রশ্ন ও ফলো-আপ অটোমেট করুন। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What is BuddyPro used for?
  - A (EN): BuddyPro is an AI chatbot platform for WhatsApp. It can be used to automate customer replies, order questions and follow-ups.
  - Q (BN): BuddyPro কী কাজে ব্যবহার করা হয়?
  - A (BN): BuddyPro হলো WhatsApp-এর জন্য একটি AI চ্যাটবট প্ল্যাটফর্ম। এটি দিয়ে কাস্টমার রিপ্লাই, অর্ডার প্রশ্ন ও ফলো-আপ স্বয়ংক্রিয় করা যায়।
- FAQ 2
  - Q (EN): How much does BuddyPro cost in Bangladesh?
  - A (EN): Plan pricing for BuddyPro is set by the provider and changes periodically, so we confirm the current price on WhatsApp before you order.
  - Q (BN): বাংলাদেশে BuddyPro-র দাম কত?
  - A (BN): BuddyPro-র প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই অর্ডারের আগে WhatsApp-এ আমরা বর্তমান দাম নিশ্চিত করি।
- FAQ 3
  - Q (EN): How do I pay for BuddyPro?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): BuddyPro-র জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ক্রেডিট কার্ড লাগবে না।
- Missing data: Current plan prices in BDT and plan names/tiers; Plan limits (messages, contacts, number of bots or WhatsApp numbers); Subscription duration/billing period; Delivery or activation time, confirmed before payment; Refund or replacement policy; Whether WhatsApp Business API or other setup is required, and who handles setup; Bangla language support of the chatbot; Support offered after purchase

## /product/business-power-package-bangladesh

- English meta: **applied**
- Draft (BN): Business Power Package-এ ChatGPT Business, Claude Pro, Notion Business ও Adobe Creative Cloud একসাথে। bKash, Nagad-এ পেমেন্ট। দাম WhatsApp-এ নিশ্চিত।
- FAQ 1
  - Q (EN): What is included in the Business Power Package?
  - A (EN): It bundles ChatGPT Business (Personal), Claude Pro (Personal), Notion Business and Adobe Creative Cloud for business owners who want writing, analysis, docs and design covered. Exact plan tiers are confirmed on WhatsApp when the current bundle price is quoted.
  - Q (BN): Business Power Package-এ কী কী আছে?
  - A (BN): এতে ChatGPT Business (Personal), Claude Pro (Personal), Notion Business ও Adobe Creative Cloud একসাথে আছে, যা লেখা, বিশ্লেষণ, ডক ও ডিজাইনের কাজ কভার করতে চাওয়া ব্যবসার মালিকদের জন্য। সঠিক প্ল্যান টিয়ার বর্তমান বান্ডেল দাম জানানোর সময় WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How much does the Business Power Package cost in Bangladesh?
  - A (EN): Bundle pricing depends on the current price of each included tool, so the up-to-date bundle price is confirmed on WhatsApp before you order.
  - Q (BN): বাংলাদেশে Business Power Package-এর দাম কত?
  - A (BN): বান্ডেলের দাম অন্তর্ভুক্ত প্রতিটি টুলের বর্তমান দামের ওপর নির্ভর করে, তাই অর্ডারের আগে WhatsApp-এ হালনাগাদ বান্ডেল দাম নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): How do I pay for the Business Power Package?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Business Power Package-এর পেমেন্ট কীভাবে করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- Missing data: Delivery time after payment; Refund or replacement policy; Subscription duration (monthly/annual) of the bundle; Exact plan tiers of each included tool; Number of users or seats covered; Whether tools are on the buyer's own account or a new account (not stated); Any bundle price or price range in BDT

## /product/chataid-bangladesh

- English meta: **applied**
- Draft (BN): ChatAid AI CRM চ্যাটবট আপনার বিজনেস ডেটা থেকে কাস্টমারের প্রশ্নের উত্তর দেয়। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What is ChatAid?
  - A (EN): ChatAid is an AI CRM chatbot. It answers customer questions from your business data and keeps conversations organized so leads don't slip through.
  - Q (BN): ChatAid কী?
  - A (BN): ChatAid একটি AI CRM চ্যাটবট। এটি আপনার বিজনেস ডেটা থেকে কাস্টমারের প্রশ্নের উত্তর দেয় এবং কথোপকথন গুছিয়ে রাখে, যাতে লিড হারিয়ে না যায়।
- FAQ 2
  - Q (EN): How much does ChatAid cost in Bangladesh?
  - A (EN): Plan pricing for ChatAid is set by the provider and changes periodically, so we confirm the current price on WhatsApp before you order.
  - Q (BN): বাংলাদেশে ChatAid-এর দাম কত?
  - A (BN): ChatAid-এর প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে বদলায়। তাই অর্ডারের আগে আমরা WhatsApp-এ বর্তমান দাম নিশ্চিত করি।
- FAQ 3
  - Q (EN): How do I pay for ChatAid?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): ChatAid-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- Missing data: Listed price in BDT for any ChatAid plan (none given; price is confirmed on WhatsApp); Plan names, tiers and what each plan includes (only 'All Plans' is listed); Delivery or activation time after payment; Refund or replacement policy; Supported channels for the chatbot (e.g. website, WhatsApp, Facebook) and Bangla language support; Setup steps and whether activation is on the buyer's own account; Usage limits such as number of chats, users or data uploads; Subscription duration options

## /product/content-creator-pack-bangladesh

- English meta: **applied**
- Draft (BN): Content Creator Pack-এ CapCut Pro, Canva Pro, ChatGPT Plus ও ElevenLabs এক প্যাকেজে। bKash, Nagad বা Rocket-এ পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What is included in the Content Creator Pack?
  - A (EN): The pack includes CapCut Pro, Canva Pro, ChatGPT Plus and ElevenLabs, bundled together for creators producing video and social content. Exact plan tiers are confirmed on WhatsApp when the current bundle price is quoted.
  - Q (BN): Content Creator Pack-এ কী কী আছে?
  - A (BN): প্যাকটিতে CapCut Pro, Canva Pro, ChatGPT Plus ও ElevenLabs একসাথে আছে, যা ভিডিও ও সোশ্যাল কনটেন্ট ক্রিয়েটরদের জন্য। সঠিক প্ল্যান টিয়ার বর্তমান বান্ডেল দাম জানানোর সময় WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How much does the Content Creator Pack cost in Bangladesh?
  - A (EN): Bundle pricing depends on the current price of each included tool, so the up-to-date bundle price is confirmed on WhatsApp before you order.
  - Q (BN): বাংলাদেশে Content Creator Pack-এর দাম কত?
  - A (BN): বান্ডেলের দাম অন্তর্ভুক্ত প্রতিটি টুলের বর্তমান দামের ওপর নির্ভর করে। তাই অর্ডারের আগে WhatsApp-এ হালনাগাদ বান্ডেল দাম নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): How do I pay for the Content Creator Pack?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Content Creator Pack-এর পেমেন্ট কীভাবে করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- Missing data: Bundle price in BDT (only confirmed on WhatsApp); Exact plan tiers of CapCut Pro, Canva Pro, ChatGPT Plus and ElevenLabs; Subscription duration/validity period; Delivery time and how access is delivered; Refund or replacement policy; Whether the account is personal/private and how activation works; Usage limits of each included tool; WhatsApp contact number or link for the page

## /product/digital-marketing-pro-pack-bangladesh

- English meta: **applied**
- Draft (BN): Digital Marketing Pro Pack-এ Jasper AI, Canva Pro, ChatGPT Business ও HubSpot একসাথে। bKash, Nagad বা Rocket-এ পেমেন্ট। দাম WhatsApp-এ জানুন।
- FAQ 1
  - Q (EN): What is included in the Digital Marketing Pro Pack?
  - A (EN): The pack bundles Jasper AI, Canva Pro, ChatGPT Business and HubSpot together for marketers running campaigns and content at scale. Exact plan tiers are confirmed on WhatsApp when the current bundle price is quoted.
  - Q (BN): Digital Marketing Pro Pack-এ কী কী আছে?
  - A (BN): এই প্যাকে Jasper AI, Canva Pro, ChatGPT Business ও HubSpot একসাথে আছে, যা ক্যাম্পেইন ও কনটেন্ট নিয়ে কাজ করা মার্কেটারদের জন্য। নির্দিষ্ট প্ল্যান টিয়ার বর্তমান বান্ডেল দামের কোটের সময় WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How much does the Digital Marketing Pro Pack cost in Bangladesh?
  - A (EN): Bundle pricing depends on the current price of each included tool, so the up-to-date bundle price is confirmed on WhatsApp before you order.
  - Q (BN): বাংলাদেশে Digital Marketing Pro Pack-এর দাম কত?
  - A (BN): বান্ডেলের দাম অন্তর্ভুক্ত প্রতিটি টুলের বর্তমান দামের ওপর নির্ভর করে, তাই অর্ডারের আগে WhatsApp-এ সর্বশেষ বান্ডেল দাম নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): How do I pay for the Digital Marketing Pro Pack?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Digital Marketing Pro Pack-এর পেমেন্ট কীভাবে করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- Missing data: Exact plan tier of each included tool (Jasper AI, Canva Pro, ChatGPT Business, HubSpot); Bundle price in BDT (only confirmed on WhatsApp); Subscription duration / billing period; Delivery time and how access is delivered after payment; Refund or replacement policy; Number of seats/users covered by the bundle; Whether the bundle can be renewed or customised (e.g. removing a tool)

## /product/freelancer-pro-pack-bangladesh

- English meta: **applied**
- Draft (BN): ChatGPT, Midjourney, Canva ও ElevenLabs এক প্যাকেজে, একবারেই পেমেন্ট। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে দাম WhatsApp-এ নিশ্চিত করুন।
- FAQ 1
  - Q (EN): What is included in the Freelancer Pro Pack?
  - A (EN): It bundles ChatGPT (Personal), Midjourney, Canva and ElevenLabs for freelancers delivering writing, design and voice work. Exact plan tiers are confirmed on WhatsApp when the current bundle price is quoted.
  - Q (BN): Freelancer Pro Pack-এ কী কী আছে?
  - A (BN): ফ্রিল্যান্সারদের লেখা, ডিজাইন ও ভয়েস কাজের জন্য এতে ChatGPT (Personal), Midjourney, Canva ও ElevenLabs একসাথে আছে। নির্দিষ্ট প্ল্যান টিয়ার বর্তমান বান্ডেল দাম জানানোর সময় WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How much does the Freelancer Pro Pack cost in Bangladesh?
  - A (EN): Bundle pricing depends on the current price of each included tool, so the up-to-date bundle price is confirmed on WhatsApp before you order.
  - Q (BN): বাংলাদেশে Freelancer Pro Pack-এর দাম কত?
  - A (BN): বান্ডেলের দাম অন্তর্ভুক্ত প্রতিটি টুলের বর্তমান দামের ওপর নির্ভর করে, তাই অর্ডারের আগে হালনাগাদ দাম WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): How do I pay for the Freelancer Pro Pack?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Freelancer Pro Pack-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- Missing data: Bundle price in BDT (only confirmed on WhatsApp); Exact plan tier of each included tool; Subscription duration/billing period; Delivery time and how the tools are delivered; Refund or replacement policy; Whether Midjourney/ElevenLabs usage limits apply; Support/after-sales details; WhatsApp contact number or link for quotes

## /product/full-stack-freelancer-stack-bangladesh

- English meta: **applied**
- Draft (BN): Cursor Pro, Bolt.new, Vercel Pro, Supabase ও GitHub Copilot এক বান্ডেলে। bKash, Nagad বা Rocket-এ পেমেন্ট করুন। দাম WhatsApp-এ নিশ্চিত।
- FAQ 1
  - Q (EN): What is included in the Full-Stack Freelancer Stack?
  - A (EN): It bundles Cursor Pro, Bolt.new, Vercel Pro, Supabase and GitHub Copilot for developers shipping client projects end to end. Exact plan tiers are confirmed on WhatsApp when the current bundle price is quoted.
  - Q (BN): ফুল-স্ট্যাক ফ্রিল্যান্সার স্ট্যাকে কী কী আছে?
  - A (BN): এতে ক্লায়েন্ট প্রজেক্ট শুরু থেকে শেষ পর্যন্ত করা ডেভেলপারদের জন্য Cursor Pro, Bolt.new, Vercel Pro, Supabase ও GitHub Copilot একসাথে আছে। সঠিক প্ল্যান টিয়ার বর্তমান বান্ডেল দামের সাথে WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How much does the Full-Stack Freelancer Stack cost in Bangladesh?
  - A (EN): Bundle pricing depends on the current price of each included tool, so the up-to-date bundle price is confirmed on WhatsApp before you order.
  - Q (BN): বাংলাদেশে ফুল-স্ট্যাক ফ্রিল্যান্সার স্ট্যাকের দাম কত?
  - A (BN): বান্ডেলের দাম অন্তর্ভুক্ত প্রতিটি টুলের বর্তমান দামের ওপর নির্ভর করে, তাই অর্ডারের আগে WhatsApp-এ সর্বশেষ বান্ডেল দাম নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): How do I pay for the Full-Stack Freelancer Stack?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): ফুল-স্ট্যাক ফ্রিল্যান্সার স্ট্যাকের পেমেন্ট কীভাবে করব?
  - A (BN): bKash, Nagad, Rocket অথবা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- Missing data: Actual bundle price in BDT (only 'confirmed on WhatsApp' is given); Exact plan tier of each included tool; Delivery time and how the tools are delivered/activated; Subscription duration/validity period; Refund or replacement policy; Whether the bundle can be customised or tools bought separately

## /product/hellofrank-bangladesh

- Draft flags: meta_description_bn is 157 chars (> 155)
- English meta: **not applied** (flagged: meta_description_bn is 157 chars (> 155))
  - Draft (EN): HelloFrank AI customer-support chatbot in Bangladesh: answers routine questions and hands off to a human. Pay via bKash, Nagad, Rocket or bank transfer.
- Draft (BN): HelloFrank AI কাস্টমার-সাপোর্ট চ্যাটবট: সাধারণ প্রশ্নের উত্তর দেয়, প্রয়োজনে মানুষের কাছে হস্তান্তর করে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What does HelloFrank do?
  - A (EN): HelloFrank is an AI customer-support chatbot. It handles routine support questions automatically and hands off to a human when the conversation needs one.
  - Q (BN): HelloFrank কী কাজ করে?
  - A (BN): HelloFrank একটি AI কাস্টমার-সাপোর্ট চ্যাটবট। এটি সাধারণ সাপোর্টের প্রশ্নের উত্তর স্বয়ংক্রিয়ভাবে দেয় এবং প্রয়োজন হলে কথোপকথন মানুষের কাছে হস্তান্তর করে।
- FAQ 2
  - Q (EN): How much does HelloFrank cost in Bangladesh?
  - A (EN): Plan pricing for HelloFrank is set by the provider and changes periodically, so we confirm the current price on WhatsApp before you order.
  - Q (BN): বাংলাদেশে HelloFrank এর দাম কত?
  - A (BN): HelloFrank এর প্ল্যানের দাম প্রোভাইডার নির্ধারণ করে এবং সময়ে সময়ে পরিবর্তন হয়, তাই অর্ডারের আগে আমরা WhatsApp-এ বর্তমান দাম নিশ্চিত করি।
- FAQ 3
  - Q (EN): How do I pay for HelloFrank?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): HelloFrank এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- Missing data: Current plan prices in BDT (data only says price is confirmed on WhatsApp); Plan tiers and what each includes (tier is only 'All Plans'); Supported languages, including whether Bangla is supported; Channels the chatbot works on (website, Facebook, WhatsApp, etc.); Setup process and who does setup; Delivery/activation time and refund policy; Billing period/duration of subscription; Usage limits such as conversation or message caps; Whether the personal access type suits business use

## /product/research-powerhouse-package-bangladesh

- English meta: **not applied** (validator: "AIPS" (the build expands it to the full name and the text grows past the limit))
  - Draft (EN): Claude, Perplexity and Grammarly in one AIPS bundle for researchers and students. Pay pay once; price confirmed on WhatsApp. Pay via bKash or Nagad.
- Draft (BN): গবেষক ও শিক্ষার্থীদের জন্য Claude, Perplexity ও Grammarly এক প্যাকেজে। একবারেই পেমেন্ট, দাম WhatsApp-এ নিশ্চিত। bKash, Nagad-এ পেমেন্ট।
- FAQ 1
  - Q (EN): What is included in the Research Powerhouse Package?
  - A (EN): The package bundles Claude, Perplexity and Grammarly together for researchers and students doing serious reading and writing. Exact plan tiers are confirmed on WhatsApp when the current bundle price is quoted.
  - Q (BN): Research Powerhouse Package-এ কী কী আছে?
  - A (BN): এই প্যাকেজে গবেষক ও শিক্ষার্থীদের জন্য Claude, Perplexity ও Grammarly একসাথে আছে। বর্তমান বান্ডেল দাম জানানোর সময় WhatsApp-এ সঠিক প্ল্যান টিয়ার নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How much does the Research Powerhouse Package cost in Bangladesh?
  - A (EN): Bundle pricing depends on the current price of each included tool, so the up-to-date bundle price is confirmed on WhatsApp before you order.
  - Q (BN): বাংলাদেশে Research Powerhouse Package-এর দাম কত?
  - A (BN): বান্ডেলের দাম প্রতিটি টুলের বর্তমান দামের ওপর নির্ভর করে, তাই অর্ডারের আগে WhatsApp-এ হালনাগাদ বান্ডেল দাম নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): How do I pay for the Research Powerhouse Package?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Research Powerhouse Package-এর পেমেন্ট কীভাবে করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- Missing data: Exact plan tiers of Claude, Perplexity and Grammarly in the bundle; Bundle price in BDT (only confirmed on WhatsApp); Delivery time and how access is delivered; Subscription duration/validity; Refund or replacement policy; Whether the bundle can be bought for a single tool or customised

## /product/thesis-writer-pack-bangladesh

- English meta: **applied**
- Draft (BN): থিসিস রাইটার প্যাক: Claude Pro, Grammarly ও Perplexity একসাথে এক প্যাকেজে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What is included in the Thesis Writer Pack?
  - A (EN): It bundles Claude Pro (Personal), Grammarly and Perplexity together for thesis and dissertation writers. Exact plan tiers are confirmed on WhatsApp when the current bundle price is quoted.
  - Q (BN): থিসিস রাইটার প্যাকে কী কী আছে?
  - A (BN): থিসিস ও ডিসার্টেশন লেখকদের জন্য এতে Claude Pro (Personal), Grammarly ও Perplexity একসাথে আছে। সঠিক প্ল্যান টিয়ার বর্তমান বান্ডেল দাম জানানোর সময় WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How much does the Thesis Writer Pack cost in Bangladesh?
  - A (EN): Bundle pricing depends on the current price of each included tool, so the up-to-date bundle price is confirmed on WhatsApp before you order.
  - Q (BN): বাংলাদেশে থিসিস রাইটার প্যাকের দাম কত?
  - A (BN): বান্ডেলের দাম অন্তর্ভুক্ত প্রতিটি টুলের বর্তমান দামের ওপর নির্ভর করে, তাই অর্ডারের আগে হালনাগাদ দাম WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): How do I pay for the Thesis Writer Pack?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): থিসিস রাইটার প্যাকের পেমেন্ট কীভাবে করব?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ডের প্রয়োজন নেই।
- Missing data: Actual bundle price in BDT (only confirmed on WhatsApp); Exact plan tiers of Grammarly and Perplexity in the bundle; Subscription duration/validity period; Delivery time and how the bundle is delivered; Refund or replacement policy; Whether Claude Pro, Grammarly and Perplexity are each on the buyer's own account (not stated); Usage limits of each included tool

## /product/video-creator-pack-bangladesh

- English meta: **not applied** (validator: "AIPS" (the build expands it to the full name and the text grows past the limit))
  - Draft (EN): Video Creator Pack: Runway, ElevenLabs, HeyGen and ChatGPT in one AIPS bundle for video creators. Pay pay once; price confirmed on WhatsApp.
- Draft (BN): Video Creator Pack-এ Runway, ElevenLabs, HeyGen ও ChatGPT এক প্যাকেজে। একবারে পেমেন্ট, দাম WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 1
  - Q (EN): What is included in the Video Creator Pack?
  - A (EN): The pack bundles Runway, ElevenLabs, HeyGen and ChatGPT for video creators, covering generation, voice and avatars. Exact plan tiers are confirmed on WhatsApp when the current bundle price is quoted.
  - Q (BN): Video Creator Pack-এ কী কী আছে?
  - A (BN): এই প্যাকেজে ভিডিও ক্রিয়েটরদের জন্য Runway, ElevenLabs, HeyGen ও ChatGPT একসাথে আছে, যা জেনারেশন, ভয়েস ও অ্যাভাটার কভার করে। সঠিক প্ল্যান টিয়ার বর্তমান বান্ডেল দাম জানানোর সময় WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 2
  - Q (EN): How much does the Video Creator Pack cost in Bangladesh?
  - A (EN): Bundle pricing depends on the current price of each included tool, so the up-to-date bundle price is confirmed on WhatsApp before you order.
  - Q (BN): বাংলাদেশে Video Creator Pack-এর দাম কত?
  - A (BN): বান্ডেলের দাম অন্তর্ভুক্ত প্রতিটি টুলের বর্তমান দামের উপর নির্ভর করে, তাই অর্ডারের আগে WhatsApp-এ হালনাগাদ বান্ডেল দাম নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): How do I pay for the Video Creator Pack?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international credit card is required.
  - Q (BN): Video Creator Pack-এর জন্য কীভাবে পেমেন্ট করব?
  - A (BN): বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক ক্রেডিট কার্ড লাগে না।
- Missing data: Actual bundle price in BDT (only 'confirmed on WhatsApp' is given); Exact plan tier of each included tool (Runway, ElevenLabs, HeyGen, ChatGPT); Subscription duration / billing period; Delivery or activation time; Refund or replacement policy; Usage limits or credits per tool; Whether the account is private/individual or how access is provided; Support availability after purchase

## /services/ai-workspace-setup-training

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Get ChatGPT, Claude or Gemini set up for your work, with a 60-minute live video training and a prompt pack of 15+ prompts. BDT 2990 one-time.
- Draft (BN): আপনার কাজ অনুযায়ী ChatGPT, Claude বা Gemini সেটআপ, ৬০ মিনিটের লাইভ ট্রেনিং ও ১৫+ প্রম্পট। BDT 2990, একবারের ফি।
- FAQ 1
  - Q (EN): How much does AI Workspace Setup + Training cost, and is the AI subscription included?
  - A (EN): The fee is BDT 2990, one-time. The AI subscription itself is a separate cost and is not included. We confirm the scope, the call time and the fee before you pay.
  - Q (BN): AI Workspace Setup + Training-এর খরচ কত, আর AI সাবস্ক্রিপশন কি এতে ধরা আছে?
  - A (BN): ফি BDT 2990, একবারের জন্য। AI সাবস্ক্রিপশন আলাদা খরচ, এই ফির মধ্যে নেই। পেমেন্টের আগে আমরা কাজের পরিধি, কলের সময় ও ফি নিশ্চিত করি।
- FAQ 2
  - Q (EN): What do I get with this service?
  - A (EN): [withheld: mentions shared plans]
  - Q (BN): এই সার্ভিসে আমি কী কী পাব?
  - A (BN): [withheld: mentions shared plans]
- FAQ 3
  - Q (EN): Can I ask questions after the call, and in which language is the training?
  - A (EN): Yes. You can ask follow-up questions on WhatsApp for 7 days after the call. The 60-minute live training is held in Bangla or English. AI output can be wrong, so important work still needs your own review, and results are not guaranteed.
  - Q (BN): কলের পরে কি প্রশ্ন করা যাবে, আর ট্রেনিং কোন ভাষায় হয়?
  - A (BN): হ্যাঁ, কলের পর ৭ দিন WhatsApp-এ ফলো-আপ প্রশ্ন করা যাবে। ৬০ মিনিটের লাইভ ট্রেনিং বাংলা বা ইংরেজিতে হয়। AI-এর উত্তর ভুল হতে পারে, তাই গুরুত্বপূর্ণ কাজ নিজে যাচাই করতে হবে; ফলাফলের নিশ্চয়তা দেওয়া হয় না।
- Missing data: Accepted payment methods; How soon a call can be scheduled after contacting on WhatsApp; Rescheduling and cancellation policy; Refund policy; Which specific plans of ChatGPT, Claude or Gemini are supported, and their subscription prices; Whether the call is recorded and whether any materials are kept after the call; Whether the prompt pack is delivered in Bangla, English or both

## /services/team-ai-training-workshop

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Live 3-hour online AI workshop for teams of up to 10, in Bangla or English, built on your own tasks. From BDT 14990. Scope and fee approved first.
- Draft (BN): টিমের জন্য ৩ ঘণ্টার লাইভ অনলাইন AI ওয়ার্কশপ, সর্বোচ্চ ১০ জন, বাংলা বা ইংরেজিতে। আপনার নিজের কাজ নিয়ে। শুরু BDT 14990।
- FAQ 1
  - Q (EN): What does the Team AI Training Workshop include?
  - A (EN): It is one 3-hour live online session for up to 10 people, in Bangla or English. It starts with a discovery call to choose 3 to 5 real tasks from your team's work. Your team practises with ChatGPT, Claude or Gemini on your own examples. You also get a prompt library, a one-page guide on what to and not to paste into AI tools, session notes and 14 days of follow-up questions for the team lead.
  - Q (BN): Team AI Training Workshop-এ কী কী থাকছে?
  - A (BN): এটি সর্বোচ্চ ১০ জনের জন্য একটি ৩ ঘণ্টার লাইভ অনলাইন সেশন, বাংলা বা ইংরেজিতে। শুরুতে একটি ডিসকভারি কলে আপনার টিমের কাজ থেকে ৩ থেকে ৫টি বাস্তব টাস্ক বেছে নেওয়া হয়। টিম নিজেদের উদাহরণ নিয়ে ChatGPT, Claude বা Gemini-তে হাতে-কলমে অনুশীলন করে। সঙ্গে থাকে একটি প্রম্পট লাইব্রেরি, AI টুলে কী পেস্ট করা উচিত আর কী উচিত নয় তা নিয়ে এক পাতার গাইড, সেশন নোট এবং টিম লিডের জন্য ১৪ দিনের ফলো-আপ প্রশ্নের সুযোগ।
- FAQ 2
  - Q (EN): Are AI tool subscriptions included in the price, and what if my team has more than 10 people?
  - A (EN): No. AI subscriptions for team members are a separate cost. More than 10 people, extra sessions or an on-site session are quoted separately. The workshop price starts from BDT 14990.
  - Q (BN): দামের মধ্যে কি AI টুলের সাবস্ক্রিপশন ধরা আছে? টিমে ১০ জনের বেশি হলে কী হবে?
  - A (BN): না। টিম সদস্যদের AI সাবস্ক্রিপশন আলাদা খরচ। ১০ জনের বেশি, অতিরিক্ত সেশন বা অন-সাইট সেশনের জন্য আলাদা কোট দেওয়া হয়। ওয়ার্কশপের মূল্য শুরু BDT 14990 থেকে।
- FAQ 3
  - Q (EN): How does booking work, and is this a certification course?
  - A (EN): You tell us your team size, the kind of work and the tools you already have. We send a written scope, date and fee for you to approve, then run the live session on your team's own tasks. Your team keeps the prompt library and usage guide. It teaches practical use and is not a certification course, and productivity gains are not guaranteed.
  - Q (BN): বুকিং কীভাবে হয়, আর এটি কি সার্টিফিকেশন কোর্স?
  - A (BN): আপনি টিমের সাইজ, কাজের ধরন ও আপনাদের বর্তমান টুলের কথা জানান। আমরা লিখিত স্কোপ, তারিখ ও ফি পাঠাই, আপনি অনুমোদন দিলে টিমের নিজস্ব কাজ নিয়ে লাইভ সেশন হয়। প্রম্পট লাইব্রেরি ও ব্যবহার-গাইড টিমের কাছেই থাকে। এটি ব্যবহারিক প্রশিক্ষণ, সার্টিফিকেশন কোর্স নয়, এবং উৎপাদনশীলতা বাড়ার কোনো নিশ্চয়তা নেই।
- Missing data: Payment methods and when payment is due; Cancellation, rescheduling and refund policy; Typical lead time to book a date; Which video platform the live session runs on; Whether the session is recorded; Trainer name and experience; What the 'from' price does and does not cover, and how extra-people or on-site quotes are calculated; Whether the workshop works with free versions of ChatGPT, Claude or Gemini; Sample prompt library or past workshop examples

## /services/ai-360-managed-plan

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): AI 360 Managed Plan from BDT 9990 per month: AI tool review, one workflow each month, up to 2 hours of training and priority WhatsApp support.
- Draft (BN): AI 360 Managed Plan মাসিক BDT 9990 থেকে: AI টুল রিভিউ, প্রতি মাসে একটি ওয়ার্কফ্লো, ২ ঘণ্টা পর্যন্ত ট্রেনিং ও WhatsApp সাপোর্ট।
- FAQ 1
  - Q (EN): What do I get each month with the AI 360 Managed Plan?
  - A (EN): Each month you get a review of the AI tools you pay for, renewal reminders and plan changes handled through AIPS, one workflow built or improved (such as replies, content, reports or research), up to 2 hours of live training or working sessions, priority WhatsApp support during business hours, and a short monthly report.
  - Q (BN): AI 360 Managed Plan-এ প্রতি মাসে আমি কী কী পাব?
  - A (BN): প্রতি মাসে আপনি পাবেন: আপনার পেইড AI টুলের রিভিউ, AIPS-এর মাধ্যমে রিনিউয়াল রিমাইন্ডার ও প্ল্যান পরিবর্তন, একটি ওয়ার্কফ্লো তৈরি বা উন্নত করা (যেমন রিপ্লাই, কনটেন্ট, রিপোর্ট বা রিসার্চ), ২ ঘণ্টা পর্যন্ত লাইভ ট্রেনিং বা ওয়ার্কিং সেশন, ব্যবসায়িক সময়ে অগ্রাধিকার WhatsApp সাপোর্ট এবং একটি সংক্ষিপ্ত মাসিক রিপোর্ট।
- FAQ 2
  - Q (EN): Does the BDT 9990 monthly price include my AI subscriptions?
  - A (EN): No. The plan starts from BDT 9990 per month. AI subscriptions, API usage and other third-party charges are billed separately at the current price. The monthly scope is one workflow and up to 2 training hours; larger builds are quoted separately.
  - Q (BN): মাসিক BDT 9990 মূল্যের মধ্যে কি আমার AI সাবস্ক্রিপশন অন্তর্ভুক্ত?
  - A (BN): না। প্ল্যানটি মাসিক BDT 9990 থেকে শুরু। AI সাবস্ক্রিপশন, API ব্যবহার এবং অন্যান্য থার্ড-পার্টি চার্জ আলাদাভাবে বর্তমান মূল্যে বিল হয়। মাসিক পরিসর একটি ওয়ার্কফ্লো ও ২ ঘণ্টা পর্যন্ত ট্রেনিং; বড় কাজের জন্য আলাদা কোট দেওয়া হয়।
- FAQ 3
  - Q (EN): How does the plan start, and can I stop whenever I want?
  - A (EN): We start with a call to understand your business, tools and goals. You then approve a written plan for the first month with the fee and the scope. At month end you receive a report and decide whether to continue. It is a monthly plan, and you can stop at the end of any paid month.
  - Q (BN): প্ল্যান কীভাবে শুরু হয়, আর আমি কি যেকোনো সময় বন্ধ করতে পারব?
  - A (BN): শুরুতে একটি কলে আপনার ব্যবসা, টুল ও লক্ষ্য বোঝা হয়। এরপর প্রথম মাসের ফি ও স্কোপসহ লিখিত প্ল্যান আপনি অনুমোদন করেন। মাস শেষে রিপোর্ট পাবেন এবং চালিয়ে যাবেন কি না সিদ্ধান্ত নেবেন। এটি মাসিক প্ল্যান; যেকোনো পেইড মাসের শেষে বন্ধ করতে পারবেন।
- Missing data: Refund or cancellation terms beyond stopping at the end of a paid month; Accepted payment methods and how the monthly fee is invoiced; How soon after the first call the first month starts; Exact business-hours window for priority WhatsApp support; What the written plan fee can be above the 'from' price of BDT 9990 and what changes it; Pricing or range for larger builds that are quoted separately; Which AI tools and example workflows are supported or have been delivered; Whether training sessions are in Bangla, English or both

## /services/custom-ai-agent-workflow-build

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Get one custom AI agent or workflow built for a repeated business task, from 19990 BDT. Scope, timeline and fee confirmed in writing before payment.
- Draft (BN): আপনার ব্যবসার একটি পুনরাবৃত্ত কাজের জন্য কাস্টম AI এজেন্ট বা ওয়ার্কফ্লো, 19990 BDT থেকে। স্কোপ, সময় ও ফি পেমেন্টের আগে লিখিতভাবে নিশ্চিত।
- FAQ 1
  - Q (EN): How much does a custom AI agent or workflow cost?
  - A (EN): The price starts from 19990 BDT. This covers one agent or workflow with up to 2 connections to your existing tools. More than that is quoted separately. AI API usage, automation platform fees and other third-party charges are separate and paid by you.
  - Q (BN): কাস্টম AI এজেন্ট বা ওয়ার্কফ্লো বানাতে কত খরচ হয়?
  - A (BN): মূল্য শুরু 19990 BDT থেকে। এতে একটি এজেন্ট বা ওয়ার্কফ্লো এবং আপনার বিদ্যমান টুলের সাথে সর্বোচ্চ ২টি সংযোগ অন্তর্ভুক্ত। এর বেশি হলে আলাদা কোট করা হয়। AI API ব্যবহার, অটোমেশন প্ল্যাটফর্ম ফি ও অন্যান্য থার্ড-পার্টি খরচ আলাদা এবং আপনাকে দিতে হবে।
- FAQ 2
  - Q (EN): How does the process work and what do I get at the end?
  - A (EN): You describe the task and how it is done today. We send a written scope with inclusions, timeline and fee. We then build and test with your examples, and you review the results. At handover you get a call, written instructions and 14 days of fixes. The timeline is project-based and confirmed in writing before payment.
  - Q (BN): প্রক্রিয়াটি কীভাবে চলে এবং শেষে আমি কী পাব?
  - A (BN): আপনি কাজটি এবং বর্তমানে কীভাবে হয় তা জানান। আমরা অন্তর্ভুক্ত বিষয়, সময়সীমা ও ফিসহ লিখিত স্কোপ পাঠাই। এরপর আপনার উদাহরণ দিয়ে তৈরি ও টেস্ট করি এবং আপনি ফলাফল রিভিউ করেন। হ্যান্ডওভারে থাকে একটি কল, লিখিত নির্দেশনা এবং ১৪ দিনের ফিক্স। সময়সীমা প্রজেক্টভিত্তিক এবং পেমেন্টের আগে লিখিতভাবে নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): Can the AI handle payments, refunds or WhatsApp replies automatically?
  - A (EN): The build keeps a human approval step for payments, refunds and legal or medical matters, since AI can make mistakes. Automated WhatsApp or Messenger replies depend on Meta's own rules and approvals, which we do not control.
  - Q (BN): AI কি পেমেন্ট, রিফান্ড বা WhatsApp রিপ্লাই নিজে থেকে সামলাতে পারবে?
  - A (BN): AI ভুল করতে পারে, তাই পেমেন্ট, রিফান্ড এবং আইনি বা চিকিৎসা বিষয়ে বিল্ডে মানুষের অনুমোদনের ধাপ রাখা হয়। WhatsApp বা Messenger-এর স্বয়ংক্রিয় রিপ্লাই Meta-র নিজস্ব নিয়ম ও অনুমোদনের উপর নির্ভর করে, যা আমাদের নিয়ন্ত্রণে নেই।
- Missing data: Payment methods accepted (e.g. bKash, Nagad, card); Refund or cancellation policy if the project is not completed; Typical timeline range in days or weeks; Whether the build is delivered in Bangla as well as English; Who owns the finished agent/workflow and its accounts after handover; [withheld: mentions shared plans]; Support terms after the 14-day fix period; Example past projects or case studies

## /services/deepseek-api-credit

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Buy DeepSeek API $10 Credit for BDT 1990 with BDT payment support, activation and basic API setup guidance. Usage is metered, not unlimited.
- Draft (BN): DeepSeek API $10 Credit মাত্র BDT 1990। BDT পেমেন্ট সাপোর্ট, অ্যাক্টিভেশন ও বেসিক API সেটআপ গাইডেন্স। ব্যবহার মিটার্ড, আনলিমিটেড নয়।
- FAQ 1
  - Q (EN): What do I get with the DeepSeek API $10 Credit and how much does it cost?
  - A (EN): You get a $10 API usage balance for BDT 1990, along with activation and basic setup support and basic API connection guidance.
  - Q (BN): DeepSeek API $10 Credit-এ আমি কী পাব এবং দাম কত?
  - A (BN): BDT 1990 মূল্যে আপনি $10 API usage balance পাবেন, সাথে অ্যাক্টিভেশন ও বেসিক সেটআপ সাপোর্ট এবং বেসিক API সংযোগ গাইডেন্স থাকবে।
- FAQ 2
  - Q (EN): Is the credit unlimited, and how long does it last?
  - A (EN): No, it is not unlimited. Token usage is metered by the provider, and the credit lasts until the purchased API balance is consumed.
  - Q (BN): ক্রেডিট কি আনলিমিটেড, আর কতদিন চলবে?
  - A (BN): না, এটি আনলিমিটেড নয়। টোকেন ব্যবহার প্রোভাইডার মিটার করে, এবং কেনা API ব্যালেন্স শেষ না হওয়া পর্যন্ত ক্রেডিট চলবে।
- FAQ 3
  - Q (EN): Should I check anything before paying, and can I pay in BDT?
  - A (EN): Yes, BDT payment is supported. Provider model availability, token pricing and limits can change, so current provider pricing and limits are reconfirmed before payment.
  - Q (BN): পেমেন্টের আগে কিছু যাচাই করা উচিত কি, আর BDT-তে পেমেন্ট করা যাবে?
  - A (BN): হ্যাঁ, BDT পেমেন্ট সাপোর্ট আছে। প্রোভাইডারের মডেল প্রাপ্যতা, টোকেন প্রাইসিং ও লিমিট পরিবর্তন হতে পারে, তাই পেমেন্টের আগে বর্তমান প্রোভাইডার প্রাইসিং ও লিমিট পুনরায় নিশ্চিত করা হয়।
- Missing data: Accepted BDT payment methods (e.g. bKash, Nagad, bank); Delivery or activation time; Refund policy; How the credit is delivered or applied (own API key/account or other); Supported DeepSeek models and current provider token pricing; Scope and limits of basic setup support (hours, channels)

## /services/developer-full-setup

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Developer Full Setup for BDT 3490 one-time: VS Code, Git, GitHub, Cloudflare deployment, DNS/SSL and video-call handover on your own PC.
- Draft (BN): নিজের কম্পিউটারে AI কোডিং ওয়ার্কফ্লো, VS Code, Git, GitHub ও Cloudflare সেটআপ, এককালীন BDT 3490। ভিডিও কলে হ্যান্ডওভারসহ।
- FAQ 1
  - Q (EN): What does the Developer Full Setup include?
  - A (EN): It is a one-time setup (BDT 3490) of an AI-assisted development environment on your own computer. It covers AI coding workflow setup, VS Code + Git configuration, GitHub private repository setup, Cloudflare deployment workflow, Domain + DNS + SSL/CDN setup, and PC configuration with a video-call handover.
  - Q (BN): Developer Full Setup-এ কী কী থাকছে?
  - A (BN): এটি আপনার নিজের কম্পিউটারে AI-সহায়তাযুক্ত ডেভেলপমেন্ট এনভায়রনমেন্টের এককালীন সেটআপ (BDT 3490)। এতে আছে AI coding workflow সেটআপ, VS Code + Git কনফিগারেশন, GitHub private repository সেটআপ, Cloudflare deployment workflow, Domain + DNS + SSL/CDN সেটআপ এবং PC কনফিগারেশনসহ ভিডিও কলে হ্যান্ডওভার।
- FAQ 2
  - Q (EN): Are AI subscriptions, API credits and domain registration included in the price?
  - A (EN): No. Paid AI subscriptions and API credits are not unlimited and are not automatically included. Domain registration and paid third-party plans are also separate unless quoted. The setup itself is one-time, and paid AI/provider usage is separate.
  - Q (BN): দামের মধ্যে কি AI সাবস্ক্রিপশন, API ক্রেডিট ও ডোমেইন রেজিস্ট্রেশন ধরা আছে?
  - A (BN): না। পেইড AI সাবস্ক্রিপশন ও API ক্রেডিট আনলিমিটেড নয় এবং স্বয়ংক্রিয়ভাবে অন্তর্ভুক্তও নয়। ডোমেইন রেজিস্ট্রেশন ও পেইড থার্ড-পার্টি প্ল্যান আলাদা, তবে কোটেশনে যুক্ত থাকলে ভিন্ন। সেটআপ এককালীন, আর পেইড AI/প্রোভাইডার ব্যবহার আলাদা।
- FAQ 3
  - Q (EN): Does this service include building my full website?
  - A (EN): No. Full website development is a separate service unless it is added. This service sets up your development environment and deployment workflow.
  - Q (BN): এই সার্ভিসে কি আমার পুরো ওয়েবসাইট তৈরি করে দেওয়া হয়?
  - A (BN): না। পুরো ওয়েবসাইট ডেভেলপমেন্ট আলাদা সার্ভিস, তবে যুক্ত করলে ভিন্ন। এই সার্ভিসে আপনার ডেভেলপমেন্ট এনভায়রনমেন্ট ও deployment workflow সেটআপ করা হয়।
- Missing data: Delivery/turnaround time and how the video-call session is scheduled (confirmed before payment?); Refund or cancellation policy; Supported operating systems and minimum PC requirements; Which specific AI coding tools are set up in the workflow; How to order and accepted payment methods; Estimated length of the video-call handover; Support or follow-up after handover; Customer prerequisites (e.g. existing GitHub/Cloudflare accounts)

## /services/complete-website-starter

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Responsive business website built, deployed and handed over with SEO, speed and security basics. From BDT 6990. Final price depends on scope.
- Draft (BN): রেসপনসিভ বিজনেস ওয়েবসাইট তৈরি, ডিপ্লয় ও হ্যান্ডওভার, সাথে SEO, স্পিড ও সিকিউরিটি বেসিক। BDT 6990 থেকে শুরু।
- FAQ 1
  - Q (EN): What is included in the Complete Website Starter?
  - A (EN): It covers responsive website development, cloud deployment, domain + DNS + SSL/CDN setup, basic technical SEO, speed optimization, a security baseline and a Contact/WhatsApp CTA. The website is built, deployed and handed over.
  - Q (BN): Complete Website Starter-এ কী কী অন্তর্ভুক্ত?
  - A (BN): এতে আছে রেসপনসিভ ওয়েবসাইট ডেভেলপমেন্ট, ক্লাউড ডিপ্লয়মেন্ট, ডোমেইন + DNS + SSL/CDN সেটআপ, বেসিক টেকনিক্যাল SEO, স্পিড অপটিমাইজেশন, সিকিউরিটি বেসলাইন এবং Contact/WhatsApp CTA। ওয়েবসাইটটি তৈরি, ডিপ্লয় ও হ্যান্ডওভার করা হয়।
- FAQ 2
  - Q (EN): How much does the Complete Website Starter cost?
  - A (EN): The price starts from BDT 6990. The final price depends on the number of pages, design complexity and integrations. It is a project-based service.
  - Q (BN): Complete Website Starter-এর দাম কত?
  - A (BN): দাম BDT 6990 থেকে শুরু। চূড়ান্ত দাম নির্ভর করে পেজের সংখ্যা, ডিজাইনের জটিলতা ও ইন্টিগ্রেশনের ওপর। এটি প্রজেক্টভিত্তিক সার্ভিস।
- FAQ 3
  - Q (EN): [withheld: credential wording]
  - A (EN): [withheld: credential wording]
  - Q (BN): [withheld: credential wording]
  - A (BN): [withheld: credential wording]
- Missing data: Delivery timeline (only 'Project-based delivery' is given); Number of pages included in the starting price; Revision policy and support after handover; Payment terms and refund policy; Domain and hosting/third-party service costs; Sample or past website work; Details of the 'Basic technical SEO' and 'Security baseline' scope; How to request a quote and what information is needed

## /services/business-website-pro

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Business Website Pro from BDT 9990: 5-8 core pages, lead form, WhatsApp CTA, analytics and Search Console setup with a technical SEO foundation.
- Draft (BN): Business Website Pro BDT 9990 থেকে: ৫-৮টি কোর পেজ, লিড ফর্ম, WhatsApp CTA, অ্যানালিটিক্স ও Search Console সেটআপ এবং টেকনিক্যাল SEO ভিত্তি।
- FAQ 1
  - Q (EN): What is included in Business Website Pro?
  - A (EN): It includes 5-8 core business pages, a lead/contact form, a WhatsApp conversion CTA, analytics setup, Google Search Console setup, a technical SEO foundation, and performance and security optimization.
  - Q (BN): Business Website Pro-তে কী কী অন্তর্ভুক্ত?
  - A (BN): এতে আছে ৫-৮টি কোর বিজনেস পেজ, লিড/কন্ট্যাক্ট ফর্ম, WhatsApp কনভার্শন CTA, অ্যানালিটিক্স সেটআপ, Google Search Console সেটআপ, টেকনিক্যাল SEO ভিত্তি এবং পারফরম্যান্স ও সিকিউরিটি অপ্টিমাইজেশন।
- FAQ 2
  - Q (EN): How much does Business Website Pro cost?
  - A (EN): The price starts from BDT 9990 and is project-based. Custom booking, CRM, large content and paid integrations are separately scoped, so they are not part of this starting price.
  - Q (BN): Business Website Pro-এর দাম কত?
  - A (BN): দাম BDT 9990 থেকে শুরু এবং এটি প্রজেক্টভিত্তিক। কাস্টম বুকিং, CRM, বড় কন্টেন্ট ও পেইড ইন্টিগ্রেশন আলাদাভাবে স্কোপ করা হয়, তাই এগুলো এই শুরুর দামের অংশ নয়।
- FAQ 3
  - Q (EN): Will the SEO setup guarantee rankings or sales?
  - A (EN): No. The SEO setup gives a technical SEO foundation and Search Console setup, but it does not guarantee rankings, leads or sales.
  - Q (BN): SEO সেটআপ কি র‍্যাঙ্কিং বা বিক্রির নিশ্চয়তা দেয়?
  - A (BN): না। SEO সেটআপে টেকনিক্যাল SEO ভিত্তি ও Search Console সেটআপ থাকে, কিন্তু র‍্যাঙ্কিং, লিড বা বিক্রির নিশ্চয়তা দেওয়া হয় না।
- Missing data: Delivery timeline for the project; Payment terms and refund or revision policy; Whether hosting and domain are included or extra; Number of revisions included; Pricing for custom booking, CRM, large content and paid integrations; Content requirements from the client (text, images, logo); Platform or technology used to build the site

## /services/landing-page-lead-funnel

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Landing page with lead form, WhatsApp CTA, tracking and mobile optimization to turn campaign traffic into leads. Project-based, from 4990 BDT.
- Draft (BN): লিড ফর্ম, WhatsApp CTA, ট্র্যাকিং ও মোবাইল অপটিমাইজেশনসহ ল্যান্ডিং পেজ। ক্যাম্পেইন ট্রাফিককে লিডে বদলাতে সাহায্য করে। শুরু ৪৯৯০ BDT থেকে।
- FAQ 1
  - Q (EN): What is included in the Landing Page + Lead Funnel service?
  - A (EN): It includes a conversion-focused landing page, a lead form, a WhatsApp CTA, basic analytics/event tracking, mobile optimization, speed optimization and a confirmation flow.
  - Q (BN): Landing Page + Lead Funnel সার্ভিসে কী কী থাকে?
  - A (BN): এতে থাকে কনভার্শন-কেন্দ্রিক ল্যান্ডিং পেজ, লিড ফর্ম, WhatsApp CTA, বেসিক অ্যানালিটিক্স/ইভেন্ট ট্র্যাকিং, মোবাইল অপটিমাইজেশন, স্পিড অপটিমাইজেশন এবং কনফার্মেশন ফ্লো।
- FAQ 2
  - Q (EN): How much does it cost and how is it delivered?
  - A (EN): The price starts from 4990 BDT. Delivery is project-based.
  - Q (BN): এর খরচ কত এবং কীভাবে ডেলিভারি হয়?
  - A (BN): মূল্য শুরু ৪৯৯০ BDT থেকে। ডেলিভারি প্রজেক্ট-ভিত্তিক।
- FAQ 3
  - Q (EN): Does the price include ad spend or guarantee leads?
  - A (EN): No. Ad spend, ad management, CRM subscriptions and external automation fees are separate. Lead volume and conversion rate are not guaranteed.
  - Q (BN): দামের মধ্যে কি বিজ্ঞাপনের খরচ আছে, বা লিডের নিশ্চয়তা আছে?
  - A (BN): না। বিজ্ঞাপনের খরচ, অ্যাড ম্যানেজমেন্ট, CRM সাবস্ক্রিপশন ও বাইরের অটোমেশন ফি আলাদা। লিডের সংখ্যা ও কনভার্শন রেটের নিশ্চয়তা দেওয়া হয় না।
- Missing data: Delivery timeline in days or weeks; What the 'from' price covers vs. higher tiers or add-ons; Number of pages, revisions and sections included; Payment methods and payment terms; Refund or cancellation policy; Domain and hosting: who provides and pays; What the client must supply (content, logo, images); Which analytics tools are used for tracking; Languages supported (Bangla/English); Post-delivery support or edits

## /services/ecommerce-starter

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): E-commerce Starter from 14990 BDT: responsive storefront, product catalog, cart/order flow, domain, deployment, SSL/CDN and basic SEO setup.
- Draft (BN): E-commerce Starter 14990 BDT থেকে: রেসপনসিভ স্টোরফ্রন্ট, প্রোডাক্ট ক্যাটালগ, কার্ট/অর্ডার ফ্লো, ডোমেইন, ডিপ্লয়মেন্ট, SSL/CDN ও বেসিক SEO সেটআপ।
- FAQ 1
  - Q (EN): What is included in the E-commerce Starter service?
  - A (EN): It is a starter online store with a product catalog, order flow and scalable architecture. Features listed: responsive storefront, product catalog, cart/order flow, basic admin/data setup, domain + deployment, SSL/CDN, and basic analytics and SEO setup.
  - Q (BN): E-commerce Starter সার্ভিসে কী কী পাওয়া যায়?
  - A (BN): এটি একটি স্টার্টার অনলাইন স্টোর, যেখানে প্রোডাক্ট ক্যাটালগ, অর্ডার ফ্লো এবং স্কেলযোগ্য আর্কিটেকচার আছে। ফিচার: রেসপনসিভ স্টোরফ্রন্ট, প্রোডাক্ট ক্যাটালগ, কার্ট/অর্ডার ফ্লো, বেসিক অ্যাডমিন/ডেটা সেটআপ, ডোমেইন + ডিপ্লয়মেন্ট, SSL/CDN এবং বেসিক অ্যানালিটিক্স ও SEO সেটআপ।
- FAQ 2
  - Q (EN): How much does the E-commerce Starter cost, and is the price fixed?
  - A (EN): The price starts from 14990 BDT. It is a project-based delivery, and the final scope depends on product count and workflow.
  - Q (BN): E-commerce Starter-এর দাম কত, এবং দাম কি নির্দিষ্ট?
  - A (BN): দাম 14990 BDT থেকে শুরু। এটি প্রজেক্টভিত্তিক ডেলিভারি, এবং চূড়ান্ত স্কোপ নির্ভর করে প্রোডাক্টের সংখ্যা ও ওয়ার্কফ্লোর ওপর।
- FAQ 3
  - Q (EN): What is not included in the E-commerce Starter?
  - A (EN): Gateway onboarding/fees, advanced inventory, logistics, ERP and custom dashboards are separate and not part of the starter price.
  - Q (BN): E-commerce Starter-এ কী কী অন্তর্ভুক্ত নয়?
  - A (BN): গেটওয়ে অনবোর্ডিং/ফি, অ্যাডভান্সড ইনভেন্টরি, লজিস্টিকস, ERP এবং কাস্টম ড্যাশবোর্ড আলাদা, এবং স্টার্টার প্যাকেজের অন্তর্ভুক্ত নয়।
- Missing data: Delivery timeline for the project (only 'Project-based delivery' is given); Payment terms and accepted payment methods for buying this service; Refund or revision policy; Whether domain and hosting/CDN costs are included in the price or billed separately; Number of products or pages covered by the starting price; Which payment gateways can be integrated in Bangladesh; Post-launch support or maintenance terms; Whether the store admin can be managed by the client without technical help

## /services/ai-customer-support-assistant

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Website AI chat assistant setup from 6990 BDT: business FAQ setup, lead capture, human escalation and testing. AI/API usage is charged separately.
- Draft (BN): ওয়েবসাইটের AI চ্যাট অ্যাসিস্ট্যান্ট সেটআপ ৬990 BDT থেকে: FAQ সেটআপ, লিড ক্যাপচার, হিউম্যান এস্কেলেশন ও টেস্টিং। AI/API খরচ আলাদা।
- FAQ 1
  - Q (EN): What is included in the AI Customer Support Assistant setup?
  - A (EN): The setup includes website chat assistant setup, business FAQ/knowledge setup, lead capture, a human escalation path, basic guardrails, and testing and handover. Setup starts from 6990 BDT.
  - Q (BN): AI Customer Support Assistant সেটআপে কী কী অন্তর্ভুক্ত?
  - A (BN): সেটআপে আছে ওয়েবসাইট চ্যাট অ্যাসিস্ট্যান্ট সেটআপ, বিজনেস FAQ/নলেজ সেটআপ, লিড ক্যাপচার, হিউম্যান এস্কেলেশন পাথ, বেসিক গার্ডরেইল এবং টেস্টিং ও হ্যান্ডওভার। সেটআপ শুরু 6990 BDT থেকে।
- FAQ 2
  - Q (EN): Is the 6990 BDT price all I pay, or are there ongoing costs?
  - A (EN): 6990 BDT is the setup price (from). Ongoing AI/provider usage is separate, and AI/API usage charges are not included in the setup price.
  - Q (BN): 6990 BDT কি পুরো খরচ, নাকি চলমান খরচ আছে?
  - A (BN): 6990 BDT হলো সেটআপের শুরুর মূল্য। চলমান AI/প্রোভাইডার ব্যবহারের খরচ আলাদা, এবং AI/API ব্যবহারের চার্জ সেটআপ মূল্যের মধ্যে অন্তর্ভুক্ত নয়।
- FAQ 3
  - Q (EN): Can the AI assistant decide on payments, refunds or legal matters by itself?
  - A (EN): No. The AI should not make high-impact payment, refund or legal decisions without human approval. The service includes a human escalation path, and answer quality depends on the knowledge base you supply.
  - Q (BN): AI অ্যাসিস্ট্যান্ট কি নিজে পেমেন্ট, রিফান্ড বা আইনি বিষয়ে সিদ্ধান্ত নিতে পারে?
  - A (BN): না। মানুষের অনুমোদন ছাড়া AI-এর পেমেন্ট, রিফান্ড বা আইনি মতো গুরুত্বপূর্ণ সিদ্ধান্ত নেওয়া উচিত নয়। সার্ভিসে হিউম্যান এস্কেলেশন পাথ আছে, এবং উত্তরের মান আপনার দেওয়া নলেজ বেসের ওপর নির্ভর করে।
- Missing data: Delivery/setup turnaround time; What the 6990 BDT 'from' price depends on (what raises the price); Estimated AI/API usage cost and who the provider is; Supported platforms/website types and languages (e.g. Bangla support); Payment methods and refund policy for the setup; Whether post-handover support or maintenance is offered; Information the customer must provide for the knowledge base; Whether Facebook/WhatsApp channels are supported; Data privacy and handling of customer chat/lead data

## /services/lead-automation-setup

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Lead Automation Setup from BDT 7990: connect website inquiries to notifications, lead tracking and follow-up workflows, with testing and documentation.
- Draft (BN): Lead Automation Setup BDT 7990 থেকে: ওয়েবসাইটের ইনকোয়ারি নোটিফিকেশন, লিড ট্র্যাকিং ও ফলো-আপ ওয়ার্কফ্লোতে যুক্ত করুন, টেস্টিং ও ডকুমেন্টেশনসহ।
- FAQ 1
  - Q (EN): What does Lead Automation Setup include?
  - A (EN): It connects website inquiries to notifications, structured lead tracking and follow-up workflows. The features listed are: lead form workflow, email/notification routing, Google Sheet or supported CRM logging, lead status structure, follow-up workflow design, and testing and documentation.
  - Q (BN): Lead Automation Setup-এ কী কী অন্তর্ভুক্ত?
  - A (BN): এটি ওয়েবসাইটের ইনকোয়ারিকে নোটিফিকেশন, স্ট্রাকচার্ড লিড ট্র্যাকিং ও ফলো-আপ ওয়ার্কফ্লোর সাথে যুক্ত করে। তালিকাভুক্ত ফিচার: লিড ফর্ম ওয়ার্কফ্লো, ইমেইল/নোটিফিকেশন রাউটিং, Google Sheet বা সমর্থিত CRM-এ লগিং, লিড স্ট্যাটাস স্ট্রাকচার, ফলো-আপ ওয়ার্কফ্লো ডিজাইন এবং টেস্টিং ও ডকুমেন্টেশন।
- FAQ 2
  - Q (EN): How much does Lead Automation Setup cost, and is it a subscription?
  - A (EN): The price starts from BDT 7990. It is a project-based setup. Third-party CRM, email, WhatsApp or automation fees are separate.
  - Q (BN): Lead Automation Setup-এর খরচ কত, এবং এটি কি সাবস্ক্রিপশন?
  - A (BN): মূল্য শুরু BDT 7990 থেকে। এটি প্রজেক্টভিত্তিক সেটআপ। থার্ড-পার্টি CRM, ইমেইল, WhatsApp বা অটোমেশন ফি আলাদা।
- FAQ 3
  - Q (EN): Does this cover advanced enterprise lead routing?
  - A (EN): No. Advanced enterprise routing requires a separate scope.
  - Q (BN): এটি কি অ্যাডভান্সড এন্টারপ্রাইজ লিড রাউটিং কভার করে?
  - A (BN): না। অ্যাডভান্সড এন্টারপ্রাইজ রাউটিংয়ের জন্য আলাদা স্কোপ প্রয়োজন।
- Missing data: Delivery/turnaround time for the project; Which CRMs, email and WhatsApp tools are supported; What the buyer must provide to start (e.g. website access, form details); Payment terms and refund policy for project work; Whether post-setup support or revisions are included; What the 'from' price depends on (scope factors)

## /services/google-business-local-seo

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Google Business + Local SEO for BDT 4990 one-time: profile optimization guidance, info consistency check and local keyword/page recommendations.
- Draft (BN): Google Business + Local SEO সার্ভিস ৪৯৯০ BDT (একবার): প্রোফাইল অপটিমাইজেশন গাইডেন্স, তথ্যের সামঞ্জস্য যাচাই ও লোকাল কিওয়ার্ড সুপারিশ।
- FAQ 1
  - Q (EN): What does the Google Business + Local SEO service include?
  - A (EN): It is an initial optimization project that includes Google Business Profile optimization guidance, a business information consistency check, local keyword/page recommendations, a local SEO website foundation, Search Console connection where applicable, and review/local trust recommendations.
  - Q (BN): Google Business + Local SEO সার্ভিসে কী কী থাকে?
  - A (BN): এটি একটি প্রাথমিক অপটিমাইজেশন প্রজেক্ট। এতে আছে Google Business Profile অপটিমাইজেশন গাইডেন্স, ব্যবসার তথ্যের সামঞ্জস্য যাচাই, লোকাল কিওয়ার্ড/পেজ সুপারিশ, লোকাল SEO ওয়েবসাইট ফাউন্ডেশন, প্রযোজ্য ক্ষেত্রে Search Console সংযোগ এবং রিভিউ/লোকাল ট্রাস্ট সুপারিশ।
- FAQ 2
  - Q (EN): How much does it cost, and is it a monthly fee?
  - A (EN): The price is BDT 4990, one-time. It covers the initial optimization project; ongoing citation/content campaigns are separate.
  - Q (BN): এর খরচ কত, এটা কি মাসিক ফি?
  - A (BN): মূল্য ৪৯৯০ BDT, একবারের (one-time) ফি। এটি প্রাথমিক অপটিমাইজেশন প্রজেক্টের জন্য; চলমান সাইটেশন/কনটেন্ট ক্যাম্পেইন আলাদা।
- FAQ 3
  - Q (EN): Will this guarantee a top map ranking, calls or leads?
  - A (EN): No. Google controls profile verification and ranking, and no map-pack position, ranking, calls or leads are guaranteed. The service focuses on improving local search readiness.
  - Q (BN): এতে কি ম্যাপে শীর্ষ র‍্যাঙ্ক, কল বা লিড নিশ্চিত হয়?
  - A (BN): না। প্রোফাইল ভেরিফিকেশন ও র‍্যাঙ্কিং Google নিয়ন্ত্রণ করে, এবং map-pack অবস্থান, র‍্যাঙ্কিং, কল বা লিডের নিশ্চয়তা দেওয়া হয় না। সার্ভিসটি লোকাল সার্চ রেডিনেস উন্নত করার ওপর কাজ করে।
- Missing data: Delivery/turnaround time for the initial project; What the buyer must provide to start (business details, access, etc.); Whether a refund or revision policy applies; Exact scope of the 'local SEO website foundation' (new site vs existing site, number of pages); Whether the service suits businesses without a website or physical location; Payment methods accepted; Whether reports or deliverable formats are provided

## /services/seo-launch-pack

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): SEO Launch Pack: one-time technical SEO setup for your website, including Search Console, analytics, sitemap and metadata. BDT 5990. No ranking promises.
- Draft (BN): SEO Launch Pack: ওয়েবসাইটের জন্য এককালীন টেকনিক্যাল SEO সেটআপ, Search Console, analytics, sitemap ও metadata সহ। মূল্য BDT 5990।
- FAQ 1
  - Q (EN): What is included in the SEO Launch Pack?
  - A (EN): It includes a technical SEO review, metadata foundation, sitemap and robots review/setup, Google Search Console setup, analytics setup, indexing/crawl checks and on-page structure recommendations.
  - Q (BN): SEO Launch Pack-এ কী কী অন্তর্ভুক্ত?
  - A (BN): এতে আছে টেকনিক্যাল SEO রিভিউ, metadata ফাউন্ডেশন, sitemap ও robots রিভিউ/সেটআপ, Google Search Console সেটআপ, analytics সেটআপ, indexing/crawl চেক এবং on-page structure সুপারিশ।
- FAQ 2
  - Q (EN): How much does the SEO Launch Pack cost, and is it monthly?
  - A (EN): The price is BDT 5990, one-time. It is an initial technical SEO project, not a monthly plan.
  - Q (BN): SEO Launch Pack-এর দাম কত, এটা কি মাসিক?
  - A (BN): দাম BDT 5990, এককালীন। এটি একটি প্রাথমিক টেকনিক্যাল SEO প্রজেক্ট, মাসিক প্ল্যান নয়।
- FAQ 3
  - Q (EN): Will this guarantee rankings or traffic, and does it include content or backlinks?
  - A (EN): No. Rankings, traffic, customers and revenue are not guaranteed. This is a launch/foundation package, not an ongoing SEO campaign, and content production and backlink campaigns are separate.
  - Q (BN): এটি কি র‍্যাঙ্কিং বা ট্রাফিকের নিশ্চয়তা দেয়, আর কনটেন্ট বা backlink কি অন্তর্ভুক্ত?
  - A (BN): না। র‍্যাঙ্কিং, ট্রাফিক, কাস্টমার ও রেভিনিউর নিশ্চয়তা নেই। এটি লঞ্চ/ফাউন্ডেশন প্যাকেজ, চলমান SEO ক্যাম্পেইন নয়; কনটেন্ট প্রোডাকশন ও backlink ক্যাম্পেইন আলাদা।
- Missing data: Delivery/turnaround time for the project; Refund or revision policy; What the buyer must provide to start (e.g., site platform, access requirements); Supported website platforms; Payment methods accepted; Format of the deliverables/report

## /services/website-speed-security-fix

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Website speed and security fix from BDT 3990: performance audit, HTTPS review, CDN/cache check and basic remediation with before/after notes.
- Draft (BN): ওয়েবসাইটের স্পিড ও সিকিউরিটি ফিক্স BDT 3990 থেকে: পারফরম্যান্স অডিট, HTTPS রিভিউ, CDN/ক্যাশ রিভিউ ও বেসিক রিমেডিয়েশন।
- FAQ 1
  - Q (EN): What does the Website Speed + Security Fix include?
  - A (EN): It is an audit and remediation project that covers a performance audit, asset/loading optimization, CDN/cache review, SSL/HTTPS review, security configuration review, basic technical remediation and before/after notes.
  - Q (BN): Website Speed + Security Fix সার্ভিসে কী কী থাকে?
  - A (BN): এটি একটি অডিট ও রিমেডিয়েশন প্রজেক্ট। এতে আছে পারফরম্যান্স অডিট, অ্যাসেট/লোডিং অপ্টিমাইজেশন, CDN/ক্যাশ রিভিউ, SSL/HTTPS রিভিউ, সিকিউরিটি কনফিগারেশন রিভিউ, বেসিক টেকনিক্যাল রিমেডিয়েশন এবং before/after নোট।
- FAQ 2
  - Q (EN): How much does it cost?
  - A (EN): Pricing starts from BDT 3990. The final price depends on your stack and the severity of the issues found.
  - Q (BN): এর খরচ কত?
  - A (BN): মূল্য BDT 3990 থেকে শুরু। চূড়ান্ত মূল্য নির্ভর করে আপনার স্ট্যাক এবং সমস্যাগুলোর গুরুত্বের ওপর।
- FAQ 3
  - Q (EN): Does this cover malware cleanup or a hacked server?
  - A (EN): No. Malware cleanup, compromised servers and complex backend incidents require separate scoping.
  - Q (BN): ম্যালওয়্যার ক্লিনআপ বা হ্যাক হওয়া সার্ভার কি এতে অন্তর্ভুক্ত?
  - A (BN): না। ম্যালওয়্যার ক্লিনআপ, কমপ্রোমাইজড সার্ভার এবং জটিল ব্যাকএন্ড ইনসিডেন্টের জন্য আলাদা স্কোপিং প্রয়োজন।
- Missing data: Turnaround/delivery time for the project; Refund or revision policy; Which platforms/stacks are supported (e.g. WordPress, custom code); What access or information the customer must provide to start; Payment methods and how the final quote is confirmed; Whether hosting or CDN provider fees are separate; Whether any speed or score improvement is measured in the before/after notes

## /services/wordpress-rescue-modern-migration

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Fix a troubled WordPress site or migrate to a modern coded setup. Audit, migration plan, DNS/SSL support and SEO checklist. From 7990 BDT, project-based.
- Draft (BN): সমস্যাযুক্ত WordPress সাইট ঠিক করুন বা আধুনিক কোডেড সেটআপে মাইগ্রেট করুন। অডিট, প্ল্যান, DNS/SSL সাপোর্ট ও SEO চেকলিস্ট। ৭৯৯০ টাকা থেকে।
- FAQ 1
  - Q (EN): What is included in the WordPress Rescue / Modern Migration service?
  - A (EN): It includes a current-site audit, plugin/theme dependency review, performance/update-risk review, a rescue or migration plan, a modern deployment option, DNS/SSL migration support and an SEO-preserving checklist.
  - Q (BN): WordPress Rescue / Modern Migration সার্ভিসে কী কী থাকছে?
  - A (BN): এতে আছে বর্তমান সাইটের অডিট, প্লাগইন/থিম নির্ভরতা রিভিউ, পারফরম্যান্স/আপডেট-ঝুঁকি রিভিউ, রেসকিউ বা মাইগ্রেশন প্ল্যান, আধুনিক ডিপ্লয়মেন্ট অপশন, DNS/SSL মাইগ্রেশন সাপোর্ট এবং SEO-সংরক্ষণ চেকলিস্ট।
- FAQ 2
  - Q (EN): How much does it cost?
  - A (EN): The service starts from 7990 BDT and is delivered project-based. Premium licenses and paid services are separate, and complex stores or memberships need detailed scoping.
  - Q (BN): এর খরচ কত?
  - A (BN): সার্ভিসটি ৭৯৯০ BDT থেকে শুরু এবং প্রজেক্টভিত্তিক ডেলিভারি। প্রিমিয়াম লাইসেন্স ও পেইড সার্ভিস আলাদা, আর জটিল স্টোর বা মেম্বারশিপের জন্য বিস্তারিত স্কোপিং দরকার।
- FAQ 3
  - Q (EN): Is my WordPress site slow because it is WordPress?
  - A (EN): Not necessarily. WordPress is not inherently slow; performance depends on hosting, theme, plugins, media and configuration. The service includes a performance/update-risk review.
  - Q (BN): আমার সাইট কি WordPress হওয়ার কারণেই ধীর?
  - A (BN): জরুরি নয়। WordPress নিজে থেকে ধীর নয়; পারফরম্যান্স নির্ভর করে হোস্টিং, থিম, প্লাগইন, মিডিয়া ও কনফিগারেশনের ওপর। সার্ভিসে পারফরম্যান্স/আপডেট-ঝুঁকি রিভিউ আছে।
- Missing data: Delivery timeline or typical project duration; What the 7990 BDT starting price covers versus what raises the price; Refund or revision policy; Which sites count as 'appropriate' for migration and what the modern coded architecture/deployment stack is; Payment methods and ordering process; Whether hosting, domain or backups are included or separate; Access requirements and data safety/backup handling during migration; Support or maintenance after delivery

## /services/website-care-plan

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): Website Care Plan from BDT 1990 per month: routine checks, small content updates, minor bug fixes and monthly maintenance notes for your website.
- Draft (BN): Website Care Plan মাসিক BDT 1990 থেকে: নিয়মিত ওয়েবসাইট চেক, ছোট কনটেন্ট আপডেট, ছোট বাগ ফিক্স ও মাসিক মেইনটেন্যান্স নোট।
- FAQ 1
  - Q (EN): What does the Website Care Plan include?
  - A (EN): It includes routine website checks, small content updates within allowance, backup/deployment checks where applicable, a basic uptime/technical review, minor bug fixes and monthly maintenance notes.
  - Q (BN): Website Care Plan-এ কী কী থাকে?
  - A (BN): এতে আছে নিয়মিত ওয়েবসাইট চেক, অ্যালাউন্সের মধ্যে ছোট কনটেন্ট আপডেট, প্রযোজ্য ক্ষেত্রে ব্যাকআপ/ডিপ্লয়মেন্ট চেক, বেসিক আপটাইম/টেকনিক্যাল রিভিউ, ছোট বাগ ফিক্স এবং মাসিক মেইনটেন্যান্স নোট।
- FAQ 2
  - Q (EN): How much does the Website Care Plan cost and how is it billed?
  - A (EN): The price is from BDT 1990 per month. It is a monthly recurring service.
  - Q (BN): Website Care Plan-এর দাম কত এবং বিলিং কীভাবে হয়?
  - A (BN): দাম মাসিক BDT 1990 থেকে শুরু। এটি একটি মাসিক রিকারিং সার্ভিস।
- FAQ 3
  - Q (EN): What is not covered by the Website Care Plan?
  - A (EN): Major redesigns, new features, large content projects and incidents are quoted separately. Third-party subscriptions are also separate.
  - Q (BN): Website Care Plan-এ কী কী অন্তর্ভুক্ত নয়?
  - A (BN): বড় রিডিজাইন, নতুন ফিচার, বড় কনটেন্ট প্রজেক্ট এবং ইনসিডেন্ট আলাদা কোটে করা হয়। থার্ড-পার্টি সাবস্ক্রিপশনও আলাদা।
- Missing data: Size of the monthly content update allowance (number of changes or hours); Which website platforms or tech stacks are supported; Response or turnaround times for bug fixes; Payment methods and how recurring billing works; Cancellation or minimum commitment terms; What the final price depends on, since the price is 'from'; How onboarding starts and what access is needed from the client; Whether backup/deployment checks apply to a given site

## /services/ai-content-starter

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): AI Content Starter from BDT 4990 per month: AI-assisted content planning, captions and a basic content calendar, with human review before delivery.
- Draft (BN): AI Content Starter মাসিক BDT 4990 থেকে। কনটেন্ট প্ল্যানিং, AI-সহায়তায় ক্যাপশন, বেসিক কনটেন্ট ক্যালেন্ডার এবং ডেলিভারির আগে মানব রিভিউ।
- FAQ 1
  - Q (EN): What is included in AI Content Starter?
  - A (EN): It is a monthly content service starting from BDT 4990 per month. It includes content planning, AI-assisted captions/copy, branded visual concepts, a basic content calendar, human review before delivery and a reusable content workflow.
  - Q (BN): AI Content Starter-এ কী কী পাওয়া যায়?
  - A (BN): এটি একটি মাসিক কনটেন্ট সার্ভিস, যার শুরু BDT 4990 per month থেকে। এতে আছে কনটেন্ট প্ল্যানিং, AI-সহায়তায় ক্যাপশন/কপি, ব্র্যান্ডেড ভিজ্যুয়াল কনসেপ্ট, বেসিক কনটেন্ট ক্যালেন্ডার, ডেলিভারির আগে মানব রিভিউ এবং পুনঃব্যবহারযোগ্য কনটেন্ট ওয়ার্কফ্লো।
- FAQ 2
  - Q (EN): How many posts do I get each month?
  - A (EN): The exact post count and media type are defined in the quotation, so they are not fixed on this page.
  - Q (BN): প্রতি মাসে কতগুলো পোস্ট পাব?
  - A (BN): সঠিক পোস্টের সংখ্যা ও মিডিয়ার ধরন কোটেশনে নির্ধারিত হয়, তাই এই পেজে নির্দিষ্ট করা নেই।
- FAQ 3
  - Q (EN): Does the price cover ad spend or photography, and are results guaranteed?
  - A (EN): No. Ad spend, influencer work, photography and media licenses are separate. Virality, reach and sales are not guaranteed.
  - Q (BN): দামের মধ্যে কি বিজ্ঞাপনের খরচ বা ফটোগ্রাফি ধরা আছে, আর ফলাফলের নিশ্চয়তা আছে কি?
  - A (BN): না। বিজ্ঞাপনের খরচ, ইনফ্লুয়েন্সার কাজ, ফটোগ্রাফি ও মিডিয়া লাইসেন্স আলাদা। ভাইরালিটি, রিচ ও বিক্রির কোনো নিশ্চয়তা দেওয়া হয় না।
- Missing data: Delivery/turnaround time for monthly content; How to request a quotation and what the quotation process involves; Accepted payment methods; Refund or cancellation policy and minimum commitment; Number of revision rounds; Supported platforms and content languages (e.g. Bangla/English); What the BDT 4990 starting price covers versus higher tiers

## /services/ai-video-content-pack

- English meta: **not applied** (not a product or brand route (service, category or other page); current description is specific, unique and within the limit)
  - Draft (EN): AI Video Content Pack: AI-assisted short-form videos with captions and platform-ready ratios, reviewed by a human. From 5990 BDT per month.
- Draft (BN): AI Video Content Pack: ক্যাপশনসহ AI-সহায়ক শর্ট-ফর্ম ভিডিও, প্ল্যাটফর্ম-উপযোগী রেশিও ও মানুষের রিভিউ। মাসিক ৫৯৯০ BDT থেকে শুরু।
- FAQ 1
  - Q (EN): What is included in the AI Video Content Pack?
  - A (EN): It is a monthly, AI-assisted short-form video service for social and promotional use. It includes short-form video concepts, AI-assisted production, captions/subtitles, platform-ready aspect ratios, basic brand consistency and human review before delivery.
  - Q (BN): AI Video Content Pack-এ কী কী পাওয়া যায়?
  - A (BN): এটি সোশ্যাল ও প্রমোশনাল ব্যবহারের জন্য মাসিক AI-সহায়ক শর্ট-ফর্ম ভিডিও সার্ভিস। এতে আছে শর্ট-ফর্ম ভিডিও কনসেপ্ট, AI-সহায়ক প্রোডাকশন, ক্যাপশন/সাবটাইটেল, প্ল্যাটফর্ম-উপযোগী অ্যাসপেক্ট রেশিও, বেসিক ব্র্যান্ড কনসিস্টেন্সি এবং ডেলিভারির আগে মানুষের রিভিউ।
- FAQ 2
  - Q (EN): How much does it cost, and how many videos do I get?
  - A (EN): The price starts from 5990 BDT per month. The exact video count, duration and production complexity are defined in the quotation.
  - Q (BN): এর দাম কত এবং কয়টি ভিডিও পাওয়া যাবে?
  - A (BN): দাম মাসিক ৫৯৯০ BDT থেকে শুরু। ভিডিওর সঠিক সংখ্যা, দৈর্ঘ্য এবং প্রোডাকশনের জটিলতা কোটেশনে নির্ধারিত হয়।
- FAQ 3
  - Q (EN): Are filming, licensed media, ad spend or results included?
  - A (EN): No. Custom filming, licensed media and ad spend are separate. Views, reach and sales are not guaranteed.
  - Q (BN): কাস্টম ফিল্মিং, লাইসেন্সড মিডিয়া, অ্যাড খরচ বা ফলাফল কি অন্তর্ভুক্ত?
  - A (BN): না। কাস্টম ফিল্মিং, লাইসেন্সড মিডিয়া ও অ্যাড খরচ আলাদা। ভিউ, রিচ বা বিক্রির কোনো নিশ্চয়তা নেই।
- Missing data: Delivery/turnaround time for videos; Number of revisions allowed; Refund or cancellation policy; Payment methods and how the quotation process works; Supported platforms and exact aspect ratios; Languages supported for captions (e.g. Bangla); What brand materials the customer must provide; Sample videos or portfolio

## /product/granola-bangladesh

- English meta: **not applied** (validator: "no international card" wording (banned site-wide))
  - Draft (EN): Granola Business for BDT 2590: an AI notepad that takes meeting notes without a bot. Pay by bKash, Nagad, Rocket or bank transfer, no intl card.
- Draft (BN): Granola Business ২৫৯০ BDT-তে: বট ছাড়াই মিটিং নোট গুছিয়ে দেয়। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 1
  - Q (EN): What does Granola Business do and what does it cost here?
  - A (EN): Granola Business is a notepad that listens to your meeting without a bot and tidies your notes. It can be used for meetings, notes and follow-up emails, for example cleaner client-call notes or asking questions across past meetings. The price here is BDT 2590. Features, limits and prices are set by Granola and can change.
  - Q (BN): Granola Business কী কাজ করে এবং এখানে এর দাম কত?
  - A (BN): Granola Business এমন একটি নোটপ্যাড যা কোনো বট না পাঠিয়েই মিটিং শুনে আপনার নোট গুছিয়ে দেয়। মিটিং, নোট ও ফলো-আপ ইমেইলের কাজে এটি ব্যবহার করা যায়, যেমন ক্লায়েন্ট-কলের পরিষ্কার নোট লেখা বা আগের মিটিং নিয়ে প্রশ্ন করা। এখানে দাম BDT 2590। ফিচার, লিমিট ও দাম Granola ঠিক করে এবং তা বদলাতে পারে।
- FAQ 2
  - Q (EN): What payment methods can I use for Granola Business?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Granola Business কেনার জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক কার্ড লাগবে না।
- FAQ 3
  - Q (EN): How long does delivery take for Granola Business?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Granola Business পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপ সময় আলাদা হয়।
- Missing data: Whether the subscription is monthly or yearly, and the billing period for BDT 2590; Refund or replacement policy; What 'personal' access means in practice and how the account is set up on the buyer's own account; Granola Business feature and usage limits (set by Granola, not in PAGE_DATA); Supported languages, platforms and devices; Meaning of officialUSD 14 (not stated as a price to show buyers, so not used); Other Granola tiers or variants

## /product/julius-ai-bangladesh

- English meta: **applied**
- Draft (BN): Julius AI Plus (৩৪৯০ BDT) ও Pro (৭৭৪০ BDT) আপনার নিজের অ্যাকাউন্টে। বিকাশ, নগদ, রকেট বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন, বিদেশি কার্ড লাগবে না।
- FAQ 1
  - Q (EN): What payment methods can I use for Julius AI in Bangladesh?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed. Julius AI Plus is 3490 BDT and Julius AI Pro is 7740 BDT.
  - Q (BN): বাংলাদেশে Julius AI কেনার জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক কার্ড লাগবে না। Julius AI Plus ৩৪৯০ BDT এবং Julius AI Pro ৭৭৪০ BDT।
- FAQ 2
  - Q (EN): How long does delivery take for Julius AI Plus or Pro?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Julius AI Plus বা Pro পেতে কতক্ষণ সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপের সময় আলাদা হতে পারে।
- FAQ 3
  - Q (EN): What can I do with Julius AI?
  - A (EN): [withheld: mentions shared plans]
  - Q (BN): Julius AI দিয়ে কী করা যায়?
  - A (BN): [withheld: mentions shared plans]
- Missing data: Differences between Plus and Pro (usage limits, features), so buyers can choose a tier; Subscription duration/billing period covered by the listed prices; Refund or cancellation policy; Renewal process and what happens when the period ends; Whether a free Julius plan exists and how it compares; Supported file types and size limits; Support/contact details beyond WhatsApp mention; How account setup works on the buyer's own account (details not given)

## /product/paperguide-bangladesh

- English meta: **applied**
- Draft (BN): Paperguide Plus (BDT 2890) বা Pro (BDT 6740) নিজের অ্যাকাউন্টে নিন। লিটারেচার রিভিউয়ের AI টুল। bKash, Nagad বা Rocket-এ পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What payment methods can I use for Paperguide?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Paperguide কেনার জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): How long does delivery take for Paperguide Plus or Pro?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Paperguide Plus বা Pro পেতে কত সময় লাগে?
  - A (BN): প্ল্যানভেদে প্রোভাইডারের সেটআপ সময় আলাদা হয়, তাই ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): What is Paperguide used for, and what do Plus and Pro cost?
  - A (EN): Paperguide is an AI research assistant for finding papers, managing references and drafting literature reviews. It runs on your own account. Paperguide Plus is BDT 2890 and Paperguide Pro is BDT 6740. Features, limits and prices are set by Paperguide and can change.
  - Q (BN): Paperguide কী কাজে লাগে এবং Plus ও Pro-এর দাম কত?
  - A (BN): Paperguide একটি AI গবেষণা সহকারী, যা পেপার খোঁজা, রেফারেন্স ম্যানেজ করা এবং লিটারেচার রিভিউ লেখায় কাজে লাগে। এটি আপনার নিজের অ্যাকাউন্টে চলে। Paperguide Plus BDT 2890 এবং Paperguide Pro BDT 6740। ফিচার, সীমা ও দাম Paperguide ঠিক করে এবং পরিবর্তন হতে পারে।
- Missing data: Feature and usage-limit differences between Plus and Pro (e.g. paper search or PDF chat limits); Refund or cancellation policy; Subscription duration (monthly/annual) covered by the listed BDT prices; Whether the price includes renewal and how renewal works; Exact delivery time (only stated as confirmed on WhatsApp); Whether an existing Paperguide account can be used or a new one is set up; Student or institutional discount availability

## /product/musicgpt-bangladesh

- English meta: **applied**
- Draft (BN): MusicGPT Plus BDT 2290, Pro BDT 3790 — আপনার নিজের অ্যাকাউন্টে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করুন।
- FAQ 1
  - Q (EN): What payment methods can I use for MusicGPT Plus or Pro?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): MusicGPT Plus বা Pro কেনার জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): How long does delivery take for MusicGPT?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): MusicGPT ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডার সেটআপের সময় আলাদা হতে পারে।
- FAQ 3
  - Q (EN): What can I make with MusicGPT, and does it run on my own account?
  - A (EN): MusicGPT is a prompt-based song and sound effect generator, used for things like a promo song, sound effects or social video music. It runs on your own account. Features, limits and prices are set by MusicGPT and can change. The listed prices are BDT 2290 for Plus and BDT 3790 for Pro.
  - Q (BN): MusicGPT দিয়ে কী তৈরি করা যায়, আর এটা কি আমার নিজের অ্যাকাউন্টে চলে?
  - A (BN): MusicGPT লিখিত নির্দেশ থেকে গান ও সাউন্ড ইফেক্ট তৈরির টুল, যেমন প্রোমো গান, সাউন্ড ইফেক্ট বা সোশ্যাল ভিডিওর মিউজিক। এটি আপনার নিজের অ্যাকাউন্টে চলে। ফিচার, লিমিট ও দাম MusicGPT নির্ধারণ করে এবং পরিবর্তন হতে পারে। তালিকাভুক্ত দাম: Plus BDT 2290, Pro BDT 3790।
- Missing data: Refund or cancellation policy; Concrete delivery time range (only 'confirmed on WhatsApp before payment' is given); Subscription duration and renewal terms for Plus and Pro; Specific differences in limits/credits between Plus and Pro; Commercial-use or licensing terms for generated music; How the personal-account setup works (e.g. new account or existing account); Support or after-sales contact details

## /product/timeless-bangladesh

- English meta: **applied**
- Draft (BN): Timeless (আগের timeOS) AI মিটিং নোটটেকার বাংলাদেশে। Pro ৳4990, Max ৳6740। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for Timeless Pro or Max?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Timeless Pro বা Max কিনতে কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): আপনি bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক কার্ডের দরকার নেই।
- FAQ 2
  - Q (EN): How long does delivery take for Timeless?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Timeless পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যানভেদে provider-এর সেটআপ সময় আলাদা হয়।
- FAQ 3
  - Q (EN): What does Timeless do and what does it cost here?
  - A (EN): Timeless (formerly timeOS) is an AI meeting notetaker that records meetings, writes notes in 60+ languages and drafts follow-ups. Timeless Pro is BDT 4990 and Timeless Max is BDT 6740, on your own account. Features, limits and prices are set by Timeless and can change.
  - Q (BN): Timeless কী কাজ করে এবং এখানে দাম কত?
  - A (BN): Timeless (আগের নাম timeOS) একটি AI মিটিং নোটটেকার, যা মিটিং রেকর্ড করে, ৬০+ ভাষায় নোট লেখে এবং ফলো-আপ খসড়া করে। Timeless Pro BDT 4990 এবং Timeless Max BDT 6740, আপনার নিজের অ্যাকাউন্টে। ফিচার, লিমিট ও দাম Timeless ঠিক করে এবং তা বদলাতে পারে।
- Missing data: Difference between Pro and Max (features, limits, meeting hours); Refund or replacement policy; Subscription duration (monthly/yearly) covered by the listed price; Whether renewal is handled by the shop and how; Whether the price covers a new account or an existing account; Supported meeting platforms (Zoom, Google Meet, etc.); Which 60+ languages are supported, including Bangla

## /product/invideo-ai-bangladesh

- English meta: **not applied** (validator: blocked phrase "no international card"; validator: "no international card" wording (banned site-wide); validator: blocked phrase "no international card" in: Buy InVideo AI in Bangladesh from BDT 1,890. Pay via bKash, Nagad, Rocket or ban)
  - Draft (EN): Buy InVideo AI in Bangladesh from BDT 1,890. Pay via bKash, Nagad, Rocket or bank transfer, no international card needed. Basic, Pro and Ultra.
- Draft (BN): InVideo AI বাংলাদেশে ১,৮৯০ টাকা থেকে। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট, আন্তর্জাতিক কার্ড লাগবে না। Basic, Pro, Ultra।
- FAQ 1
  - Q (EN): Which payment methods can I use for InVideo AI?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): InVideo AI কিনতে কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): How much do the InVideo AI plans cost and how many credits does each include?
  - A (EN): InVideo AI Basic is BDT 1,890 with 190 credits a month. Pro is BDT 5,190 with 1,000 credits a month. Ultra is BDT 13,790 with 3,000 credits a month. Credit use depends on the model, and top models use credits fast. Features, limits and prices are set by InVideo and can change.
  - Q (BN): InVideo AI প্ল্যানগুলোর দাম কত এবং প্রতিটিতে কত ক্রেডিট?
  - A (BN): InVideo AI Basic ১,৮৯০ টাকা (BDT 1,890), মাসে 190 ক্রেডিট। Pro ৫,১৯০ টাকা (BDT 5,190), মাসে 1,000 ক্রেডিট। Ultra ১৩,৭৯০ টাকা (BDT 13,790), মাসে 3,000 ক্রেডিট। টপ মডেলে ক্রেডিট দ্রুত খরচ হয়। ফিচার, লিমিট ও দাম InVideo ঠিক করে এবং পরিবর্তন হতে পারে।
- FAQ 3
  - Q (EN): How long does delivery take for InVideo AI?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): InVideo AI ডেলিভারি পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যানভেদে প্রোভাইডার সেটআপের সময় আলাদা হয়।
- Missing data: Refund or replacement policy; Whether credits roll over or when they reset; How the account is set up (new account vs. upgrade of the buyer's existing account) and what the buyer must provide; Subscription duration covered by the listed price (monthly or otherwise); Video length, resolution, export or watermark details per tier; Support channel details and hours beyond WhatsApp; Whether officialUSD values may be shown on the page

## /product/zoom-bangladesh

- English meta: **applied**
- Draft (BN): Zoom Pro (Workplace Pro) নিন ৩০৪০ BDT-তে। নিজের অ্যাকাউন্টে ভিডিও মিটিং ও চ্যাট। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for Zoom Pro?
  - A (EN): You can pay by bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Zoom Pro কিনতে কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যায়?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যায়। কোনো আন্তর্জাতিক কার্ড লাগে না।
- FAQ 2
  - Q (EN): How long does delivery take for Zoom Pro?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Zoom Pro পেতে কত সময় লাগে?
  - A (BN): ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডার সেটআপের সময় আলাদা হয়।
- FAQ 3
  - Q (EN): What is Zoom Pro used for, and does it run on my own account?
  - A (EN): Zoom Pro is Zoom Workplace Pro, for video meetings and chat, for personal use or small teams. It runs on your own account. Features depend on plan and add-ons, and features, limits and prices are set by Zoom and can change.
  - Q (BN): Zoom Pro কী কাজে লাগে, এটা কি আমার নিজের অ্যাকাউন্টে চলবে?
  - A (BN): Zoom Pro হলো Zoom Workplace Pro, ভিডিও মিটিং ও চ্যাটের জন্য, ব্যক্তিগত ব্যবহার বা ছোট টিমের জন্য। এটি আপনার নিজের অ্যাকাউন্টে চলে। ফিচার প্ল্যান ও অ্যাড-অনের ওপর নির্ভর করে, এবং ফিচার, লিমিট ও দাম Zoom ঠিক করে ও তা বদলাতে পারে।
- Missing data: Subscription duration (monthly/yearly) covered by the 3040 BDT price; Refund or replacement policy; Meeting participant limit, meeting time limit and which add-ons are included in this plan; Whether the Zoom AI features (e.g. meeting notes) are included and any usage limits; What the buyer receives after purchase and the activation steps; Support channel and hours beyond WhatsApp; Whether the price of 3040 BDT is current (lastVerifiedDate is 2026-12-04, a future date relative to typical review)

## /product/loom-bangladesh

- English meta: **not applied** (validator: unlimited in: Loom Business for BDT 3190: screen and camera recording with unlimited videos, o)
  - Draft (EN): Loom Business for BDT 3190: screen and camera recording with unlimited videos, on your own account. Pay by bKash, Nagad, Rocket or bank transfer.
- Draft (BN): Loom Business ৩১৯০ টাকায়: নিজের অ্যাকাউন্টে স্ক্রিন ও ক্যামেরা রেকর্ডিং, সীমাহীন ভিডিও। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for Loom Business?
  - A (EN): You can pay by bKash, Nagad, Rocket or bank transfer. No international card is needed.
  - Q (BN): Loom Business-এর জন্য কোন কোন পেমেন্ট পদ্ধতি ব্যবহার করা যাবে?
  - A (BN): bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): Does Loom Business include AI features?
  - A (EN): No. The Business plan has unlimited videos and recording time, but Loom's AI features are in the higher Business + AI plan, not this one. Features, limits and prices are set by Atlassian and can change.
  - Q (BN): Loom Business-এ কি AI ফিচার আছে?
  - A (BN): না। Business প্ল্যানে ভিডিও ও রেকর্ডিং সময় সীমাহীন, কিন্তু AI ফিচার উচ্চতর Business + AI প্ল্যানে, এতে নয়। ফিচার, সীমা ও দাম Atlassian নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- FAQ 3
  - Q (EN): How long does delivery take for Loom Business?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Loom Business পেতে কত সময় লাগে?
  - A (BN): পেমেন্টের আগে WhatsApp-এ ডেলিভারির সময় নিশ্চিত করা হয়, কারণ প্ল্যান অনুযায়ী প্রোভাইডারের সেটআপ সময় ভিন্ন হয়।
- Missing data: Subscription duration/billing period covered by the BDT 3190 price (monthly, annual?); Whether the BDT 3190 price is per user/seat or per account; Refund or cancellation policy; What the 'personal' access type means in practice for setup and which email/account is used; Renewal process and any price change handling when Atlassian changes prices; Number of seats or team members supported; Support availability after purchase

## /product/miro-bangladesh

- English meta: **not applied** (validator: unlimited in: Miro Starter for BDT 1990: online whiteboard with unlimited private boards, time)
  - Draft (EN): Miro Starter for BDT 1990: online whiteboard with unlimited private boards, timer, voting and 25 AI credits per member monthly. Pay via bKash or Nagad.
- Draft (BN): Miro Starter মাত্র ১৯৯০ BDT: সীমাহীন ব্যক্তিগত বোর্ড, টাইমার, ভোটিং ও মাসে ২৫ AI ক্রেডিট। bKash, Nagad বা ব্যাংক ট্রান্সফারে পেমেন্ট।
- FAQ 1
  - Q (EN): What payment methods can I use for Miro Starter?
  - A (EN): You can pay with bKash, Nagad, Rocket, or bank transfer. No international card is needed.
  - Q (BN): Miro Starter কেনার জন্য কোন কোন পেমেন্ট মাধ্যম ব্যবহার করা যাবে?
  - A (BN): bKash, Nagad, Rocket অথবা ব্যাংক ট্রান্সফারে পেমেন্ট করা যাবে। কোনো আন্তর্জাতিক কার্ডের প্রয়োজন নেই।
- FAQ 2
  - Q (EN): How long does delivery take for Miro Starter?
  - A (EN): Delivery timing is confirmed on WhatsApp before payment, because provider setup time varies by plan.
  - Q (BN): Miro Starter পেতে কত সময় লাগে?
  - A (BN): প্রোভাইডারের সেটআপ সময় প্ল্যানভেদে আলাদা হয়, তাই ডেলিভারির সময় পেমেন্টের আগে WhatsApp-এ নিশ্চিত করা হয়।
- FAQ 3
  - Q (EN): What does Miro Starter include?
  - A (EN): Miro Starter is an online whiteboard for teams with unlimited private boards, timer and voting, and 25 AI credits per member per month. It runs on your own account, and features, limits and prices are set by Miro and can change.
  - Q (BN): Miro Starter প্ল্যানে কী কী পাওয়া যায়?
  - A (BN): Miro Starter টিমের জন্য অনলাইন হোয়াইটবোর্ড। এতে সীমাহীন ব্যক্তিগত বোর্ড, টাইমার ও ভোটিং এবং প্রতি সদস্যের জন্য মাসে ২৫ AI ক্রেডিট আছে। এটি আপনার নিজের অ্যাকাউন্টে চলে; ফিচার, সীমা ও দাম Miro নির্ধারণ করে এবং পরিবর্তন হতে পারে।
- Missing data: Refund policy or conditions; Subscription duration/billing period for the BDT 1990 price (e.g. monthly or yearly); Number of members/seats included in the price; Whether renewal is included and how renewal works; What the officialUSD 10 figure refers to and how it relates to the BDT price; Support/after-sales details; Exact delivery time (only stated as confirmed on WhatsApp before payment)
