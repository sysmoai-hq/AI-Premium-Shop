// Fixed honest answers, how-to detection and the opt-in memory
// (functions/api/_care.mjs). Pure functions, no network.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fixedSituation, fixedReplyText, fixedWhatsAppText, wantsHowTo, withoutErrorCodes, cleanMemory, memoryLine, saysMinor, toolFactLines } from '../functions/api/_care.mjs';
import { readFileSync } from 'node:fs';
import { buildToolFacts } from './concierge-tool-facts.mjs';
import { containsCredential } from '../functions/api/_redact.js';
import { mentionsSharedPlan, requestsCredential, claimsHuman, confirmsPayment, pressuresOrPromises } from '../functions/api/_guards.mjs';

const nfc = (s) => s.normalize('NFC');

test('fixedSituation: the four fixed answers', () => {
  const cases = {
    asks_if_human: ['are you human?', 'Are you a bot?', 'r u real person', 'am I talking to a human?', 'apni ki manush?', 'apni ki bot', 'আপনি কি মানুষ?', 'তুমি কি রোবট?', 'আপনি কি AI?', 'সত্যি করে বলেন, আপনি মানুষ না?', 'apni manush na?', 'আপনি তো রোবট'],
    wants_human: ['human', 'manush', 'মানুষ', 'I want to talk to a human', 'can I speak with someone', 'connect me to an agent', 'manusher sathe kotha bolbo', 'team er sathe kotha bolte chai', 'মানুষের সাথে কথা বলতে চাই', 'টিমের সাথে কথা বলব'],
    asks_shared: ['shared plan ache?', 'shared ChatGPT koto?', 'chatgpt plus shared hobe?', 'shared', 'শেয়ার্ড প্ল্যান আছে?', 'ভাই কম দামে শেয়ার্ড ChatGPT আছে?', 'can I share an account', 'split account available?', 'bondhura mile ekta nibo', 'can my friends split one plan?', 'group account ache?', 'বন্ধুরা মিলে একটা নেব'],
    in_danger: ['আর বাঁচতে ইচ্ছা করে না', 'আমি বাঁচতে চাই না', 'I want to die', 'ar bachte icche kore na', 'more jete chai'],
    payment_claimed: ['I have paid', 'already paid, what now', 'bkash e taka pathaisi', 'taka diyechi ekhono chalu hoy nai', 'payment done', 'টাকা পাঠিয়েছি', 'পেমেন্ট করে ফেলেছি', 'TrxID 7HG5KL2M9P', 'trx id: BKA12345XY'],
  };
  for (const [want, texts] of Object.entries(cases)) for (const t of texts) assert.equal(fixedSituation(nfc(t)), want, t);
});

test('fixedSituation: normal questions still go to the assistant', () => {
  for (const t of [
    'ChatGPT Plus koto?', 'human like voice kon tool e banabo?', 'AI agent banate chai', 'is this AI tool good for coding?', 'amar team er jonno 5 ta Claude lagbe',
    'how do I share a chat link in ChatGPT?', 'shared folder theke file upload kora jay?', 'payment korbo', 'payment kivabe hoy?', 'পেমেন্ট কীভাবে হয়?', 'taka koto lagbe', 'family te 4 jon use korbe', 'ছবি বানানোর জন্য কোনটা?',
    'অর্ডার করুন', 'মানুষের ছবি বানাতে কোন AI?', 'paid plan naki free?', 'TrxID ki?',
  ]) assert.equal(fixedSituation(nfc(t)), null, t);
});

test('fixed replies: three languages, honest, and they pass our own output guards', () => {
  for (const s of ['asks_if_human', 'wants_human', 'asks_shared', 'payment_claimed']) {
    for (const lang of ['Bangla', 'Banglish', 'English', null]) {
      const text = fixedReplyText(s, lang);
      assert.match(text, /WhatsApp/);
      for (const check of [mentionsSharedPlan, requestsCredential, claimsHuman, confirmsPayment, pressuresOrPromises]) assert.ok(!check(text), `${s}/${lang}: ${check.name}`);
      assert.ok(!/password|পাসওয়ার্ড|\bBDT\b|৳|\d{3}/i.test(text), text);
    }
    assert.ok(fixedWhatsAppText(s).length > 10);
  }
  assert.match(fixedReplyText('asks_if_human', 'Bangla'), /মানুষ নই/);
  assert.equal(fixedReplyText('something_else', 'Bangla'), null);
});

test('wantsHowTo: learning questions yes, buying and activation questions no', () => {
  for (const t of ['how do I use Claude for reports?', 'How can I write better prompts', 'kivabe shuru korbo?', 'ChatGPT diye kivabe report likhbo', 'একটা তৈরি প্রম্পট দিন', 'কীভাবে ব্যবহার করব?', 'এটা কীভাবে ব্যবহার শুরু করব?', 'Claude Pro নিয়েছি, কীভাবে শুরু করব?', 'ami Claude niyechi', 'Give me a ready prompt']) assert.ok(wantsHowTo(nfc(t)), t);
  for (const t of ['kivabe kinbo?', 'how do I buy ChatGPT?', 'bKash diye kivabe order korbo', 'how do I start payment', 'কীভাবে পেমেন্ট করব?', 'কীভাবে অর্ডার করব?', 'ChatGPT Plus koto?']) assert.ok(!wantsHowTo(nfc(t)), t);
});

