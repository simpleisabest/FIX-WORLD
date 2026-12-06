import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { isAdsenseUrl, isAdsenseConsoleNoise, stubAdsense } from './adsense-qa.mjs';
import { isFirstPartyPixelPost } from './first-party-pixel.mjs';
import { blogPosts } from '../lib/content/blog.ts';
const dictionaries=JSON.parse(readFileSync('lib/translations.json','utf8'));
const base=process.env.QA_BASE_URL??'http://127.0.0.1:3012';
const directory=process.env.QA_ARTIFACT_DIR??'/tmp/fw-universal-qa';mkdirSync(directory,{recursive:true});
const browser=await chromium.launch({headless:true,...(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{}),...(process.env.QA_BROWSER_PROXY?{proxy:{server:process.env.QA_BROWSER_PROXY}}:{})});
// AdSense publisher endpoints are expected now that the loader is always served (D-015);
// they are the only external hosts this site may contact. Any other third party, or a
// non-GET request to our own origin, still fails the "no translation/analytics transport" gate.
const localesToRun=process.env.QA_LOCALES?process.env.QA_LOCALES.split(','):Object.keys(dictionaries);
try {
  for(const locale of localesToRun) for(const width of [390,768,1440]) {
    const t=dictionaries[locale];
    const page=await browser.newPage({viewport:{width,height:900},locale:'th-TH',reducedMotion:'reduce'});await stubAdsense(page);
    const errors=[];page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()!=='error')return;if(isAdsenseUrl(message.location()?.url??'')||isAdsenseConsoleNoise(message.text()))return;errors.push(message.text());});
    const leaks=[];page.on('request',r=>{const url=r.url();if(url.startsWith(base)){if(r.method()!=='GET'&&!isFirstPartyPixelPost(url,r.method()))leaks.push(url);return;}if(url.startsWith('data:'))return;if(isAdsenseUrl(url))return;leaks.push(url);});
    await page.goto(`${base}/${locale}`,{waitUntil:'networkidle'});
    assert.ok(page.url().endsWith(`/${locale}`),'no automatic browser language redirect');
    const summary=page.locator('.header .language-selector > summary');await summary.click();
    await page.locator('.header .language-more').click();
    const dialog=page.locator('.header dialog');assert.equal(await dialog.isVisible(),true);
    assert.ok((await dialog.innerText()).includes(t.universal.suggestion));
    // The 70-language shared registry (packages/global-i18n-70) drives this list: 15 core
    // locales stay real routes, the other 55 stay discoverable request targets.
    const rows='.universal-picker__options a, .universal-picker__options button';
    assert.equal(await dialog.locator(rows).count(),70,'70-language registry rendered');
    assert.equal(await dialog.locator('.universal-picker__options a').count(),15,'core 15 stay direct route links');
    for(const code of ['fa','he','ur'])assert.equal(await dialog.locator(`.universal-picker__options button bdi[lang="${code}"]`).getAttribute('dir'),'rtl',`${code} RTL in 70-list`);
    assert.equal(await dialog.locator('.universal-picker__options button bdi[lang="fil"]').getAttribute('dir'),'ltr');
    assert.equal(await dialog.locator('.universal-picker__options a[href="/ar"]').count(),1,'Arabic core row is a link');
    await dialog.locator('input').fill('ไทย');
    assert.equal(await dialog.locator('.universal-picker__options button').count(),1);
    await dialog.locator('.universal-picker__options button').click();
    assert.ok((await dialog.locator('[role=status]').innerText()).includes(t.universal.unavailable));
    assert.equal(await page.locator('html').getAttribute('lang'),locale,'untranslated page retains core lang');
    assert.equal(await page.evaluate(()=>localStorage.getItem('fix-world.language-preference.v1')),'th');
    await dialog.locator('input').fill('he');await dialog.locator('.universal-picker__code').click();
    assert.equal(await dialog.locator('[role=status] bdi').getAttribute('dir'),'rtl');
    await dialog.locator('input').fill('<script>');await dialog.locator('.universal-picker__code').click();
    assert.equal(await dialog.locator('[role=alert]').innerText(),t.universal.invalidCode);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false);
    await page.addScriptTag({content:axe.source});
    const violations=await page.evaluate(async()=> (await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})));
    assert.deepEqual(violations,[],'open picker accessibility');
    if(['en','ko','ar'].includes(locale)&&width===390)await page.screenshot({path:`${directory}/${locale}-picker.png`});
    await page.keyboard.press('Escape');assert.equal(await dialog.isVisible(),false);
    await page.locator('.footer .language-selector > summary').click();await page.locator('.footer .language-more').click();
    assert.equal(await page.locator('.footer dialog [role=status] bdi').getAttribute('lang'),'he','Header/Footer preference synchronization');
    assert.equal(await page.locator('.footer .language-suggestion').count(),0);await page.keyboard.press('Escape');
    await page.reload({waitUntil:'networkidle'});
    await page.locator('.header .language-selector > summary').click();await page.locator('.header .language-more').click();
    assert.ok((await page.locator('.header dialog [role=status]').innerText()).includes(t.universal.unavailable));
    assert.equal(await page.locator('.header .language-suggestion').count(),0,'manual choice overrides browser signal');
    assert.deepEqual(leaks,[],'no translation/analytics transport');
    await page.keyboard.press('Escape');
    const footer=page.locator('.footer .language-selector > summary');await footer.click();await page.locator('.footer .language-more').click();
    assert.equal(await page.locator('.footer dialog').isVisible(),true);await page.keyboard.press('Escape');
    assert.deepEqual(errors,[],'hydration and runtime errors');
    if(width===390){
      // A core row inside the 70-language list is a real navigation, not a request.
      await page.locator('.header .language-selector > summary').click();
      await page.locator('.header .language-more').click();
      await page.locator('.header dialog .universal-picker__options a[href="/ja"]').click();
      await page.waitForURL('**/ja');
      await page.goto(`${base}/${locale}`,{waitUntil:'networkidle'});
    }
    await page.close();console.log(`PASS Universal ${locale} ${width}px: picker/search, unavailable state, preference, detection, RTL, indexing policy, keyboard, accessibility, no transport`);
  }
  const page=await browser.newPage();assert.equal((await page.goto(`${base}/th`)).status(),404);
  const sitemap=await (await page.request.get(`${base}/sitemap.xml`)).text();const locs=(sitemap.match(/<loc>/g)??[]).length;const blogLocs=sitemap.split('<loc>').slice(1).filter((entry)=>entry.startsWith('https://fixworld.app/blog')).length;const radarLocs=sitemap.split('<loc>').slice(1).filter((entry)=>entry.startsWith('https://fixworld.app/')&&entry.includes('/radar<')).length;assert.equal(blogLocs, blogPosts.length + 1);assert.equal(locs, 30 + blogLocs);assert.equal(radarLocs,15);assert.ok(!sitemap.includes('/th<'));
}finally{await browser.close();}
console.log('Universal browser QA PASS: 45 modal states over the shared 70-language registry, no extra indexed routes, Core 15 retained.');
