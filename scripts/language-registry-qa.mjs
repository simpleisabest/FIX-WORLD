import assert from 'node:assert/strict';
import { catalogue, locales as coreLocales, localeInfo } from './i18n-policy.mjs';
import { LOCALE_COUNT, LOCALES, RTL_LOCALES, normalizeLocale, htmlLang } from '../packages/global-i18n-70/src/locales.ts';

// FIX WORLD의 언어층은 공통 엔진(packages/global-i18n-70)의 레지스트리 하나에서 온다.
// 이 게이트는 ① 엔진 레지스트리 자체의 계약과 ② 사이트의 완전 번역 15개(core)가 그 안에서
// 이름·방향까지 일치하는지를 확인한다. 손으로 고친 목록이 배포되는 것을 막는다.
assert.equal(LOCALES.length, 70, 'engine registry size');
assert.equal(LOCALE_COUNT, 70, 'engine LOCALE_COUNT');
assert.equal(new Set(LOCALES.map((locale) => locale.code)).size, 70, 'unique codes');
assert.equal(new Set(LOCALES.map((locale) => locale.hreflang)).size, 70, 'unique hreflang');
assert.equal(new Set(LOCALES.map((locale) => locale.englishName)).size, 70, 'unique English names');
assert.deepEqual([...RTL_LOCALES], ['ar', 'fa', 'he', 'ur'], 'exactly 4 RTL languages');
for (const locale of LOCALES) assert.equal(locale.dir, RTL_LOCALES.includes(locale.code) ? 'rtl' : 'ltr', `${locale.code}: direction`);
for (const tier of [1, 2, 3]) assert.ok(LOCALES.some((locale) => locale.tier === tier), `tier ${tier} present`);

// The site's picker list (what leaks into the DOM) is the engine list, unchanged.
assert.equal(catalogue.length, 70, 'site catalogue size');
assert.deepEqual(catalogue.map((entry) => entry.code), LOCALES.map((locale) => locale.code), 'site catalogue order follows the engine');

// The 15 core locales keep their routes and their native names; those names must be the
// engine's values too, so the selector and the 70-language modal never disagree.
assert.equal(coreLocales.length, 15, 'core locale count');
for (const code of coreLocales) {
  const engine = LOCALES.find((locale) => locale.code === code);
  assert.ok(engine, `${code}: present in the 70-language registry`);
  assert.equal(engine.nativeName, localeInfo[code].name, `${code}: native name matches lib/i18n.ts`);
  assert.equal(engine.dir, localeInfo[code].direction, `${code}: direction matches lib/i18n.ts`);
  assert.equal(htmlLang(code).lang, code, `${code}: html lang`);
  assert.equal(htmlLang(code).dir, localeInfo[code].direction, `${code}: html dir`);
}

// Aliases that the site's routes depend on resolve through the engine.
for (const [input, expected] of [['en-US', 'en'], ['zh-Hans', 'zh-CN'], ['zh-Hant', 'zh-TW'], ['ko-KR', 'ko'], ['nb', 'no'], ['tl', 'fil'], ['iw', 'he']]) {
  assert.equal(normalizeLocale(input), expected, `${input} → ${expected}`);
  assert.ok(LOCALES.some((locale) => locale.code === expected), `${expected} exists`);
}
assert.equal(normalizeLocale('xx'), null, 'unsupported tag rejected');
assert.equal(catalogue.filter((entry) => entry.code === 'zh-CN').length, 1, 'Chinese simplified is one entry');

console.log(`Language registry PASS: 70 engine locales (4 RTL), 15 core routes with matching native names/directions, alias normalization, no hand-edited list.`);
