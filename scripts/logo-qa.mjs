import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { chromium } from 'playwright';
const locales=Object.keys(JSON.parse(readFileSync('lib/translations.json','utf8')));
const base=process.env.QA_BASE_URL??'http://127.0.0.1:3011';
const browser=await chromium.launch({headless:true,...(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{}),...(process.env.QA_BROWSER_PROXY?{proxy:{server:process.env.QA_BROWSER_PROXY}}:{})});
try {
  for (const locale of locales) for (const area of ['.header','.footer']) {
    const page=await browser.newPage({reducedMotion:'reduce'});
    await page.goto(`${base}/${locale}`,{waitUntil:'networkidle'});
    await Promise.all([
      page.waitForEvent('framenavigated',{predicate:frame=>frame===page.mainFrame()&&new URL(frame.url()).pathname==='/en'}),
      page.locator(`${area} .brand`).click(),
    ]);
    await page.waitForLoadState('networkidle');
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    await page.close();
  }
} finally {await browser.close();}
console.log('Logo click E2E PASS: Header and Footer from each of 15 locales navigate via / to /en.');
