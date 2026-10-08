import assert from 'node:assert/strict';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { dictionaries, flatten, locales, sourceAudit, validateValues, valueIssue, isIdentifier } from './i18n-policy.mjs';
import { collectPage, homepageRules, renderedFindings, waitForLocaleRender } from './language-leakage-dom.mjs';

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
const browser = await chromium.launch({headless:true,...(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{}),...(process.env.QA_BROWSER_PROXY?{proxy:{server:process.env.QA_BROWSER_PROXY}}:{})});
const results = [], failures = [];
let snapshots = 0, switches = 0, negativeControls = 0;
try {
  for (const locale of locales) for (const width of [390,768,1440]) {
    const page = await browser.newPage({viewport:{width,height:900},locale:'ko-KR',reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
    page.on('response',response=>{if(response.status()>=400)errors.push(`${response.status()} ${response.url()}`);});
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
      for (const id of ['community-info','privacy','terms']) {
        await page.locator(`#${id} summary`).click(); await check(id);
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
} finally {await browser.close();}
writeFileSync(`${directory}/language-leakage-results.json`,JSON.stringify({status:failures.length?'FAIL':'PASS',valueCount,sourceFindings,valueFindings,snapshots,switches,negativeControls,results,failures},null,2));
assert.deepEqual(failures,[],'language leakage blocks I18N QA');
console.log(`Language leakage QA PASS: ${results.length} viewports, ${snapshots} DOM snapshots, ${switches} actual switches, negative-control mutations detected.`);