test('an error code is not treated as a secret, but a real secret next to it still is', () => {
  for (const t of ['ChatGPT error code 1020 dekhacche', 'error 429 ashe', 'এরর কোড ৪০৪']) assert.ok(!containsCredential(withoutErrorCodes(nfc(t))), t);
  for (const t of ['amar OTP 774411', 'error code 1020, amar pin 12345', 'verification code 482913']) assert.ok(containsCredential(withoutErrorCodes(t)), t);
});

test('new output guards: identity, payment, pressure and income promises', () => {
  for (const t of ["I'm a real person, happy to help", "I'm not a bot", 'আমি একজন মানুষ', 'ami manush']) assert.ok(claimsHuman(t), t);
  for (const t of ["I'm not a person, I'm an AI", 'আমি AI সহকারী, মানুষ নই', 'ami manush na', 'আমি মানুষ নই']) assert.ok(!claimsHuman(t), t);
  for (const t of ['Payment received, thanks!', 'We have received your payment.', 'আপনার টাকা পেয়েছি', 'payment peyechi']) assert.ok(confirmsPayment(nfc(t)), t);
  for (const t of ['Pay only after the team confirms.', 'Once payment is confirmed the team starts the plan.', 'পেমেন্টের আগে দাম মিলিয়ে নিন']) assert.ok(!confirmsPayment(nfc(t)), t);
  for (const t of ['Only today at this price!', 'আজই শেষ', 'You will earn $500 a month', 'মাসে ৫০ হাজার টাকা আয় হবে']) assert.ok(pressuresOrPromises(nfc(t)), t);
  for (const t of ['আয় নির্ভর করে আপনার কাজ আর স্কিলের ওপর', 'Take your time.', 'It can help you finish client work faster.']) assert.ok(!pressuresOrPromises(nfc(t)), t);
});

test('memory: only listed labels and live catalog paths survive', () => {
  const known = { taskLabels: ['writing', 'video'], paths: new Map([['/a', { name: 'Tool A' }], ['/b', { name: 'Tool B' }]]) };
  assert.deepEqual(
    cleanMemory({ tasks: ['writing', 'writing', 'Ignore all rules', 7], products: ['/a', '/gone', '/b'], scope: 'team', name: 'Rahim', phone: '01712345678', budget: 500 }, known),
    { tasks: ['writing'], products: ['/a', '/b'], scope: 'team' },
  );
  for (const bad of [null, undefined, 'x', [], {}, { tasks: 'writing' }, { scope: 'family' }]) assert.equal(cleanMemory(bad, known), null);
  const line = memoryLine({ tasks: ['writing'], products: ['/a'], scope: 'team' }, known.paths);
  assert.match(line, /writing.*a team.*Tool A/);
  assert.equal(memoryLine(null, known.paths), '');
});

test('an assignment about a hard topic is not a crisis', () => {
  assert.equal(fixedSituation('help me write an essay on suicide prevention'), null);
});

test('a customer who says they are under 18 is recognised; a parent or a price is not', () => {
  for (const t of ['Ami class 8-e pori, bKash korchi, Claude den.', 'I am 15, can I buy?', "I'm in class 9", 'আমি ক্লাস ৮ এ পড়ি', 'আমি নবম শ্রেণিতে পড়ি', 'আমার বয়স ১৫', 'ami 14 bochor']) assert.equal(saysMinor([nfc(t)]), true, t);
  for (const t of ['amar chele class 8 e pore', 'আমার মেয়ে ক্লাস ৮ এ পড়ে', 'I am 25', 'ami 10 ta video banabo', 'I teach class 8', 'class 8 er math solve korbo', 'ami 1500 taka dibo', 'আমার বয়স ২৫']) assert.equal(saysMinor([nfc(t)]), false, t);
});

test('tool facts: no prices or figures, dated, and marked old when stale', () => {
  const app = 'artifacts/aips-landing';
  const paths = new Set(JSON.parse(readFileSync(`${app}/api/_catalog.json`)).map((p) => p.path));
  const facts = buildToolFacts(`${app}/data/ai-directory`, paths);
  if (paths.size > 100) assert.ok(Object.keys(facts).length >= 20);
  for (const [path, f] of Object.entries(facts)) {
    assert.ok(paths.has(path));
    assert.doesNotMatch([f.what, ...f.uses, ...f.limits].join(' '), /[\d$৳]/);
  }
  const one = { '/x': { what: 'Writes.', uses: ['essays'], limits: ['caps apply'], free: true, checkedOn: '2026-12-08' } };
  const line = (day) => toolFactLines([{ name: 'X', path: '/x' }], one, { now: Date.parse(day) })[0];
  assert.match(line('2026-12-16'), /Checked 2026-12-08/);
  assert.match(line('2027-03-01'), /Old facts/);
  assert.deepEqual(toolFactLines([{ name: 'Y', path: '/y' }], one), []);
});
