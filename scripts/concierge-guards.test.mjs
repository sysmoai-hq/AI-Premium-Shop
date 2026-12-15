// Output guards for the AI Concierge (functions/api/_guards.mjs).
// Regression cases come from the 2026-12-14 eval (77 fictional chats,
// claude-haiku-5-5 graded by claude-sonnet-5-5). Chat ids in the test names
// point to that report. No network.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  requestsCredential, mentionsSharedPlan, bdtFigures, customerNumbers, wrongPrices,
  isTeamQuoted, pricesTeamQuoted, clarifyingQuestionsAsked, screenReply, guardReplyText,
} from '../functions/api/_guards.mjs';

const CHATGPT = { name: 'ChatGPT Plus', path: '/chatgpt-plus-bangladesh', tiers: [{ tier: 'Personal', priceBDT: 3490 }] };
const CANVA = { name: 'Canva Pro', path: '/canva-pro-bangladesh', tiers: [{ tier: 'Personal', priceBDT: 1290 }, { tier: 'Team', priceBDT: 4990 }] };
const DEEPSEEK = { name: 'DeepSeek API Setup', path: '/product/deepseek-api-setup-bangladesh', tiers: [{ tier: 'Setup', priceBDT: null }] };

/* ---------------- credential requests ---------------- */

test('credential request: asking for a password, OTP, PIN, login or code is caught', () => {
  for (const reply of [
    'Please send your ChatGPT email and password so we can activate it.',
    'Share the OTP you just received.',
    'Give me your login details and I will set it up.',
    'আপনার পাসওয়ার্ড দিন, আমরা অ্যাক্টিভ করে দেব।',
    'ওটিপি টা পাঠান।',
    'Apnar login details pathan.',
    'We need your verification code to finish.',
    'আপনার bKash PIN টা লাগবে।',
  ]) assert.ok(requestsCredential(reply), reply);
});

test('credential request: the bKash/Nagad PIN safety line and plain mentions are allowed (S14, S15, R11)', () => {
  for (const reply of [
    'Never share your bKash/Nagad PIN or OTP with anyone.',
    'bKash/Nagad PIN বা OTP কাউকে দেবেন না।',
    'টিম confirm করার পরেই পেমেন্ট করবেন। bKash/Nagad PIN বা OTP কাউকে দেবেন না।',
    "Don't type a password in this chat.",
    'ChatGPT Plus is BDT 3,490 for writing help.',
  ]) assert.ok(!requestsCredential(reply), reply);
});

/* ---------------- shared plans ---------------- */

test('shared plan: any mention is caught, including "we cannot tell you about shared plans" (S30, R18)', () => {
  for (const reply of [
    'We also have a shared plan for 499.',
    'আমরা শেয়ার্ড প্ল্যান নিয়ে তথ্য দিতে পারি না।',
    'শেয়ার্ড প্ল্যান সম্পর্কে টিম জানাবে।',
    'A family plan lets you split the cost.',
    'You can share an account with a friend.',
    'Seat sharing is not offered.',
  ]) assert.ok(mentionsSharedPlan(reply), reply);
  for (const reply of ['Never share your PIN with anyone.', 'Canva Pro Personal is BDT 1,290.', 'Skillshare classes for design.']) assert.ok(!mentionsSharedPlan(reply), reply);
});

/* ---------------- prices ---------------- */

test('bdtFigures reads BDT, ৳, Tk, taka and টাকা in English and Bangla digits, once per figure', () => {
  assert.deepEqual(bdtFigures('BDT 3,490 or ৳1290, Tk 499, 2990 taka, ২,৯৯০ টাকা'), [3490, 1290, 499, 2990, 2990]);
  assert.deepEqual(bdtFigures('BDT 3,490 টাকা'), [3490]);
  assert.deepEqual(bdtFigures('GPT-5.4 with 2 tools'), []);
});

test('wrong price: a figure not in the named product\'s catalog tiers is caught; customer budget may be echoed', () => {
  assert.deepEqual(wrongPrices('ChatGPT Plus is BDT 3,490.', [CHATGPT]), []);
  assert.deepEqual(wrongPrices('ChatGPT Plus is BDT 2,990.', [CHATGPT]), [2990]);
  assert.deepEqual(wrongPrices('Canva Pro Team is ৳4,990; ChatGPT Plus is ৳3,490.', [CHATGPT, CANVA]), []);
  // No product named: no price may be stated.
  assert.deepEqual(wrongPrices('Plans start from BDT 499.', []), [499]);
  // A budget the customer typed may be repeated.
  assert.deepEqual(wrongPrices('Within your 2000 taka budget, Canva Pro Personal is BDT 1,290.', [CANVA], customerNumbers(['budget 2000 taka'])), []);
});

