import assert from 'node:assert/strict';
import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { collectPage, homepageRules, renderedFindings, waitForLocaleRender } from './language-leakage-dom.mjs';
import { stubAdsense } from './adsense-qa.mjs';
const locales=Object.keys(JSON.parse(readFileSync('lib/translations.json','utf8')));
const baseUrl=process.env.QA_BASE_URL??'http://127.0.0.1:3009';
const browser=await chromium.launch({headless:true,...(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{}),...(process.env.QA_BROWSER_PROXY?{proxy:{server:process.env.QA_BROWSER_PROXY}}:{})});
const directory=process.env.QA_ARTIFACT_DIR??'/tmp/fix-world-auto-qa';
mkdirSync(directory,{recursive:true});
let count=0;
try {
  const page=await browser.newPage({ reducedMotion:'reduce' });await stubAdsense(page);
  // All 225 source/target pairs use the real UI, including retained locale after reload.
  for (const source of locales) {
    await page.goto(`${baseUrl}/${source}`, { waitUntil: 'networkidle' });
    for (const target of locales) {
      const selector = page.locator('.header .language-selector');
      if (!(await selector.evaluate((element) => element.open))) await selector.locator('summary').click();
      assert.equal(await selector.locator('.language-option').count(),15);
      assert.equal(await selector.locator('[aria-current="page"]').getAttribute('href'), `/${source}`);
      await selector.locator(`.language-option[href="/${target}"]`).click();
      await page.waitForURL(`**/${target}`);
      await page.waitForLoadState('networkidle');
      await waitForLocaleRender(page, target);
      assert.equal(await page.locator('html').getAttribute('lang'), target);
      assert.deepEqual(renderedFindings(target, await collectPage(page, homepageRules(target))), [], 'full UI after selector transition');
      await page.reload({ waitUntil: 'networkidle' });
      await waitForLocaleRender(page, target);
      assert.equal(await page.locator('html').getAttribute('lang'), target);
      assert.equal(await page.locator('.header .language-selector [aria-current="page"]').getAttribute('href'), `/${target}`);
      assert.deepEqual(renderedFindings(target, await collectPage(page, homepageRules(target))), [], 'full UI after reload');
      count++;
      if (target !== source && target !== locales.at(-1)) await page.goto(`${baseUrl}/${source}`, { waitUntil: 'networkidle' });
    }
    // Logo is an actual root navigation, not merely an inspected href.
    await page.locator('.header .brand').click(); await page.waitForURL('**/en', { waitUntil:'networkidle' });
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    console.log(`PASS ${source}: 15 actual selector transitions, reload retention, logo root redirect`);
  }
  assert.equal(count,225);
  writeFileSync(`${directory}/language-switch.json`,JSON.stringify({status:'PASS',transitions:count,sourceLocales:locales}));
} finally {await browser.close();}
console.log('Language-switch E2E PASS: all 225 source/target pairs, reload retention and logo clicks.');
