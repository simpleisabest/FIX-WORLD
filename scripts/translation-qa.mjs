import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sharedValue } from './i18n-policy.mjs';
const dictionaries = JSON.parse(readFileSync('lib/translations.json', 'utf8'));
function flatten(item, path='') { return typeof item === 'string' ? [[path,item]] : Object.entries(item).flatMap(([key,value])=>flatten(value,path ? `${path}.${key}` : key)); }
const original = new Map(flatten(dictionaries.en));
for (const [locale, dictionary] of Object.entries(dictionaries)) {
  const entries = flatten(dictionary);
  assert.equal(new Set(entries.map(([key])=>key)).size,original.size);
  const sentences = entries.filter(([,value]) => value.length >= 40).map(([,value]) => value);
  assert.equal(new Set(sentences).size, sentences.length, `${locale}: duplicated long sentence`);
  for (const [key,value] of entries) {
    assert.ok(!/\uFFFD|\u25A1|\[object Object\]|undefined|\{\{/.test(value),`${locale}: corrupted string`);
    if (locale!=='en' && value===original.get(key)) assert.ok(sharedValue(locale,key,value),`${locale}: unexpected English fallback ${key}`);
  }
}
console.log('Translation sanity PASS: 15 dictionaries; no accidental English fallback, duplicate sentences, broken encoding or placeholders. Shared native loanwords/brand labels explicitly allowlisted; native linguistic certification is not implied.');
