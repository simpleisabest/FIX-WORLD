import assert from "node:assert/strict";
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import axe from "axe-core";
import { isAdsenseUrl as isAdsense, isAdsenseConsoleNoise as adsenseNoise, stubAdsense } from "./adsense-qa.mjs";
import { isFirstPartyPixelPost, isPixelRateLimited } from "./first-party-pixel.mjs";
import { assertImageDecoded } from "./image-ready.mjs";
import { blogPosts } from "../lib/content/blog.ts";

const dictionaries = JSON.parse(readFileSync(new URL("../lib/translations.json", import.meta.url), "utf8"));
const locales = ["en", "ko", "ja", "es", "pt", "de", "fr", "zh-CN", "zh-TW", "hi", "id", "it", "vi", "ar", "ru"];
assert.deepEqual(Object.keys(dictionaries).sort(), [...locales].sort());
let leafCount = 0;
function verifyShape(expected, actual, path, locale) {
  assert.equal(typeof actual, typeof expected, `${locale}: ${path} type`);
  if (typeof expected === "string") {
    assert.ok(actual.trim(), `${locale}: ${path} empty`);
    assert.ok(!/\{\{.*\}\}|TODO|TRANSLATE|undefined/.test(actual), `${locale}: ${path} placeholder`);
    leafCount++;
  } else if (Array.isArray(expected)) {
    assert.ok(Array.isArray(actual), `${locale}: ${path} array`);
    assert.equal(actual.length, expected.length, `${locale}: ${path} length`);
    expected.forEach((item, index) => { verifyShape(item, actual[index], `${path}[${index}]`, locale); });
  } else {
    assert.deepEqual(Object.keys(actual).sort(), Object.keys(expected).sort(), `${locale}: ${path} missing/extra keys`);
    for (const key of Object.keys(expected)) verifyShape(expected[key], actual[key], `${path}.${key}`, locale);
  }
}
for (const locale of locales) {
  verifyShape(dictionaries.en, dictionaries[locale], "messages", locale);
  assert.ok(dictionaries[locale].title.includes("FIX WORLD"), `${locale}: brand translated`);
  assert.equal(dictionaries[locale].safetyEyebrow, "BEFORE YOU FIX™");
}
console.log(`Translation QA PASS: ${locales.length} complete dictionaries, ${leafCount} localized string values; no fallback`);

