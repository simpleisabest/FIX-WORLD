import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
const browser = await chromium.launch({ headless:true, ...(existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {}) });
const base = process.env.QA_BASE_URL ?? 'http://127.0.0.1:3009';
try {
  for (const locale of ['en','ar']) {
    const page = await browser.newPage({ reducedMotion:'no-preference', viewport:{width:390,height:844} });
    await page.goto(`${base}/${locale}`,{waitUntil:'networkidle'});
    assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'smooth');
    await page.locator('.category-card').first().click();
    await page.waitForFunction(()=>document.querySelector('#problem-search')===document.activeElement);
    await page.waitForFunction(()=>{
      const top=window.scrollY;
      const previous=window.motionPrevious;
      window.motionPrevious=top;
      window.motionStable=previous===top ? (window.motionStable??0)+1 : 0;
      return window.motionStable>=10;
    },null,{polling:'raf'});
    assert.equal(await page.locator('#input-notice').isVisible(),true);
    await page.locator('.quick-inputs button').nth(2).click();
    assert.equal(await page.locator('#problem-search').evaluate(item=>item===document.activeElement),true);
    await page.locator('.header .language-selector summary').click();
    assert.equal(await page.locator('.header .language-selector .language-option').count(),15);
    await page.close();
  }
} finally { await browser.close(); }
console.log('Normal-motion UX smoke PASS: English/Arabic smooth scroll, category/search focus, quick input and selector.');
