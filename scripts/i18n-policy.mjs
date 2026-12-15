import { readFileSync, readdirSync } from 'node:fs';
import ts from 'typescript';
import { LOCALES } from '../packages/global-i18n-70/src/locales.ts';

export const dictionaries = JSON.parse(readFileSync('lib/translations.json', 'utf8'));
export function flatten(value, path = '') {
  return typeof value === 'string' ? [[path, value]] : Object.entries(value).flatMap(([key, item]) => flatten(item, path ? `${path}.${key}` : key));
}
export const dictionaryMaps = Object.fromEntries(Object.entries(dictionaries).map(([locale, value]) => [locale, new Map(flatten(value))]));
function objectConstant(file, name) {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  let result;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(source) === name) {
      let value = node.initializer;
      while (ts.isAsExpression(value)) value = value.expression;
      result = value;
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  return result;
}
const registry = objectConstant('lib/i18n.ts', 'localeInfo');
export const localeInfo = Object.fromEntries(registry.properties.map(property => [property.name.text, Object.fromEntries(property.initializer.properties.map(field => [field.name.text, field.initializer.text]))]));
export const locales = Object.keys(localeInfo);
// 15개 핵심 로케일의 국기 표 — 70개 엔진 레지스트리와 같은 국기를 쓰는지 QA가 비교한다.
const flagRegistry = objectConstant('lib/i18n.ts', 'localeFlags');
export const localeFlags = Object.fromEntries(flagRegistry.properties.map(property => [property.name.text, property.initializer.text]));
const brand = objectConstant('lib/brand-config.ts', 'brandConfig');
export const contactEmail = brand.properties.find(property => property.name.text === 'contactEmail').initializer.text;
// The 70-language list comes from the shared engine itself (Node 24 strips the types),
// so a hand-edited copy cannot drift from packages/global-i18n-70.
// 국기·나라 이름도 같은 레지스트리에서 온 참조 데이터다(화면 문구가 아니라 데이터).
export const catalogue = LOCALES.map(({ code, nativeName, englishName, dir, countryName, flag }) => ({ code, nativeName, englishName, direction: dir, countryName, flag }));
export const approvedShared = JSON.parse(readFileSync('scripts/i18n-shared-values.json', 'utf8'));
export const normalize = value => value.replace(/\s+/gu, ' ').trim();
export const developerTerminology = /\b(?:frontend|front[- ]end|backend|back[- ]end|MVP|preview|production|placeholder|mock|translation provider|evidence pipeline)\b|미리보기|프런트엔드|프론트엔드|백엔드|플레이스홀더|프로덕션|プレビュー|フロントエンド|バックエンド|vista previa|prévia|Vorschau|aperçu|预览|預覽|前端|后端|後端|पूर्वावलोकन|फ्रंटएंड|pratinjau|anteprima|bản xem trước|معاينة|الواجهة الأمامية|предпросмотр|предварительный просмотр|фронтенд|бэкенд/iu;
export const scripts = {
  Hangul: /\p{Script=Hangul}/u, Han: /\p{Script=Han}/u,
  Hiragana: /\p{Script=Hiragana}/u, Katakana: /\p{Script=Katakana}/u,
  Devanagari: /\p{Script=Devanagari}/u, Arabic: /\p{Script=Arabic}/u,
  Cyrillic: /\p{Script=Cyrillic}/u, Thai: /\p{Script=Thai}/u,
  Hebrew: /\p{Script=Hebrew}/u, Bengali: /\p{Script=Bengali}/u,
};
const permittedScripts = {
  en: [], ko: ['Hangul', 'Han'], ja: ['Han', 'Hiragana', 'Katakana'],
  es: [], pt: [], de: [], fr: [], 'zh-CN': ['Han'], 'zh-TW': ['Han'],
  hi: ['Devanagari'], id: [], it: [], vi: [], ar: ['Arabic'], ru: ['Cyrillic'],
};
// Exact brands/standards/code patterns, never arbitrary UI sentences or containers.
// The three paid services shown in the operator CTA are brand names, so they are
// identical in every locale and must not read as English leakage.
export const identifiers = ['FIX WORLD', 'FIX WORLD™', 'BEFORE YOU FIX™', 'MACHINE PASSPORT™', '24/7 RADAR', 'BIZAITO', 'dbtalk', 'BACKLINK-SIGNAL', 'HTTP', 'HTTPS', 'DNS', 'TLS', 'SMTP', 'USB', 'Wi-Fi', 'Bluetooth', 'API', 'URL', 'Error Code', 'Model Number', 'Protocol'];

