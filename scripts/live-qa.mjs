import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { chromium } from 'playwright';
const target = process.env.QA_LIVE_URL;
const directory = process.env.QA_ARTIFACT_DIR ?? '/tmp/fix-world-live-qa';
mkdirSync(directory, { recursive: true });
if (!target) { console.error('BLOCKED — LIVE QA REQUIRED: set QA_LIVE_URL to the confirmed deployed URL'); process.exit(2); }
const url = new URL(target);
if (url.protocol !== 'https:') throw new Error('Live QA requires HTTPS');
// Browser navigation follows the inherited managed HTTP proxy policy.
const browser = await chromium.launch({ ...(existsSync('/usr/bin/chromium') ? { executablePath:'/usr/bin/chromium' } : {}), headless: true, ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {}) });
try {
  const page = await browser.newPage();
  const response = await page.goto(url.href, { waitUntil: 'networkidle', timeout: 30000 });
  if (!response || response.status() >= 400) throw new Error(`HTTP ${response?.status()}`);
} catch (error) {
  const blocked = /ERR_TUNNEL_CONNECTION_FAILED|ERR_PROXY|ERR_NAME_NOT_RESOLVED|HTTP 401|HTTP 403/.test(error.message);
  const result = { status: blocked ? 'BLOCKED' : 'FAIL', target: url.origin, reason: error.message, gate: blocked ? 'BLOCKED — LIVE QA REQUIRED' : 'LIVE QA = FAIL' };
  writeFileSync(`${directory}/live-result.json`, JSON.stringify(result, null, 2));
  console.error(result.gate, result.reason);
  await browser.close(); process.exit(result.status === 'BLOCKED' ? 2 : 1);
}
await browser.close();
// Reuse the full locale/viewport/functional/SEO/accessibility suite on the live site.
const { spawnSync } = await import('node:child_process');
for (const script of ['scripts/language-leakage-qa.mjs', 'scripts/browser-qa.mjs', 'scripts/customer-copy-qa.mjs', 'scripts/universal-browser-qa.mjs', 'scripts/language-switch-qa.mjs', 'scripts/logo-qa.mjs', 'scripts/favicon-qa.mjs']) {
  const result = spawnSync(process.execPath, [script], { stdio: 'inherit', env: { ...process.env, QA_BASE_URL: url.origin, QA_ARTIFACT_DIR: directory, QA_BROWSER_PROXY: process.env.HTTPS_PROXY ?? '' } });
  if (result.status !== 0) { writeFileSync(`${directory}/live-result.json`, JSON.stringify({ status: 'FAIL', script, target: url.origin })); process.exit(1); }
}
writeFileSync(`${directory}/live-result.json`, JSON.stringify({ status: 'PASS', target: url.origin }));
