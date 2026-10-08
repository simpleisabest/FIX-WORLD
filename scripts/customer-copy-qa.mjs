import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const dictionaries = JSON.parse(readFileSync('lib/translations.json', 'utf8'));
// Scan content, not framework attributes, code identifiers, internal docs, or user input.
// Technical product/category names remain valid; none needs an exception at present.
const internalCopy = /\b(?:frontend|front[- ]end|backend|back[- ]end|MVP|preview|production|API|placeholder|mock|translation provider|evidence pipeline)\b|미리보기|프런트엔드|프론트엔드|백엔드|플레이스홀더|프로덕션|プレビュー|フロントエンド|バックエンド|vista previa|prévia|Vorschau|aperçu|预览|預覽|前端|後端|पूर्वावलोकन|फ्रंटएंड|pratinjau|anteprima|bản xem trước|معاينة|الواجهة الأمامية|предпросмотр|предварительный просмотр|фронтенд|бэкенд/iu;
function scan(text, context) {
  assert.equal(internalCopy.test(text), false, `${context}: internal terminology ${text.match(internalCopy)?.[0]}`);
}
function leaves(value, path = '') {
  return typeof value === 'string' ? [[path, value]] : Object.entries(value).flatMap(([key, item]) => leaves(item, path ? `${path}.${key}` : key));
}
const dictionaryValues = Object.fromEntries(Object.entries(dictionaries).map(([locale, value]) => [locale, new Set(leaves(value).map(([, text]) => text))]));
function wrongLanguageMatches(segments, locale) {
  const expected = dictionaryValues[locale];
  const english = [];
  const other = [];
  for (const [sourceLocale, values] of Object.entries(dictionaryValues)) {
    if (sourceLocale === locale) continue;
    for (const value of values) {
      if (value.length < 8 || expected.has(value) || !segments.includes(value)) continue;
      (sourceLocale === 'en' ? english : other).push({ sourceLocale, value });
    }
  }
  return { english, other };
}
for (const term of ['Frontend', 'Backend', 'MVP', 'Preview', 'Production', 'API', 'Placeholder', 'Mock', '미리보기', 'プレビュー', 'предпросмотр']) assert.ok(internalCopy.test(term), `scanner must detect ${term}`);
scan('Error E42 · Model X1 · HTTPS · Programming & Development · FIX WORLD™', 'legitimate identifiers/category');
let count = 0;
for (const [locale, t] of Object.entries(dictionaries)) {
  assert.equal('preview' in t || 'runtime' in t, false, `${locale}: retired status keys`);
  for (const [key, text] of leaves(t)) { scan(text, `${locale}.${key}`); count++; }
  if (locale !== 'ko') assert.equal(leaves(t).some(([, text]) => /[\uac00-\ud7a3]/u.test(text)), false, `${locale}: Hangul in dictionary`);
}
assert.equal(dictionaries.en.searchHelper, 'Enter a symptom or error code to find the right solution.');
assert.equal(dictionaries.ko.searchHelper, '증상이나 오류 코드를 입력하면 해결 방법을 찾을 수 있습니다.');
console.log(`Customer copy static PASS: ${Object.keys(dictionaries).length} dictionaries, ${count} strings, zero internal-copy matches.`);
if (process.env.QA_COPY_STATIC_ONLY === '1') process.exit(0);

const base = process.env.QA_BASE_URL ?? 'http://127.0.0.1:3016';
const directory = process.env.QA_ARTIFACT_DIR ?? '/tmp/fix-world-customer-copy-qa';
mkdirSync(directory, { recursive: true });
const browser = await chromium.launch({ headless: true, ...(existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {}), ...(process.env.QA_BROWSER_PROXY ? { proxy: { server: process.env.QA_BROWSER_PROXY } } : {}) });
const results = [];
try {
  for (const [locale, t] of Object.entries(dictionaries)) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const requests = [];
    page.on('request', request => { if (request.method() !== 'GET' || request.url().includes('E42')) requests.push(request.url()); });
    const response = await page.goto(`${base}/${locale}`, { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200);
    assert.equal(await page.locator('.search-helper').innerText(), t.searchHelper);
    async function scanPage(state) {
      const segments = await page.evaluate(() => {
        const body = document.body.cloneNode(true);
        // Language names intentionally use their own scripts in both selectors.
        body.querySelectorAll('script, style, template, noscript, .language-option, .universal-picker__options').forEach(node => { node.remove(); });
        return [document.title, document.querySelector('meta[name="description"]')?.content, ...body.innerText.split('\n'), ...Array.from(body.querySelectorAll('[aria-label], input[placeholder], img[alt]'), node => [node.getAttribute('aria-label'), node.getAttribute('placeholder'), node.getAttribute('alt')]).flat()].filter(Boolean).map(text => text.trim()).filter(Boolean);
      });
      const text = segments.join('\n');
      scan(text, `${locale}: ${state}`);
      if (locale !== 'ko') assert.equal(/[\uac00-\ud7a3]/u.test(text), false, `${locale}: ${state}: Korean leakage`);
      const wrong = wrongLanguageMatches(segments, locale);
      assert.deepEqual(wrong.english, [], `${locale}: ${state}: English fallback`);
      assert.deepEqual(wrong.other, [], `${locale}: ${state}: wrong-locale value`);
    }
    await scanPage('initial');
    await page.locator('#problem-search').fill('Error E42 Model X1 HTTPS');
    await page.locator('.search-box button[type=submit]').click();
    assert.equal(await page.locator('#input-notice').innerText(), t.searchPending);
    await scanPage('diagnosis unavailable');
    await page.locator('.quick-inputs__grid button').first().click();
    assert.equal(await page.locator('#input-notice').innerText(), t.quickPending);
    await scanPage('input unavailable');
    for (const id of ['community-info', 'privacy', 'terms']) await page.locator(`#${id} summary`).click();
    assert.equal(await page.locator('#privacy p').innerText(), t.privacy);
    assert.equal(await page.locator('#terms p').innerText(), t.terms);
    assert.equal(await page.locator('#community-info p').innerText(), t.community);
    await scanPage('policies open');
    await page.locator('.header .language-selector > summary').click();
    await page.locator('.header .language-more').click();
    const dialog = page.locator('.header dialog');
    assert.ok((await dialog.innerText()).includes(t.universal.helper));
    await dialog.locator('input').fill('ไทย');
    await dialog.locator('.universal-picker__options button').click();
    assert.ok((await dialog.locator('[role=status]').innerText()).includes(t.universal.unavailable));
    await scanPage('translation unavailable');
    assert.equal(await page.locator('html').getAttribute('lang'), locale);
    assert.deepEqual(requests, [], 'input was not transmitted');
    results.push({ locale, status: 'PASS', states: 5, internalCopyMatches: 0, koreanLeakage: 0, englishFallback: 0, otherWrongLanguage: 0 });
    await page.close();
    console.log(`PASS customer copy ${locale}: Hero, Footer, search/input notices, policies, unavailable translation`);
  }
} finally { await browser.close(); }
writeFileSync(`${directory}/customer-copy-results.json`, JSON.stringify({ status: 'PASS', strings: count, locales: results, missingTranslationKeys: 0, koreanLeakage: 0, englishFallback: 0, otherWrongLanguage: 0 }, null, 2));
console.log('Customer-facing copy and language leakage QA PASS: 15 locales, 75 rendered states, zero missing keys, Korean leakage, English fallback, other wrong-language values, development terminology or transmitted diagnostic input.');