export function isIdentifier(value) {
  return identifiers.includes(value) || value === contactEmail || /^(?:[A-Z]\d{4}|ERR_[A-Z_\d]+|HTTP\/\d(?:\.\d)?|https?:\/\/[^\s]+|[A-Za-z]{2,8}(?:-[A-Za-z0-9]{1,8})+)$/.test(value);
}
export function sharedValue(locale, key, value) {
  return approvedShared.some(item => item.key === key && item.value === value && item.locales.includes(locale));
}
export function scriptIssue(locale, text) {
  const permitted = permittedScripts[locale];
  if (!permitted) return 'MISSING_SCRIPT_POLICY';
  for (const [name, regex] of Object.entries(scripts)) if (!permitted.includes(name) && regex.test(text)) return name === 'Hangul' ? 'KOREAN_LEAKAGE' : `FOREIGN_SCRIPT_${name.toUpperCase()}`;
  return null;
}
export function valueIssue(locale, key, text) {
  if (!text.trim()) return 'MISSING_TRANSLATION';
  if (/\uFFFD|\u25A1|\[object Object\]|undefined|\{\{|\bTODO\b|\bTRANSLATE\b/u.test(text)) return 'ENCODING_OR_PLACEHOLDER';
  const script = scriptIssue(locale, text); if (script) return script;
  if (developerTerminology.test(text) && !isIdentifier(text)) return 'DEVELOPER_TERMINOLOGY';
  if (locale !== 'en' && [...dictionaryMaps.en.values()].includes(text) && !sharedValue(locale, key, text) && !isIdentifier(text)) return 'FALLBACK_LEAK';
  for (const [other, dictionary] of Object.entries(dictionaryMaps)) if (other !== locale && text === dictionary.get(key) && !sharedValue(locale, key, text) && !isIdentifier(text)) return 'WRONG_TRANSLATION_VALUE';
  return null;
}
export function validateValues(input = dictionaries) {
  const findings = [];
  if (JSON.stringify(Object.keys(input).sort()) !== JSON.stringify([...locales].sort())) findings.push({ cause: 'MISSING_TRANSLATION', detail: 'registry/dictionary locale mismatch' });
  const expected = [...dictionaryMaps.en.keys()].sort();
  for (const [locale, dictionary] of Object.entries(input)) {
    const entries = flatten(dictionary);
    if (JSON.stringify(entries.map(([key]) => key).sort()) !== JSON.stringify(expected)) findings.push({ locale, cause: 'MISSING_TRANSLATION', detail: 'key/schema mismatch' });
    for (const [key, text] of entries) {
      const cause = valueIssue(locale, key, text);
      if (cause) findings.push({ locale, key, text, cause });
    }
  }
  return findings;
}
function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(item => item.isDirectory() ? files(`${directory}/${item.name}`) : /\.(?:[cm]?[jt]sx?)$/.test(item.name) ? [`${directory}/${item.name}`] : []);
}
export function sourceAudit() {
  const findings = [];
  // The /blog guide pages are Korean-only editorial pages outside the locale registry.
  // Their rendered coverage lives in scripts/blog-qa.mjs, which runs against a built server.
  const coveredPages = new Set(['app/(root)/page.tsx', 'app/[locale]/page.tsx', 'app/[locale]/fixes/page.tsx', 'app/[locale]/fixes/[slug]/page.tsx', 'app/[locale]/radar/page.tsx', 'app/(blog)/blog/page.tsx', 'app/(blog)/blog/[slug]/page.tsx', 'app/(blog)/blog/category/[slug]/page.tsx',
  // 2026-12-15: 법적 문서는 본문을 lib/legal-docs.ts 데이터로만 그린다. 화면 문구 게이트는
  // 그 데이터 파일을 검사하고, 두 표준 경로(/(root)/privacy·terms)는 언어별 문서로 넘기는 페이지만 있다.
  'app/[locale]/privacy/page.tsx', 'app/[locale]/terms/page.tsx', 'app/(root)/privacy/page.tsx', 'app/(root)/terms/page.tsx']);
  for (const file of [...files('app'), ...files('components'), ...files('lib')]) {
    if (file.startsWith('app/') && /\/page\.[jt]sx?$/.test(file) && !coveredPages.has(file)) findings.push({file,cause:'MISSING_UI_COVERAGE',detail:'Add a rendered locale scenario before registering this new page.'});
    const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('.tsx') ? ts.ScriptKind.TSX : file.endsWith('.jsx') ? ts.ScriptKind.JSX : /\.[cm]?ts$/.test(file) ? ts.ScriptKind.TS : ts.ScriptKind.JS);
    function record(node, text, context) {
      const value = normalize(text);
      if (!/\p{L}/u.test(value) || isIdentifier(value) || isIdentifier(value.replace(/^[^\p{L}\d]+/gu, '')) || value === '%s | FIX WORLD™') return;
      findings.push({ file, line: source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1, text: value, cause: 'HARD_CODED_STRING', context });
    }
    function literalExpression(node, context) {
      if (!node) return;
      if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) record(node, node.text, context);
      else if (ts.isConditionalExpression(node)) { literalExpression(node.whenTrue, context); literalExpression(node.whenFalse, context); }
      else if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) { literalExpression(node.left, context); literalExpression(node.right, context); }
      else if (ts.isTemplateExpression(node)) { record(node.head, node.head.text, context); for (const span of node.templateSpans) record(span.literal, span.literal.text, context); }
    }
    function visit(node) {
      if (ts.isJsxText(node)) record(node, node.text, 'JSX text');
      if (ts.isJsxExpression(node) && !ts.isJsxAttribute(node.parent)) literalExpression(node.expression, 'JSX expression');
      if (ts.isJsxAttribute(node) && /^(?:aria-label|placeholder|alt|title)$/.test(node.name.getText(source))) {
        if (node.initializer && ts.isStringLiteral(node.initializer)) record(node.initializer, node.initializer.text, 'accessible/UI attribute');
        else if (node.initializer && ts.isJsxExpression(node.initializer)) literalExpression(node.initializer.expression, 'accessible/UI expression');
      }
      if (ts.isCallExpression(node) && /(?:alert|confirm|prompt|toast|notify|setNotice|setMessage|setError)$/.test(node.expression.getText(source))) for (const argument of node.arguments) literalExpression(argument, 'message/notification');
      if (file.startsWith('app/') && ts.isPropertyAssignment(node) && /^(?:title|description|default)$/.test(node.name.getText(source))) literalExpression(node.initializer, 'metadata');
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  return findings;
}
