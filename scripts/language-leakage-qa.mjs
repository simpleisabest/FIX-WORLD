import assert from 'node:assert/strict';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { dictionaries, dictionaryMaps, flatten, locales, sourceAudit, validateValues, valueIssue, isIdentifier } from './i18n-policy.mjs';
import { readFileSync } from 'node:fs';
import { collectPage, contentArticleRules, contentIndexRules, contentPageFindings, homepageRules, radarPageRules, renderedFindings, waitForLocaleRender } from './language-leakage-dom.mjs';
import { isAdsenseUrl as isAdsense, isAdsenseConsoleNoise as adsenseNoise, stubAdsense } from './adsense-qa.mjs';
import { isPixelRateLimited } from './first-party-pixel.mjs';


const fixes = ['hp', 'canon', 'brother', 'epson'].flatMap((brand) => JSON.parse(readFileSync(`content/fixes/${brand}.json`, 'utf8')).fixes);
// The radar page repeats source-attributed feed data, so the approved values are
// exactly the committed feed JSON plus the locale dictionary.
const radarFeed = JSON.parse(readFileSync('data/radar/feed.json', 'utf8'));
const radarOrder = ['ai', 'cloud', 'network', 'os', 'browser', 'mobile', 'printer', 'appliance', 'automotive', 'industrial', 'aviation', 'marine', 'outdoor', 'game', 'security'];
const radarCategories = radarOrder.filter((category) => radarFeed.items.some((item) => item.category === category));
function radarAllowed(locale) {
  const values = [...dictionaryMaps[locale].values()];
  for (const item of radarFeed.items) for (const field of [item.title, item.publisher, item.region, item.identifier]) if (field) values.push(field);
  return values;
}
function contentAllowed(locale) {
  const published = ['en', 'ko'].includes(locale) ? locale : 'en';
  const values = [...dictionaryMaps[locale].values()];
  for (const fix of fixes) {
    const text = fix[published];
    values.push(text.title, text.symptom, text.appliesTo, text.rollback, text.escalate, ...text.before, ...text.causes, ...text.checks, ...text.steps);
    for (const source of fix.sources) values.push(source.title, source.publisher);
  }
  return values;
}

const directory = process.env.QA_ARTIFACT_DIR ?? '/tmp/fw-language-leakage';
mkdirSync(directory, {recursive:true});
for (const identifier of ['FIX WORLD™','HTTP','HTTPS','DNS','TLS','USB','Wi-Fi','API','URL','P0420','ERR_CONNECTION_RESET']) assert.ok(isIdentifier(identifier), `protected identifier ${identifier}`);
const valueFindings = validateValues();
const sourceFindings = sourceAudit();
const valueCount = Object.values(dictionaries).flatMap(dictionary => flatten(dictionary)).length;
// Negative controls: key completeness alone cannot pass these valid-shaped dictionaries.
for (const locale of locales.filter(value => value !== 'ko')) assert.equal(valueIssue(locale,'searchHelper',dictionaries.ko.searchHelper),'KOREAN_LEAKAGE');
assert.equal(valueIssue('ar','subtitle',dictionaries.ru.subtitle),'FOREIGN_SCRIPT_CYRILLIC');
assert.equal(valueIssue('ru','subtitle',dictionaries.ar.subtitle),'FOREIGN_SCRIPT_ARABIC');
assert.equal(valueIssue('es','subtitle',dictionaries.en.subtitle),'FALLBACK_LEAK');
assert.equal(valueIssue('es','subtitle',dictionaries.pt.subtitle),'WRONG_TRANSLATION_VALUE');
assert.equal(valueIssue('fr','contactLabel','Contact'),null,'exact approved loanword');
assert.equal(valueIssue('fr','subtitle',dictionaries.en.subtitle),'FALLBACK_LEAK');
assert.equal(valueIssue('fr','contactLabel',dictionaries.en.subtitle),'FALLBACK_LEAK','English source pasted into another key');
// Arbitrary Latin sentences need approved dictionary provenance; source comparison
// is not a native-speaker linguistic certification or general language classifier.
assert.deepEqual(valueFindings, [], 'localized value/script/source gate');
assert.deepEqual(sourceFindings, [], 'hard-coded UI/metadata source gate');
console.log(`Language leakage static PASS: ${locales.length} locales, ${valueCount} values; source, scripts, exact loanwords, encoding and fallback controls.`);
if (process.env.QA_LEAKAGE_STATIC_ONLY === '1' || process.argv.includes('--static-only')) process.exit(0);

