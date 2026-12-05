import { normalizeLocale as normalizeRegistryLocale } from 'global-i18n-70/locales';
import { isImplementedLocale, type Locale } from '../i18n';
import { languageCatalog, languageEntry } from './registry';

export { languageCatalog };
export type { LanguageEntry } from './registry';

export function normalizeLanguage(value: string): string | null {
  if (value.length > 63 || !/^[A-Za-z]{2,8}(?:-[A-Za-z0-9]{1,8})*$/.test(value)) return null;
  try { return Intl.getCanonicalLocales(value)[0] ?? null; } catch { return null; }
}
export function coreLanguage(value: string): Locale | null {
  const code = normalizeLanguage(value);
  if (!code) return null;
  if (isImplementedLocale(code)) return code;
  // 70개 언어 엔진의 정규화 규칙을 따른다(en-US→en, zh-Hant→zh-TW, nb→no, tl→fil).
  const registry = normalizeRegistryLocale(code);
  if (registry && isImplementedLocale(registry)) return registry;
  const language = code.split('-')[0];
  if (language === 'zh') return /(?:TW|HK|MO|Hant)/.test(code) ? 'zh-TW' : 'zh-CN';
  return isImplementedLocale(language) ? language : null;
}
export function languageDirection(code: string): 'ltr' | 'rtl' {
  const normalized = normalizeLanguage(code);
  if (!normalized) return 'ltr';
  if (/-(Arab|Hebr)(?:-|$)/.test(normalized)) return 'rtl';
  if (/-(Latn|Cyrl)(?:-|$)/.test(normalized)) return 'ltr';
  const entry = languageEntry(normalized);
  if (entry) return entry.direction;
  return ['ar','he','fa','ur','ps','dv','yi'].includes(normalized.split('-')[0]) ? 'rtl' : 'ltr';
}
// Fixed native/English labels from the shared registry avoid server/browser ICU differences.
export function searchLanguages(query: string) {
  const normalized = query.normalize('NFKC').toLocaleLowerCase('en').trim();
  return languageCatalog.filter(({ code, englishName, nativeName }) => [code, englishName, nativeName].some((name) => name.normalize('NFKC').toLocaleLowerCase('en').includes(normalized)));
}
export const preferenceKey = 'fix-world.language-preference.v1';
export function readLanguagePreference(storage: Pick<Storage, 'getItem'>): string | null {
  try { return normalizeLanguage(storage.getItem(preferenceKey) ?? ''); } catch { return null; }
}
export function saveLanguagePreference(storage: Pick<Storage, 'setItem'>, language: string): boolean {
  const code = normalizeLanguage(language);
  if (!code) return false;
  try { storage.setItem(preferenceKey, code); return true; } catch { return false; }
}
export function parseAcceptLanguage(header: string): string[] {
  if (header.length > 4096) return [];
  return header.split(',').map((entry, order) => {
    const [code, ...parameters] = entry.trim().split(';');
    const qParameter = parameters.find((parameter) => parameter.trim().startsWith('q='));
    const quality = qParameter ? Number(qParameter.trim().slice(2)) : 1;
    return { code: normalizeLanguage(code), quality, order };
  }).filter((entry) => entry.code && Number.isFinite(entry.quality) && entry.quality > 0 && entry.quality <= 1).sort((a,b) => b.quality-a.quality || a.order-b.order).map((entry) => entry.code as string);
}
export function detectLanguage(signals: { manual?: string | null; currentLocale: Locale; browserLanguages?: readonly string[]; acceptLanguage?: string }) {
  const browser = (signals.browserLanguages ?? []).map(normalizeLanguage).find(Boolean) ?? null;
  const accept = parseAcceptLanguage(signals.acceptLanguage ?? '')[0] ?? null;
  const manual = normalizeLanguage(signals.manual ?? '');
  return { preferred: manual ?? signals.currentLocale, source: manual ? 'manual' : 'current-locale', suggestion: manual ? null : browser ?? accept } as const;
}