const baseUrl = process.env.QA_BASE_URL ?? "http://127.0.0.1:3007";
const browser = await chromium.launch({ headless: true, ...(process.env.QA_BROWSER_PROXY ? { proxy: { server: process.env.QA_BROWSER_PROXY } } : {}), ...(existsSync("/usr/bin/chromium") ? { executablePath: "/usr/bin/chromium" } : {}) });
const failures = [];
const results = [];
const artifactDir = process.env.QA_ARTIFACT_DIR ?? '/tmp/fix-world-auto-qa';
mkdirSync(artifactDir, { recursive: true });
const samples = { en:'Windows update error', ko:'LG 세탁기 OE 오류', ja:'プリンター エラー', es:'error de conexión', pt:'erro de conexão', de:'Verbindungsfehler', fr:'erreur de connexion', 'zh-CN':'打印机连接错误', 'zh-TW':'印表機連線錯誤', hi:'कनेक्शन त्रुटि', id:'kesalahan koneksi', it:'errore di connessione', vi:'lỗi kết nối', ar:'خطأ في الاتصال', ru:'ошибка подключения' };
const ogLocales = { en:"en_US", ko:"ko_KR", ja:"ja_JP", es:"es_ES", pt:"pt_BR", de:"de_DE", fr:"fr_FR", "zh-CN":"zh_CN", "zh-TW":"zh_TW", hi:"hi_IN", id:"id_ID", it:"it_IT", vi:"vi_VN", ar:"ar_AR", ru:"ru_RU" };
const viewports = [{ name: "mobile", width: 390, height: 812 }, { name: "tablet", width: 768, height: 1000 }, { name: "desktop", width: 1440, height: 1000 }];
// Scoped local runs are allowed; CI runs the full 15x3 matrix by default.
const runLocales = process.env.QA_LOCALES ? process.env.QA_LOCALES.split(',') : locales;
try {
  for (const locale of runLocales) for (const viewport of viewports) {
    const name = `${viewport.name}-${locale}`;
    const t = dictionaries[locale];
    const page = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: viewport.width, height: viewport.height } });
    await stubAdsense(page);
    const errors = [];
    const leaked = [];
    // The AdSense loader always runs (D-015). Its publisher endpoints, its beacon POST and its
    // own report-only CSP notices are third-party noise: a blocked or failed ad must never be
    // read as a page error or as user input leaving the page. Any other request, any non-GET
    // to another origin, and any page-origin console/page error still fails.
    page.on('console', (message) => {
      if (message.type() !== 'error') return;
      if (isAdsense(message.location()?.url ?? '') || adsenseNoise.test(message.text())) return;
      errors.push(message.text());
    });
    page.on('response', (response) => { if (response.status() >= 400 && !isAdsense(response.url()) && !isPixelRateLimited(response.status(), response.url())) errors.push(`${response.status()} ${response.url()}`); });
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => {
      const url = request.url();
      if (url.includes("qa-private-input")) return leaked.push(url);
      if (isAdsense(url)) return;
      if (isFirstPartyPixelPost(url, request.method())) return;
      if (request.method() !== "GET") leaked.push(url);
    });
    await page.addInitScript(() => {
      window.frontendCLS = 0;
      new PerformanceObserver((list) => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.frontendCLS += entry.value; }).observe({ type: "layout-shift", buffered: true });
    });
    try {
      const response = await page.goto(`${baseUrl}/${locale}`, { waitUntil: "networkidle" });
      assert.equal(response?.status(), 200, "route");
      const data = await page.evaluate(() => ({
        lang: document.documentElement.lang, dir: document.documentElement.dir,
        title: document.title, description: document.querySelector('meta[name="description"]')?.content,
        canonical: document.querySelector('link[rel="canonical"]')?.href,
        alternates: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((link) => [link.hreflang, link.href]),
        og: document.querySelector('meta[property="og:locale"]')?.content,
        robots: document.querySelector('meta[name="robots"]')?.content,
        cls: window.frontendCLS, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        footerBackground: getComputedStyle(document.querySelector('.footer')).backgroundColor,
        brokenAnchors: [...document.querySelectorAll('a[href^="#"]')].filter((a) => !document.getElementById(a.getAttribute('href').slice(1))).length,
        duplicateIds: [...document.querySelectorAll('[id]')].map((e) => e.id).filter((id,i,all) => all.indexOf(id) !== i).length,
        adsAccount: document.querySelector('meta[name="google-adsense-account"]')?.content ?? null,
        adsScript: [...document.querySelectorAll('script[src*="adsbygoogle.js"]')].map((script) => script.src),
      }));
      assert.equal(data.lang, locale); assert.equal(data.dir, locale === "ar" ? "rtl" : "ltr");
      assert.equal(data.title, `${t.question} | FIX WORLD™`); assert.equal(data.description, t.seoDescription);
      assert.equal(data.canonical, `https://fixworld.app/${locale}`);
      assert.equal(data.alternates.length, 16);
      const alternates = Object.fromEntries(data.alternates);
      for (const target of locales) assert.equal(alternates[target], `https://fixworld.app/${target}`, `hreflang ${target}`);
      assert.equal(alternates["x-default"], "https://fixworld.app/en"); assert.equal(data.og, ogLocales[locale]);
      assert.ok(data.robots.includes("index") && data.robots.includes("follow") && !data.robots.includes("noindex")); assert.equal(data.footerBackground, "rgb(255, 255, 255)");
      // Publisher wiring is on every page now that the loader is always served (D-015).
      // AdSense requests are answered locally by stubAdsense, so the tag is what is asserted.
      assert.equal(data.adsAccount, "ca-pub-6775676862232694", "google-adsense-account meta");
      assert.deepEqual(data.adsScript, ["https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6775676862232694"], "adsbygoogle loader tag");
      assert.equal(data.brokenAnchors, 0); assert.equal(data.duplicateIds, 0); assert.equal(data.overflow, false, "horizontal overflow"); assert.ok(data.cls <= .01, `CLS ${data.cls}`);
      assert.equal(await page.locator('h1').innerText(), t.title);
      assert.equal(await page.locator('.hero__question').innerText(), t.question);
      assert.equal(await page.locator('.search-box button').innerText(), t.search);
      assert.deepEqual(await page.locator('.quick-inputs button').allTextContents(), t.quick);
      assert.equal(await page.locator('.category-card').count(), t.categoryNames.length);
      assert.equal(await page.locator(`a.category-card[href="/${locale}/fixes"]`).count(), 1, 'approved category card links to its guides');
      for (const logo of await page.locator('.brand img').all()) {
        await logo.scrollIntoViewIfNeeded(); await assertImageDecoded(logo, `brand logo ${locale}/${viewport.name}`);
        const image = await logo.evaluate((img) => ({ ratio: img.clientWidth / img.clientHeight, alt: img.alt, href: img.closest('a').getAttribute('href'), transform: getComputedStyle(img).transform }));
        assert.ok(Math.abs(image.ratio - 3) < .03); assert.equal(image.alt, 'FIX WORLD'); assert.equal(image.href, '/'); assert.equal(image.transform, 'none');
      }
      for (const selector of await page.locator('.language-selector').all()) {
        const summary = selector.locator('summary');
        assert.equal(await summary.locator('bdi').getAttribute('lang'), locale);
        await summary.focus(); await summary.press('Enter');
        const choices = selector.locator('.language-option');
        assert.equal(await choices.count(), 15);
        assert.deepEqual(await choices.evaluateAll((links) => links.map((link) => link.getAttribute('href'))), locales.map((value) => `/${value}`));
        assert.equal(await selector.locator('[aria-current="page"]').getAttribute('href'), `/${locale}`);
        assert.equal(await selector.locator('[aria-current="page"] svg').count(), 1);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false, 'open selector overflow');
        await choices.first().focus(); await page.keyboard.press('Escape');
        assert.equal(await selector.evaluate((details) => details.open), false);
        assert.equal(await summary.evaluate((item) => item === document.activeElement), true);
      }
      if (locale === 'ar') assert.equal(await page.locator('#problem-search').evaluate((input) => getComputedStyle(input).textAlign), 'right', 'Arabic empty placeholder alignment');
      await page.locator('.search-box button').click();
      assert.equal(await page.locator('#problem-search').getAttribute('aria-invalid'), 'true');
      assert.equal(await page.locator('#input-notice').innerText(), t.emptyInput);
      await page.locator('#problem-search').fill(samples[locale]);
      assert.equal(await page.locator('#problem-search').inputValue(), samples[locale]);
      await page.locator('#problem-search').press('End');
      const identifier = 'qa-private-input E-01 Model X100 HTTP 404 P0420 ERR_CONNECTION_RESET HTTP/2 https://example.com/404';
      await page.locator('#problem-search').fill(identifier);
      assert.equal(await page.locator('#problem-search').inputValue(), identifier);
      assert.equal(await page.locator('#problem-search').getAttribute('dir'), 'auto');
      if (locale === 'ar') {
        const rtl = await page.evaluate(() => {
          const input = document.querySelector('#problem-search').getBoundingClientRect();
          const icon = document.querySelector('.search-box__icon').getBoundingClientRect();
          return { iconRight: icon.x > input.x, arrow: getComputedStyle(document.querySelector('.search-box .lucide-arrow-right')).transform, brandDir: getComputedStyle(document.querySelector('h1 bdi')).direction, inputDir: getComputedStyle(document.querySelector('#problem-search')).direction };
        });
        assert.equal(rtl.iconRight, true, 'RTL search icon position'); assert.equal(rtl.brandDir, 'ltr'); assert.equal(rtl.inputDir, 'ltr'); assert.ok(rtl.arrow.startsWith('matrix(-1'), 'RTL arrow');
      }
      await page.locator('.search-box button').click(); assert.equal(await page.locator('#input-notice').innerText(), t.searchPending);
      for (const button of await page.locator('.quick-inputs button').all()) { await button.click(); assert.equal(await page.locator('#input-notice').innerText(), t.quickPending); }
      for (const button of await page.locator('button.category-card').all()) { await button.click(); assert.equal(await page.locator('#input-notice').innerText(), t.categoryPending); }
      assert.equal(await page.locator('#problem-search').evaluate((item) => item === document.activeElement), true);
      await page.locator('#problem-search').fill('');
      const contact = page.locator('.footer__contact-link'); const email = await contact.innerText();
      assert.equal(await contact.getAttribute('href'), `mailto:${email}`); assert.equal(await contact.getAttribute('aria-label'), `${t.contactLabel}: ${email}`);
      assert.equal(await contact.locator('bdi').getAttribute('dir'), 'ltr');
      // The footer keeps exactly one contact email; the family grid above the footer adds
      // its own inquiry email, so the page total is two. No KakaoTalk channel link remains.
      assert.equal(await page.locator('.footer a[href^="mailto:"]').count(), 1);
      assert.equal(await page.locator('.family a[href^="mailto:"]').count(), 1);
      assert.equal(await page.locator('a[href^="https://pf.kakao.com/"]').count(), 0);
      assert.equal(await page.locator('.family__inquiry a').count(), 1);
      assert.equal(await page.locator('a[href^="mailto:"]').count(), 2);
      for (const id of ['community-info','privacy','terms']) {
        const summary = page.locator(`#${id} > summary`); await summary.focus(); await summary.press('Enter');
        assert.equal(await page.locator(`#${id} > p`).isVisible(), true);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false, `expanded ${id} overflow`);
        assert.ok(await summary.evaluate((element) => element.getBoundingClientRect().height) >= 44);
        await summary.press('Enter');
      }
      if (await page.locator('.menu-button').isVisible()) {
        await page.locator('.menu-button').focus(); await page.locator('.menu-button').press('Enter');
        assert.equal(await page.locator('#mobile-navigation').isVisible(), true);
        await page.locator('#mobile-navigation a').first().focus(); await page.keyboard.press('Escape');
        assert.equal(await page.locator('.menu-button').getAttribute('aria-expanded'), 'false');
      }
      for (const link of await page.locator('.footer-navigation > a').all()) {
        const href = await link.getAttribute('href'); await link.click();
        assert.equal(await page.evaluate(() => location.hash), href);
      }
      const navigation = viewport.width >= 1100 ? '.desktop-nav' : '#mobile-navigation';
      if (viewport.width < 1100) await page.locator('.menu-button').click();
      const navCount = await page.locator(`${navigation} a`).count();
      for (let index = 0; index < navCount; index++) {
        if (viewport.width < 1100 && !(await page.locator('#mobile-navigation').count())) await page.locator('.menu-button').click();
        const link = page.locator(`${navigation} a`).nth(index);
        const href = await link.getAttribute('href'); await link.click();
        assert.equal(await page.evaluate(() => location.hash), href);
      }
      // Audit a stable viewport after disclosure/focus tests; sticky headers can
      // otherwise occlude an unrelated target during axe's hit-testing.
      await page.goto(`${baseUrl}/${locale}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => {
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo(0, 0);
      });
      await page.waitForFunction(() => Math.abs(window.scrollY) < 1);
      const contentIssues = await page.evaluate(() => {
        const body = document.body.innerText;
        const clipping = [...document.querySelectorAll('button,.desktop-nav,.category-card,.footer-navigation,.search-box,.language-link')].filter((item) => item.clientWidth > 0 && item.scrollWidth > item.clientWidth + 2).map((item) => item.className);
        // The AdSense loader always runs for publisher verification, and Google injects a
        // hidden noablate <ins> plus two hidden iframes even when no unit is enabled. The
        // policy is that no ad *surface* and no authored unit may reach the page, so count
        // what is visible (or carries our data-ad-client/data-ad-slot) rather than the
        // loader's zero-size scaffolding.
        const adSelector = '[data-ad-slot],ins.adsbygoogle,iframe[src*="doubleclick"]';
        const adNodes = [...document.querySelectorAll(adSelector)];
        const visibleAds = adNodes.filter((node) => {
          const rect = node.getBoundingClientRect();
          const style = getComputedStyle(node);
          return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
        }).length;
        const authoredAds = document.querySelectorAll('[data-ad-slot],ins.adsbygoogle[data-ad-client]').length;
        return { leakage: /undefined|null|\[object Object\]|hero\.title|search\.placeholder|footer\.contact|\uFFFD|\u25A1/.test(body), clipping, ads: visibleAds, adNodes: adNodes.length, authoredAds };
      });
      assert.equal(contentIssues.leakage, false, 'encoding/key leakage');
      assert.deepEqual(contentIssues.clipping, [], 'component text/button clipping');
      assert.equal(contentIssues.ads, 0, 'no visible advertisement surface');
      assert.equal(contentIssues.authoredAds, 0, 'no ad unit rendered while units are disabled');
      const session = await page.context().newCDPSession(page);
      await session.send('DOM.enable'); await session.send('CSS.enable');
      const { root } = await session.send('DOM.getDocument');
      const { nodeId } = await session.send('DOM.querySelector', { nodeId: root.nodeId, selector: 'h1' });
      const { fonts } = await session.send('CSS.getPlatformFontsForNode', { nodeId });
      assert.ok(fonts.some((font) => font.glyphCount > 0), 'rendered glyph fonts');
      await session.detach();
      const undersizedButtons = await page.locator('button').evaluateAll((buttons) => buttons.filter((button) => {
        const box = button.getBoundingClientRect();
        return box.width > 0 && box.height > 0 && (box.width < 44 || box.height < 44);
      }).map((button) => button.textContent));
      assert.deepEqual(undersizedButtons, [], '44px action touch targets');
      await page.addScriptTag({ content: axe.source });
      const audit = await page.evaluate(async () => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21aa','wcag22aa'] } }));
      assert.deepEqual(audit.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(',')}`), [], 'accessibility');
      assert.deepEqual(errors, [], 'browser errors'); assert.deepEqual(leaked, [], 'input privacy');
      await page.locator('#problem-search').evaluate((input) => input.blur());
      await page.screenshot({ path: `${artifactDir}/${name}.png`, fullPage: true });
      writeFileSync(`${artifactDir}/${name}-fonts.json`, JSON.stringify(fonts, null, 2));
      results.push({ locale, viewport: viewport.name, status: 'PASS', cls: data.cls });
      console.log(`PASS ${name}: lang/direction, translations, selector, SEO, assets, search/contact, accessibility, overflow, CLS ${data.cls}`);
    } catch (error) { results.push({ locale, viewport: viewport.name, status: 'FAIL', error: error.message }); failures.push(`${name}: ${error.message}`); console.error(`FAIL ${name}: ${error.message}`); }
    await page.close();
  }
  const page = await browser.newPage();
  await page.goto(baseUrl); assert.ok(page.url().endsWith('/en'), 'root default');
  const unsupported = await page.goto(`${baseUrl}/xx`); assert.equal(unsupported.status(), 404);
  for (const [from,to] of [['zh-Hans','zh-CN'],['zh-Hant','zh-TW']]) { await page.goto(`${baseUrl}/${from}`); assert.ok(page.url().endsWith(`/${to}`)); }
  // Traverse the complete selector, rather than only inspecting href attributes.
  for (const locale of locales) {
    const selector = page.locator('.header .language-selector'); await selector.locator('summary').click();
    await selector.locator(`.language-option[href="/${locale}"]`).click(); await page.waitForURL(`**/${locale}`);
    assert.equal(await page.locator('html').getAttribute('lang'), locale);
  }
  const sitemapResponse = await page.request.get(`${baseUrl}/sitemap.xml`); assert.equal(sitemapResponse.status(),200);
  const xml = await sitemapResponse.text();
  const entries = await page.evaluate((text) => [...new DOMParser().parseFromString(text, 'application/xml').getElementsByTagName('url')].map((url) => ({ loc: url.getElementsByTagName('loc')[0].textContent, languages: [...url.getElementsByTagNameNS('http://www.w3.org/1999/xhtml','link')].map((link) => [link.getAttribute('hreflang'),link.getAttribute('href')]) })), xml);
  // 15 locale entries keep their 16 reciprocal alternates; the Korean guide section
  // adds its own URLs without hreflang and is covered by scripts/blog-qa.mjs.
  const localeEntries = entries.filter((item) => !item.loc.includes('/blog') && !item.loc.includes('/radar'));
  const radarEntries = entries.filter((item) => item.loc.includes('/radar'));
  const blogEntries = entries.filter((item) => item.loc.includes('/blog'));
  assert.equal(localeEntries.length,15);
  assert.equal(radarEntries.length,15);
  assert.equal(blogEntries.length, blogPosts.length + 1);
  for (const locale of locales) {
    const entry = localeEntries.find((item) => item.loc === `https://fixworld.app/${locale}`); assert.ok(entry); assert.equal(entry.languages.length,16);
    const languages = Object.fromEntries(entry.languages); for (const target of locales) assert.equal(languages[target],`https://fixworld.app/${target}`); assert.equal(languages['x-default'],'https://fixworld.app/en');
    // The radar is a real indexed page in every locale and mirrors the same alternates.
    const radar = radarEntries.find((item) => item.loc === `https://fixworld.app/${locale}/radar`); assert.ok(radar); assert.equal(radar.languages.length,16);
  }
  console.log('PASS: 15 actual language-switch navigations, Sitemap reciprocal alternates, root default, unknown 404, Chinese redirects');
  await page.close();
} finally { writeFileSync(`${artifactDir}/results.json`, JSON.stringify({ results, failures }, null, 2)); await browser.close(); }
if (failures.length) { console.error(failures.join('\n')); process.exit(1); }
console.log('Global browser QA PASS: 45 locale/viewports, translation parity, RTL, SEO/Sitemap, accessibility and retained frontend');