const base = process.env.QA_BASE_URL ?? 'http://127.0.0.1:3017';
// Scoped local runs are allowed; CI runs the full 15x3 matrix by default.
const widths = (process.env.QA_WIDTHS ?? '390,768,1440').split(',').map(Number);
const targetLocales = process.env.QA_LOCALES ? process.env.QA_LOCALES.split(',') : locales;
const browser = await chromium.launch({headless:true,...(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{}),...(process.env.QA_BROWSER_PROXY?{proxy:{server:process.env.QA_BROWSER_PROXY}}:{})});
const results = [], failures = [];
const contentResults = [];
let snapshots = 0, switches = 0, negativeControls = 0;
try {
  for (const locale of targetLocales) for (const width of widths) {
    const page = await browser.newPage({viewport:{width,height:900},locale:'ko-KR',reducedMotion:'reduce'});await stubAdsense(page);
    const errors = [];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('console',message=>{if(message.type()!=='error')return;if(isAdsense(message.location()?.url??'')||adsenseNoise.test(message.text()))return;errors.push(message.text());});
    page.on('response',response=>{if(response.status()>=400&&!isAdsense(response.url())&&!isPixelRateLimited(response.status(),response.url()))errors.push(`${response.status()} ${response.url()}`);});
    const row = {locale,width};
    const rules = homepageRules(locale), t = dictionaries[locale];
    const evidence = [];
    async function check(state, extra = []) {
      const snapshot = await collectPage(page,[...rules,...extra]);
      const found = renderedFindings(locale,snapshot);
      snapshots++;
      evidence.push({state,...snapshot,findings:found});
      assert.deepEqual(found,[],`${locale}/${width}/${state}`);
      row[state]='PASS';
    }
    try {
      assert.equal((await page.goto(`${base}/${locale}`,{waitUntil:'networkidle'})).status(),200);
      await check('Direct URL');
      const screenshotPath = `${directory}/${locale}-${width}.png`;
      await page.screenshot({path:screenshotPath,fullPage:true});
      row.screenshot=screenshotPath;
      if (locale === 'en' && width === 390) {
        await page.locator('html').evaluate(element=>{element.translate=true;});
        assert.ok(renderedFindings(locale,await collectPage(page,rules)).some(item=>item.cause==='BROWSER_TRANSLATION_GUARD'));negativeControls++;
        await page.locator('html').evaluate(element=>{element.translate=false;});
        await page.locator('meta[name=google]').evaluate(element=>element.remove());
        assert.ok(renderedFindings(locale,await collectPage(page,rules)).some(item=>item.cause==='BROWSER_TRANSLATION_GUARD'));negativeControls++;
        await page.evaluate(()=>{const meta=document.createElement('meta');meta.name='google';meta.content='notranslate';document.head.append(meta);});
        const helper = page.locator('.search-helper');
        await helper.evaluate((element,text)=>{element.textContent=text;},dictionaries.ko.searchHelper);
        assert.ok(renderedFindings(locale,await collectPage(page,rules)).some(item=>item.cause==='KOREAN_LEAKAGE'));negativeControls++;
        await helper.evaluate((element,text)=>{element.textContent=text;},t.searchHelper);
        // lang=ko outside actual native-name controls must not suppress leakage.
        await page.evaluate(()=>{const node=document.createElement('p');node.id='qa-injected-leak';node.lang='ko';node.textContent='한국어 안내';document.querySelector('main').prepend(node);});
        assert.ok(renderedFindings(locale,await collectPage(page,rules)).some(item=>item.cause==='KOREAN_LEAKAGE'));negativeControls++;
        await page.locator('#qa-injected-leak').evaluate(element=>element.remove());
      }
      if (width === 390 && ['es','ar','ru'].includes(locale)) {
        const foreign = locale === 'es' ? dictionaries.en.searchHelper : locale === 'ar' ? dictionaries.ru.searchHelper : dictionaries.ar.searchHelper;
        const expectedCause = locale === 'es' ? 'FALLBACK_LEAK' : locale === 'ar' ? 'FOREIGN_SCRIPT_CYRILLIC' : 'FOREIGN_SCRIPT_ARABIC';
        await page.locator('.search-helper').evaluate((element,text)=>{element.textContent=text;},foreign);
        assert.ok(renderedFindings(locale,await collectPage(page,rules)).some(item=>item.cause===expectedCause));negativeControls++;
        await page.locator('.search-helper').evaluate((element,text)=>{element.textContent=text;},t.searchHelper);
      }
      await page.reload({waitUntil:'networkidle'}); await check('Reload');
      const source = locale === 'ko' ? 'en' : 'ko';
      await page.goto(`${base}/${source}`,{waitUntil:'networkidle'});
      await page.locator('#problem-search').fill('P0420');
      await page.locator('.search-box button').click();
      await page.locator('.header .language-selector > summary').click();
      await page.locator(`.header .language-option[href="/${locale}"]`).click();
      await page.waitForURL(`**/${locale}`); await page.waitForLoadState('networkidle');
      await waitForLocaleRender(page,locale);
      await check('Language switch'); switches++;
      const menu = page.locator('.menu-button');
      if (await menu.isVisible()) {
        await menu.click(); await check('Navigation',t.nav.map((text,index)=>({selector:'#mobile-navigation a',index,key:`nav.${index}`,expected:text})));
        await page.locator('#mobile-navigation a').first().focus();
        await page.keyboard.press('Escape');
      } else await check('Navigation');
      await page.locator('.search-box button').click();
      await check('Empty input',[{selector:'#input-notice',key:'emptyInput',expected:t.emptyInput}]);
      const identifier='Model X100 P0420 ERR_CONNECTION_RESET HTTP/2 https://example.com/404';
      await page.locator('#problem-search').fill(identifier);
      assert.equal(await page.locator('#problem-search').inputValue(),identifier);
      await page.locator('.search-box button').click();
      await check('Search',[{selector:'#input-notice',key:'searchPending',expected:t.searchPending}]);
      for (let index=0;index<t.quick.length;index++) {
        await page.locator('.quick-inputs__grid button').nth(index).click();
        await check(`Quick input ${index}`,[{selector:'#input-notice',key:'quickPending',expected:t.quickPending}]);
      }
      await page.locator('.category-card').first().click();
      await check('Categories',[{selector:'#input-notice',key:'categoryPending',expected:t.categoryPending}]);
      await page.locator('#community-info summary').click(); await check('community-info');
      // 2026-12-15: 개인정보·약관은 접히는 안내문이 아니라 문서 페이지 링크다(있음·주소만 확인).
      for (const key of ['privacy','terms']) {
        assert.equal(await page.locator(`.footer-navigation a[href$="/${key}"]`).count() > 0, true, `footer ${key} link`);
      }
      const summary=page.locator('.header .language-selector > summary');
      if (!(await summary.evaluate(element=>element.parentElement.open))) await summary.click();
      assert.equal(await page.locator('.header .language-option').count(),locales.length);
      assert.equal(await page.locator('.header .language-option[aria-current=page]').getAttribute('href'),`/${locale}`);
      await check('Language selector');
      await page.locator('.header .language-more').click();
      const dialog=page.locator('.header dialog');
      const universalRules=[['.universal-picker__heading h2','title'],['.universal-picker__heading button','close'],['dialog > p','helper'],['.universal-picker__search','search']].map(([selector,key])=>({selector:`.header ${selector}`,key:`universal.${key}`,expected:t.universal[key]}));
      await check('Modal',universalRules);
      await dialog.locator('input').fill('ไทย');await dialog.locator('.universal-picker__options button').click();
      await check('Translation unavailable',[...universalRules,{selector:'.header dialog [role=status] p:last-child',key:'universal.unavailable',expected:t.universal.unavailable}]);
      await dialog.locator('input').fill('he');await dialog.locator('.universal-picker__code').click();
      assert.equal(await dialog.locator('[role=status] bdi').getAttribute('dir'),'rtl');
      await check('Requested language name',universalRules);
      await dialog.locator('input').fill('<script>');await dialog.locator('.universal-picker__code').click();
      await check('Error state',[...universalRules,{selector:'.header dialog [role=alert]',key:'universal.invalidCode',expected:t.universal.invalidCode}]);
      await page.keyboard.press('Escape');
      if (locale==='ar') {
        assert.equal(await page.locator('#problem-search').getAttribute('dir'),'auto');
        assert.equal(await page.locator('#problem-search').inputValue(),`${t.categoryNames[0]}: `);
        await page.locator('#problem-search').fill(identifier);
        const rtl=await page.evaluate(()=>({input:getComputedStyle(document.querySelector('#problem-search')).direction,arrow:getComputedStyle(document.querySelector('.search-box .lucide-arrow-right')).transform,logo:getComputedStyle(document.querySelector('.brand img')).transform}));
        assert.equal(rtl.input,'ltr');assert.ok(rtl.arrow.startsWith('matrix(-1'));assert.equal(rtl.logo,'none');row.RTL='PASS';
      } else row.RTL='PASS (LTR)';
      await page.reload({waitUntil:'networkidle'});await check('Reload after interaction');
      assert.deepEqual(errors,[],'runtime/assets');
      row.status='PASS';
    } catch(error) { row.status='FAIL'; row.error=error.message; failures.push(row); }
    writeFileSync(`${directory}/${locale}-${width}-dom.json`,JSON.stringify(evidence,null,2));
    results.push(row);await page.close();console.log(`${row.status} language leakage ${locale} ${width}px: ${row.error??'direct/switch/reload, full UI, interaction, policies, Universal, metadata, scripts and layout'}`);
  }
// Content routes: 15 locale indexes plus the published English and Korean articles.
for (const locale of targetLocales) {
  const page = await browser.newPage({viewport:{width:390,height:900},locale:'ko-KR',reducedMotion:'reduce'});await stubAdsense(page);
  const errors = [];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('response',response=>{if(response.status()>=400&&!isAdsense(response.url())&&!isPixelRateLimited(response.status(),response.url()))errors.push(`${response.status()} ${response.url()}`);});
  try {
    const indexResponse = await page.goto(`${base}/${locale}/fixes`,{waitUntil:'networkidle'});
    assert.equal(indexResponse.status(),200,`${locale} index status`);
    const indexFindings = contentPageFindings(locale,await collectPage(page,contentIndexRules(locale)),{url:`/${locale}/fixes`,allowed:contentAllowed(locale)});
    assert.deepEqual(indexFindings,[],`${locale} content index`);
    contentResults.push({locale,state:'index',status:'PASS'});snapshots++;
    const radarResponse = await page.goto(`${base}/${locale}/radar`,{waitUntil:'networkidle'});
    assert.equal(radarResponse.status(),200,`${locale} radar status`);
    const radarFindings = contentPageFindings(locale,await collectPage(page,radarPageRules(locale,radarCategories)),{url:`/${locale}/radar`,allowed:radarAllowed(locale)});
    assert.deepEqual(radarFindings,[],`${locale} radar feed`);
    contentResults.push({locale,state:'radar',status:'PASS'});snapshots++;
    if (['en','ko'].includes(locale)) {
      const fix = fixes[0];
      const articleResponse = await page.goto(`${base}/${locale}/fixes/${fix.slug}`,{waitUntil:'networkidle'});
      assert.equal(articleResponse.status(),200,`${locale} article status`);
      const articleFindings = contentPageFindings(locale,await collectPage(page,contentArticleRules(locale,fix)),{url:`/${locale}/fixes/${fix.slug}`,allowed:contentAllowed(locale)});
      assert.deepEqual(articleFindings,[],`${locale} content article`);
      contentResults.push({locale,state:'article',status:'PASS'});snapshots++;
    }
    assert.deepEqual(errors,[],'runtime/assets');
  } catch(error) { contentResults.push({locale,status:'FAIL',error:error.message}); failures.push({locale,page:'content',error:error.message}); }
  await page.close();
  console.log(`${contentResults.at(-1).status} content ${locale}: ${contentResults.at(-1).error ?? 'locale chrome, article text provenance and language attributes'}`);
}
} finally {await browser.close();}
writeFileSync(`${directory}/language-leakage-results.json`,JSON.stringify({status:failures.length?'FAIL':'PASS',valueCount,sourceFindings,valueFindings,snapshots,switches,negativeControls,results,contentResults,failures},null,2));
assert.deepEqual(failures,[],'language leakage blocks I18N QA');
console.log(`Language leakage QA PASS: ${results.length} viewports, ${snapshots} DOM snapshots, ${switches} actual switches, negative-control mutations detected.`);
