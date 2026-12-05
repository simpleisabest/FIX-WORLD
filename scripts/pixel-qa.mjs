import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import {
  createVisitorId,
  normalizePixelEndpoint,
  normalizePixelEvent,
  normalizePixelPath,
  parsePixelConfig,
  parsePixelConsent,
  sanitizePixelMetadata,
  serializePixelConsent,
  pixelEvents,
} from '../lib/pixel/core.ts';

// 자체 재방문 픽셀 + Meta/GA4 슬롯 게이트.
// ① 계약(코드) ② 수집 지점(HTTP) ③ 실제 화면(window.__pixel, 전송 내용, 개인정보 차단)을 확인한다.
const base = process.env.QA_BASE_URL ?? 'http://127.0.0.1:3018';

assert.deepEqual([...pixelEvents], ['page_view', 'cta_click', 'lead', 'revisit'], 'event contract');
assert.equal(normalizePixelEvent('PageView'), 'page_view');
assert.equal(normalizePixelEvent('generate_lead'), 'lead');
assert.equal(normalizePixelEvent('<script>'), null);
assert.equal(normalizePixelPath('/en/fixes?email=a@b.c#top'), '/en/fixes', 'query/hash stripped');
assert.equal(normalizePixelPath('https://fixworld.app/en?x=1'), '/', 'absolute URL is not a path');
assert.equal(normalizePixelPath('en'), '/', 'relative path rejected');
const metadata = sanitizePixelMetadata({ surface: 'hero', email: 'a@b.c', name: '홍길동', phone: '010', position: 3, kind: true });
assert.deepEqual(metadata, { surface: 'hero', position: 3, kind: true }, 'PII keys never pass');
assert.equal(sanitizePixelMetadata({ surface: 'x'.repeat(200) }).surface?.length, 80, 'metadata truncated');
assert.equal(parsePixelConfig({}).metaPixelId, null, 'unset Meta id stays off');
assert.equal(parsePixelConfig({ metaPixelId: 'not-a-id' }).metaPixelId, null, 'malformed Meta id ignored');
assert.equal(parsePixelConfig({ metaPixelId: '1234567890123456' }).metaPixelId, '1234567890123456');
assert.equal(parsePixelConfig({ gaMeasurementId: 'UA-1234-1' }).gaMeasurementId, null, 'only GA4 ids accepted');
assert.equal(parsePixelConfig({ gaMeasurementId: 'G-ABCDEF1234' }).gaMeasurementId, 'G-ABCDEF1234');
assert.equal(normalizePixelEndpoint('//evil.example/collect'), null, 'protocol-relative endpoint rejected');
assert.equal(normalizePixelEndpoint('http://evil.example/collect'), null, 'http endpoint rejected');
assert.equal(normalizePixelEndpoint('/api/pixel/event'), '/api/pixel/event');
assert.deepEqual(parsePixelConsent({ analytics: true }), { analytics: true, advertising: false, marketing: false }, 'missing purposes are denied');
assert.deepEqual(parsePixelConsent('yes'), { analytics: false, advertising: false, marketing: false }, 'garbage consent denies all');
assert.equal(serializePixelConsent({ analytics: true, marketing: 1 }), '{"analytics":true,"advertising":false,"marketing":false}');
const visitor = createVisitorId(() => '01234567-89ab-cdef-0123-456789abcdef');
assert.ok(visitor && /^pxv_[a-z0-9]{16,48}$/.test(visitor), 'opaque visitor id');
assert.equal(createVisitorId(() => 'short'), null, 'weak randomness yields no id');

const endpoint = `${base}/api/pixel/event`;
const status = await fetch(endpoint);
assert.equal(status.status, 200, 'status endpoint');
const statusBody = await status.json();
assert.equal(statusBody.ok, true);
assert.equal(statusBody.policy, 'fail-closed');
assert.deepEqual(statusBody.events, ['page_view', 'cta_click', 'lead', 'revisit']);
assert.deepEqual(statusBody.externalPixels, { meta: false, ga4: false }, 'no external ids configured');
assert.equal(status.headers.get('set-cookie'), null, 'status sets no cookie');

async function post(body, init = {}) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: base, ...(init.headers ?? {}) },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  return { status: response.status, body: await response.json().catch(() => ({})) };
}

