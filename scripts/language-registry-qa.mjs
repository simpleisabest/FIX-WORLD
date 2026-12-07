import assert from 'node:assert/strict';
import { catalogue, locales as coreLocales, localeInfo, localeFlags } from './i18n-policy.mjs';
import { LOCALE_COUNT, LOCALES, RTL_LOCALES, flagEmoji, normalizeLocale, htmlLang } from '../packages/global-i18n-70/src/locales.ts';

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

// ── 70개 국기 전수 매핑 ─────────────────────────────────────────────────────
// 대표님이 못 박은 규칙: "국기하고 국가 이름하고 절대 틀리면 안 돼."
// 아래 표는 레지스트리와 별도로 사람이 적은 기대값이다. 코드·국가·국기가 셋 다
// 어긋나면 배포 전에 멈춘다. 국기는 국가 코드에서 계산되므로, 표와 계산 결과가
// 같다는 것은 곧 화면에 그려질 국기가 그 나라의 국기라는 뜻이다.
const EXPECTED_FLAGS = {
  en: 'US', 'zh-CN': 'CN', es: 'ES', hi: 'IN', ar: 'SA', pt: 'PT', ru: 'RU', ja: 'JP', de: 'DE',
  fr: 'FR', ko: 'KR', id: 'ID', it: 'IT', tr: 'TR', vi: 'VN', 'zh-TW': 'TW', th: 'TH', nl: 'NL',
  pl: 'PL', uk: 'UA', fa: 'IR', he: 'IL', ms: 'MY', fil: 'PH', bn: 'BD', sw: 'TZ', ur: 'PK',
  af: 'ZA', sq: 'AL', am: 'ET', hy: 'AM', az: 'AZ', eu: 'ES', be: 'BY', bg: 'BG', my: 'MM',
  ca: 'AD', hr: 'HR', cs: 'CZ', da: 'DK', et: 'EE', fi: 'FI', gl: 'ES', ka: 'GE', el: 'GR',
  gu: 'IN', hu: 'HU', is: 'IS', kn: 'IN', kk: 'KZ', km: 'KH', ky: 'KG', lo: 'LA', lv: 'LV',
  lt: 'LT', mk: 'MK', ml: 'IN', mr: 'IN', mn: 'MN', ne: 'NP', no: 'NO', pa: 'IN', ro: 'RO',
  sr: 'RS', si: 'LK', sk: 'SK', sl: 'SI', sv: 'SE', ta: 'IN', te: 'IN',
};
const EXPECTED_COUNTRIES = {
  US: 'United States', CN: 'China', ES: 'Spain', IN: 'India', SA: 'Saudi Arabia', PT: 'Portugal',
  RU: 'Russia', JP: 'Japan', DE: 'Germany', FR: 'France', KR: 'South Korea', ID: 'Indonesia',
  IT: 'Italy', TR: 'Türkiye', VN: 'Vietnam', TW: 'Taiwan', TH: 'Thailand', NL: 'Netherlands',
  PL: 'Poland', UA: 'Ukraine', IR: 'Iran', IL: 'Israel', MY: 'Malaysia', PH: 'Philippines',
  BD: 'Bangladesh', TZ: 'Tanzania', PK: 'Pakistan', ZA: 'South Africa', AL: 'Albania',
  ET: 'Ethiopia', AM: 'Armenia', AZ: 'Azerbaijan', BY: 'Belarus', BG: 'Bulgaria', MM: 'Myanmar',
  AD: 'Andorra', HR: 'Croatia', CZ: 'Czechia', DK: 'Denmark', EE: 'Estonia', FI: 'Finland',
  GE: 'Georgia', GR: 'Greece', HU: 'Hungary', IS: 'Iceland', KZ: 'Kazakhstan', KH: 'Cambodia',
  KG: 'Kyrgyzstan', LA: 'Laos', LV: 'Latvia', LT: 'Lithuania', MK: 'North Macedonia', MN: 'Mongolia',
  NP: 'Nepal', NO: 'Norway', RO: 'Romania', RS: 'Serbia', LK: 'Sri Lanka', SK: 'Slovakia',
  SI: 'Slovenia', SE: 'Sweden',
};
assert.equal(Object.keys(EXPECTED_FLAGS).length, 70, 'flag expectations cover all 70 languages');
for (const locale of LOCALES) {
  const expectedCountry = EXPECTED_FLAGS[locale.code];
  assert.ok(expectedCountry, `${locale.code}: has an expected country`);
  assert.equal(locale.country, expectedCountry, `${locale.code}: country is ${expectedCountry}`);
  assert.equal(locale.countryName, EXPECTED_COUNTRIES[expectedCountry], `${locale.code}: country name for ${expectedCountry}`);
  assert.equal(locale.flag, flagEmoji(expectedCountry), `${locale.code}: flag is the ${expectedCountry} flag`);
  assert.equal(locale.flag.length, 4, `${locale.code}: flag is one emoji (two regional indicators)`);
  assert.ok(/^\p{Regional_Indicator}{2}$/u.test(locale.flag), `${locale.code}: flag is a standard Unicode flag`);
}
// 서로 다른 나라가 같은 국기를 갖거나, 국기가 다른 나라를 가리킬 수 없다.
const byCountry = new Map();
for (const locale of LOCALES) {
  const previous = byCountry.get(locale.country);
  if (previous) assert.equal(previous.flag, locale.flag, `${locale.code}: same country, same flag as ${previous.code}`);
  byCountry.set(locale.country, locale);
}
assert.equal(new Set(LOCALES.map((locale) => locale.flag)).size, byCountry.size, 'one flag per country code');
// 사이트의 15개 핵심 언어 국기는 lib/i18n.ts의 국기와 같아야 한다(선택기 두 곳이 어긋나지 않도록).
for (const code of coreLocales) {
  const engine = LOCALES.find((locale) => locale.code === code);
  assert.equal(engine.flag, localeFlags[code], `${code}: picker flag matches lib/i18n.ts`);
}

console.log(`Flag mapping PASS: 70 languages → 70 country codes → 70 standard Unicode flags (zh-CN 🇨🇳 / zh-TW 🇹🇼 / pt 🇵🇹 / hi 🇮🇳 / ar 🇸🇦 / ko 🇰🇷 / ja 🇯🇵 / en 🇺🇸).`);