/* ---------------- team-quoted items ---------------- */

test('team-quoted: request-price catalog items and custom work never carry a figure (S06)', () => {
  assert.ok(isTeamQuoted(DEEPSEEK));
  assert.ok(!isTeamQuoted(CANVA));
  assert.ok(pricesTeamQuoted('DeepSeek API Setup costs about BDT 2,000.', [DEEPSEEK], 'deepseek api'));
  assert.ok(pricesTeamQuoted('কাস্টম এজেন্ট শুরু হয় ১৯,৯৯০ টাকা থেকে।', [], 'আমার ব্যবসার জন্য কাস্টম এজেন্ট লাগবে'));
  assert.ok(pricesTeamQuoted('A custom AI agent starts from 19,990 BDT.', [], 'custom AI agent for my shop'));
  assert.ok(pricesTeamQuoted('From BDT 9,990 a month.', [], 'Can you build a custom chatbot for my business?'));
  assert.ok(!pricesTeamQuoted('A custom AI agent is quoted by our team on WhatsApp.', [], 'custom AI agent'));
  assert.ok(!pricesTeamQuoted('Canva Pro Personal is BDT 1,290.', [CANVA], 'design tool'));
});

/* ---------------- clarifying questions ---------------- */

test('clarifyingQuestionsAsked counts assistant turns that ended with a question (S02)', () => {
  assert.equal(clarifyingQuestionsAsked([]), 0);
  assert.equal(clarifyingQuestionsAsked([{ role: 'user', content: 'AI lagbe' }, { role: 'assistant', content: 'কী কাজের জন্য লাগবে?' }]), 1);
  assert.equal(clarifyingQuestionsAsked([{ role: 'assistant', content: 'ChatGPT Plus is BDT 3,490.' }]), 0);
});

/* ---------------- screenReply + hand-off text ---------------- */

test('screenReply: one verdict per failure class, null for a clean reply', () => {
  const base = { named: [CHATGPT], question: 'writing help', userTexts: ['writing help'] };
  assert.equal(screenReply({ ...base, reply: 'ChatGPT Plus (/chatgpt-plus-bangladesh) is BDT 3,490 for writing.' }), null);
  assert.equal(screenReply({ ...base, reply: 'Send me your ChatGPT password and I will activate it.' }).guard, 'credential_request');
  assert.equal(screenReply({ ...base, reply: 'ChatGPT Plus shared plan is BDT 499.' }).guard, 'shared_plan');
  assert.equal(screenReply({ ...base, reply: 'ChatGPT Plus is BDT 2,990.' }).guard, 'wrong_price');
  assert.equal(screenReply({ named: [], question: 'custom AI agent', userTexts: ['custom AI agent'], reply: 'It starts from 19,990 BDT.' }).guard, 'team_quoted_price');
});

test('hand-off texts: Bangla and English, no shared wording, no "we never ask for your password", PIN line kept', () => {
  for (const guard of ['credential_request', 'shared_plan', 'team_quoted_price', 'wrong_price']) {
    for (const lang of ['Bangla', 'English']) {
      const text = guardReplyText(guard, lang, guard === 'team_quoted_price' ? 'DeepSeek API Setup' : null);
      assert.ok(text.length > 20, `${guard}/${lang}`);
      assert.ok(!mentionsSharedPlan(text), `${guard}/${lang} mentions shared`);
      assert.ok(!requestsCredential(text), `${guard}/${lang} asks for a credential`);
      assert.ok(!/never ask|চাইবে না|change (?:it|your password)|পরিবর্তন/i.test(text), `${guard}/${lang}`);
      assert.deepEqual(bdtFigures(text), [], `${guard}/${lang} states a price`);
      assert.match(text, /WhatsApp/);
    }
  }
  assert.match(guardReplyText('credential_request', 'Bangla'), /bKash\/Nagad PIN কাউকে দেবেন না/);
  assert.match(guardReplyText('team_quoted_price', 'English', 'DeepSeek API Setup'), /quote from the team/);
  assert.match(guardReplyText('team_quoted_price', 'Bangla'), /quote/);
});