const returning = await post({ event: 'page_view', path: '/en/private?email=a@b.c', returning: true, visitor, metadata: { surface: 'qa', email: 'a@b.c', name: '홍길동' } });
assert.equal(returning.status, 200, 'page_view accepted');
assert.equal(returning.body.event, 'page_view');
assert.equal(returning.body.returning, true, 'revisit derived from a returning visitor');
assert.equal(returning.body.identified, true);
assert.equal(returning.body.messagingEligible, false, 'never a marketing target');
assert.deepEqual(returning.body.metadata, { surface: 'qa' }, 'PII stripped by the collector');

const alias = await post({ event: 'ViewContent', path: '/en' });
assert.equal(alias.status, 200);
assert.equal(alias.body.event, 'cta_click', 'family alias accepted');

assert.equal((await post({ event: 'purchase', path: '/en' })).status, 400, 'unknown event rejected');
assert.equal((await post({ event: 'page_view' }, { headers: { origin: 'https://evil.example' } })).status, 403, 'cross-origin rejected');
const notJson = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'text/plain' }, body: 'page_view' });
assert.equal(notJson.status, 415, 'JSON required');
const tooBig = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ event: 'page_view', padding: 'x'.repeat(4096) }) });
assert.equal(tooBig.status, 413, 'body size limit');
const wrongMethod = await fetch(endpoint, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: '{}' });
assert.equal(wrongMethod.status, 405, 'method limit');
const broken = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{' });
assert.equal(broken.status, 400, 'invalid JSON rejected');

const browser = await chromium.launch({ headless: true, ...(existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {}), ...(process.env.QA_BROWSER_PROXY ? { proxy: { server: process.env.QA_BROWSER_PROXY } } : {}) });

// `page_view` leaves on `navigator.sendBeacon`, whose body is not visible to Playwright's
// request listener, so the same First-Party payload is captured inside the page.
const beaconCapture = () => {
  window.__qaPixelBodies = [];
  const original = navigator.sendBeacon.bind(navigator);
  navigator.sendBeacon = (url, data) => {
    try {
      if (data instanceof Blob) data.text().then((text) => window.__qaPixelBodies.push(text));
      else if (typeof data === "string") window.__qaPixelBodies.push(data);
    } catch {}
    return original(url, data);
  };
};
const fetchBodies = [];
const errors = [];
function watch(page) {
  page.on('request', (request) => {
    if (!request.url().includes('/api/pixel/event') || request.method() === 'GET') return;
    const body = request.postData();
    if (body) fetchBodies.push(body);
  });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
}
async function sent(page) {
  const beacons = await page.evaluate(() => window.__qaPixelBodies ?? []);
  return [...beacons, ...fetchBodies]
    .map((text) => { try { return JSON.parse(text); } catch { return null; } })
    .filter(Boolean);
}
try {
  const context = await browser.newContext();
  await context.addInitScript(beaconCapture);
  const page = await context.newPage();
  watch(page);

  const response = await page.goto(`${base}/en`, { waitUntil: 'networkidle' });
  assert.equal(response?.status(), 200);
  await page.waitForTimeout(300);
  const first = (await sent(page)).find((payload) => payload.event === 'page_view');
  assert.ok(first, 'first page_view sent to the first-party collector');
  assert.equal(first.path, '/en', 'query-free path');
  assert.equal(first.returning, false, 'first visit is not a revisit');
  assert.ok(/^pxv_[a-z0-9]{16,48}$/.test(first.visitor ?? ''), 'opaque visitor id sent');
  assert.equal(JSON.stringify(first).includes('@'), false, 'no email-like value leaves the page');

  const bridge = await page.evaluate(() => ({
    hasTrack: typeof window.__pixel?.track === 'function',
    hasConsent: typeof window.__pixel?.consent === 'function',
    hasSetConsent: typeof window.__pixel?.setConsent === 'function',
    consent: window.__pixel?.consent(),
    metaScript: Boolean(document.getElementById('px-meta-pixel')),
    gaScript: Boolean(document.getElementById('px-ga4')),
    fbq: typeof window.fbq,
    gtag: typeof window.gtag,
    storedPreference: window.localStorage.getItem('px_vid')?.slice(0, 4),
  }));
  assert.equal(bridge.hasTrack && bridge.hasConsent && bridge.hasSetConsent, true, 'window.__pixel bridge');
  assert.deepEqual(bridge.consent, { analytics: true, advertising: false, marketing: false }, 'safe default consent');
  assert.equal(bridge.metaScript, false, 'Meta slot silent without NEXT_PUBLIC_META_PIXEL_ID');
  assert.equal(bridge.gaScript, false, 'GA4 slot silent without NEXT_PUBLIC_GA_ID');
  assert.equal(bridge.fbq, 'undefined');
  assert.equal(bridge.gtag, 'undefined');
  assert.equal(bridge.storedPreference, 'pxv_', 'visitor id kept locally only');

  // CTA click and form submit are recorded without any user input in the body.
  await page.evaluate(() => {
    // A non-link CTA and a form whose own submit is prevented: the page must not move,
    // only the two pixel events leave.
    const cta = document.createElement('button');
    cta.type = 'button';
    cta.dataset.pixelCta = 'qa-cta';
    cta.textContent = 'qa';
    document.body.append(cta);
    cta.click();
    const form = document.createElement('form');
    form.dataset.pixelLead = 'qa-form';
    form.addEventListener('submit', (event) => event.preventDefault());
    document.body.append(form);
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  });
  await page.waitForTimeout(400);
  const ctaPayloads = await sent(page);
  const cta = ctaPayloads.find((payload) => payload.event === 'cta_click');
  const lead = ctaPayloads.find((payload) => payload.event === 'lead');
  assert.equal(cta?.metadata?.surface, 'qa-cta', 'cta_click with fixed surface label');
  assert.equal(lead?.metadata?.surface, 'qa-form', 'lead with form label');
  assert.equal(lead?.metadata?.step, 'submit');

  // Client routing produces one more page_view (Next router hook), distinct from the load view.
  await page.locator('a.category-card[href="/en/fixes"]').click();
  await page.waitForURL('**/en/fixes');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(300);
  const routed = (await sent(page)).find((payload) => payload.event === 'page_view' && payload.path === '/en/fixes');
  assert.equal(routed?.path, '/en/fixes', 'client navigation page_view');
  assert.equal(routed?.metadata?.surface, 'route');

  // Withdrawing analytics consent stops the visitor id from being stored or sent.
  await page.evaluate(() => window.__pixel?.setConsent({ analytics: false }));
  await page.evaluate(() => window.__pixel?.track('page_view', { surface: 'consent-check' }));
  await page.waitForTimeout(400);
  const withdrawn = (await sent(page)).find((payload) => payload.event === 'page_view' && payload.metadata?.surface === 'consent-check');
  assert.equal(withdrawn?.visitor, null, 'no visitor id without analytics consent');
  const storedConsent = await page.evaluate(() => window.localStorage.getItem('px_consent'));
  assert.deepEqual(JSON.parse(storedConsent ?? '{}'), { analytics: false, advertising: false, marketing: false });

  // A returning browser is counted as a revisit, still without any personal identifier.
  const revisitContext = await browser.newContext();
  await revisitContext.addInitScript(beaconCapture);
  await revisitContext.addInitScript(() => window.localStorage.setItem('px_vid', 'pxv_0123456789abcdef0123456789abcdef'));
  const revisitPage = await revisitContext.newPage();
  watch(revisitPage);
  fetchBodies.length = 0;
  await revisitPage.goto(`${base}/ko`, { waitUntil: 'networkidle' });
  await revisitPage.waitForTimeout(300);
  const revisitView = (await sent(revisitPage)).find((payload) => payload.event === 'page_view');
  assert.equal(revisitView?.returning, true, 'returning browser flagged');
  assert.equal(revisitView?.visitor, 'pxv_0123456789abcdef0123456789abcdef');
  await revisitContext.close();

  assert.deepEqual(errors, [], 'no runtime/console errors with pixel slots unset');
  await context.close();
} finally {
  await browser.close();
}
console.log(`Pixel QA PASS: ${pixelEvents.length} events, fail-closed collector, PII stripped, no external ids → no scripts, window.__pixel, revisit, consent withdrawal.`);
