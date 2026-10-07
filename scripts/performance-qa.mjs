import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
const base = process.env.QA_BASE_URL ?? 'http://127.0.0.1:3009';
const dictionaries = JSON.parse(readFileSync('lib/translations.json', 'utf8'));
const records = [];
for (const [locale, dictionary] of Object.entries(dictionaries)) {
  const response = await fetch(`${base}/${locale}`); assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(html.includes(dictionary.seoDescription), `${locale}: current dictionary metadata`);
  for (const [other, messages] of Object.entries(dictionaries)) if (other !== locale) assert.ok(!html.includes(messages.seoDescription), `${locale}: other dictionary leaked: ${other}`);
  const scripts = [...new Set([...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((match) => match[1]))];
  let bytes = 0, compressed = 0;
  for (const path of scripts) {
    const asset = await fetch(new URL(path, base)); assert.equal(asset.status, 200);
    const data = Buffer.from(await asset.arrayBuffer()); bytes += data.length; compressed += gzipSync(data).length;
    for (const [other, messages] of Object.entries(dictionaries)) assert.ok(!data.toString().includes(messages.seoDescription), `dictionary embedded in client JS: ${other}`);
  }
  assert.ok(!/<link[^>]+(?:as="font"|href="[^"]+\.(?:woff2?|ttf))/.test(html), 'unexpected downloaded font');
  assert.ok(compressed < 250000, `${locale}: client gzip budget`);
  records.push({ locale, clientBytes: bytes, clientGzipBytes: compressed, externalFonts: 0 });
}
mkdirSync('/tmp/fix-world-auto-qa', { recursive: true });
writeFileSync('/tmp/fix-world-auto-qa/performance.json', JSON.stringify(records, null, 2));
console.log('Performance QA PASS: only selected dictionary payload; no translation dictionaries in client JS; no external fonts; sizes:', records[0]);
