/**
 * 70개 언어 마스터 레지스트리 (Google Play 상점 번역 지원 언어 기준)
 *
 * - 2026년 Google Play Console 번역 지원 목록은 지역 변형(86개 로케일)을 포함한다.
 *   지역 변형을 언어 단위로 묶으면 70개 언어이며, 이 패키지는 그 70개를 BCP-47로 정의한다.
 * - 중국어는 실사용에서 간체/번체가 UI·SEO를 가르므로 zh-CN·zh-TW 두 로케일로 둔다.
 * - Google Play에만 있고 Google 검색 UI·번역·웹 서비스 수요가 사실상 없는 로만슈어(rm)는 제외한다.
 *   (70 = 71개 고유 언어 - rm + zh 간체/번체 분리)
 *
 * 이 파일은 데이터만 담는다. 사전·SEO·UI는 engine.ts, seo.ts, UniversalLanguagePicker.tsx.
 *
 * 국기: 로케일마다 그 언어를 대표하는 나라의 ISO 3166-1 alpha-2 코드(`country`)를 하나만
 * 적고, 국기 이모지는 그 코드에서 계산한다(`flag`). 국기와 나라가 어긋날 수 없도록
 * 이모지를 손으로 적지 않는다. 여러 나라가 함께 쓰는 언어(영어·스페인어·아랍어·펀자브어 등)는
 * 그 언어의 기원·최대 사용국 하나를 대표로 두고, 화면에는 나라 이름을 함께 보여 준다.
 */

export type Direction = "ltr" | "rtl";

export type Region = "Global" | "Europe" | "Asia-Pacific" | "Middle East" | "Africa";

/** 1 = 글로벌 핵심, 2 = 주요 시장, 3 = 롱테일 */
export type Tier = 1 | 2 | 3;

export interface LocaleDefinition {
  /** BCP-47 코드 (라우트·저장 키·사전 파일명) */
  readonly code: string;
  /** 현지어 자국명 — 언어 선택기에 그대로 노출 */
  readonly nativeName: string;
  /** 영어명 — 검색·정렬·관리 화면용 */
  readonly englishName: string;
  /** 문서 방향 */
  readonly dir: Direction;
  /** <link rel="alternate" hreflang> 값. 기본은 코드와 같고 필요하면 로케일별로 바꾼다. */
  readonly hreflang: string;
  /** 지역 그룹 */
  readonly region: Region;
  /** 인기 그룹 */
  readonly tier: Tier;
  /** 이 언어를 대표하는 나라의 ISO 3166-1 alpha-2 코드 */
  readonly country: string;
  /** 그 나라의 영어 이름 — 국기 옆에 함께 보여 주어 오해를 막는다 */
  readonly countryName: string;
  /** `country`에서 계산한 국기 이모지 (예: US → 🇺🇸) */
  readonly flag: string;
}

/**
 * ISO 3166-1 alpha-2 국가 코드를 국기 이모지로 바꾼다.
 * 국기는 두 개의 지역 표시 문자(regional indicator)로 만들어지므로 코드와 1:1로 대응한다.
 */
export function flagEmoji(country: string): string {
  if (!/^[A-Z]{2}$/.test(country)) return "";
  return String.fromCodePoint(...[...country].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));
}

type LocaleData = Omit<LocaleDefinition, "flag">;

const LOCALE_DATA: readonly LocaleData[] = [
  // ── 인기 그룹 1: 글로벌 핵심 ──────────────────────────────
  { code: "en", nativeName: "English", englishName: "English", dir: "ltr", hreflang: "en", region: "Global", tier: 1, country: "US", countryName: "United States" },
  { code: "zh-CN", nativeName: "简体中文", englishName: "Chinese (Simplified)", dir: "ltr", hreflang: "zh-CN", region: "Asia-Pacific", tier: 1, country: "CN", countryName: "China" },
  { code: "es", nativeName: "Español", englishName: "Spanish", dir: "ltr", hreflang: "es", region: "Global", tier: 1, country: "ES", countryName: "Spain" },
  { code: "hi", nativeName: "हिन्दी", englishName: "Hindi", dir: "ltr", hreflang: "hi", region: "Asia-Pacific", tier: 1, country: "IN", countryName: "India" },
  { code: "ar", nativeName: "العربية", englishName: "Arabic", dir: "rtl", hreflang: "ar", region: "Middle East", tier: 1, country: "SA", countryName: "Saudi Arabia" },
  { code: "pt", nativeName: "Português", englishName: "Portuguese", dir: "ltr", hreflang: "pt", region: "Global", tier: 1, country: "PT", countryName: "Portugal" },
  { code: "ru", nativeName: "Русский", englishName: "Russian", dir: "ltr", hreflang: "ru", region: "Europe", tier: 1, country: "RU", countryName: "Russia" },
  { code: "ja", nativeName: "日本語", englishName: "Japanese", dir: "ltr", hreflang: "ja", region: "Asia-Pacific", tier: 1, country: "JP", countryName: "Japan" },
  { code: "de", nativeName: "Deutsch", englishName: "German", dir: "ltr", hreflang: "de", region: "Europe", tier: 1, country: "DE", countryName: "Germany" },
  { code: "fr", nativeName: "Français", englishName: "French", dir: "ltr", hreflang: "fr", region: "Europe", tier: 1, country: "FR", countryName: "France" },
  { code: "ko", nativeName: "한국어", englishName: "Korean", dir: "ltr", hreflang: "ko", region: "Asia-Pacific", tier: 1, country: "KR", countryName: "South Korea" },
  { code: "id", nativeName: "Bahasa Indonesia", englishName: "Indonesian", dir: "ltr", hreflang: "id", region: "Asia-Pacific", tier: 1, country: "ID", countryName: "Indonesia" },
  { code: "it", nativeName: "Italiano", englishName: "Italian", dir: "ltr", hreflang: "it", region: "Europe", tier: 1, country: "IT", countryName: "Italy" },
  { code: "tr", nativeName: "Türkçe", englishName: "Turkish", dir: "ltr", hreflang: "tr", region: "Europe", tier: 1, country: "TR", countryName: "Türkiye" },
  { code: "vi", nativeName: "Tiếng Việt", englishName: "Vietnamese", dir: "ltr", hreflang: "vi", region: "Asia-Pacific", tier: 1, country: "VN", countryName: "Vietnam" },

  // ── 인기 그룹 2: 주요 시장 ────────────────────────────────
  { code: "zh-TW", nativeName: "繁體中文", englishName: "Chinese (Traditional)", dir: "ltr", hreflang: "zh-TW", region: "Asia-Pacific", tier: 2, country: "TW", countryName: "Taiwan" },
  { code: "th", nativeName: "ไทย", englishName: "Thai", dir: "ltr", hreflang: "th", region: "Asia-Pacific", tier: 2, country: "TH", countryName: "Thailand" },
  { code: "nl", nativeName: "Nederlands", englishName: "Dutch", dir: "ltr", hreflang: "nl", region: "Europe", tier: 2, country: "NL", countryName: "Netherlands" },
  { code: "pl", nativeName: "Polski", englishName: "Polish", dir: "ltr", hreflang: "pl", region: "Europe", tier: 2, country: "PL", countryName: "Poland" },
  { code: "uk", nativeName: "Українська", englishName: "Ukrainian", dir: "ltr", hreflang: "uk", region: "Europe", tier: 2, country: "UA", countryName: "Ukraine" },
  { code: "fa", nativeName: "فارسی", englishName: "Persian", dir: "rtl", hreflang: "fa", region: "Middle East", tier: 2, country: "IR", countryName: "Iran" },
  { code: "he", nativeName: "עברית", englishName: "Hebrew", dir: "rtl", hreflang: "he", region: "Middle East", tier: 2, country: "IL", countryName: "Israel" },
  { code: "ms", nativeName: "Bahasa Melayu", englishName: "Malay", dir: "ltr", hreflang: "ms", region: "Asia-Pacific", tier: 2, country: "MY", countryName: "Malaysia" },
  { code: "fil", nativeName: "Filipino", englishName: "Filipino", dir: "ltr", hreflang: "fil", region: "Asia-Pacific", tier: 2, country: "PH", countryName: "Philippines" },
  { code: "bn", nativeName: "বাংলা", englishName: "Bangla", dir: "ltr", hreflang: "bn", region: "Asia-Pacific", tier: 2, country: "BD", countryName: "Bangladesh" },
  { code: "sw", nativeName: "Kiswahili", englishName: "Swahili", dir: "ltr", hreflang: "sw", region: "Africa", tier: 2, country: "TZ", countryName: "Tanzania" },
  { code: "ur", nativeName: "اردو", englishName: "Urdu", dir: "rtl", hreflang: "ur", region: "Asia-Pacific", tier: 2, country: "PK", countryName: "Pakistan" },

  // ── 인기 그룹 3: 롱테일 ──────────────────────────────────
  { code: "af", nativeName: "Afrikaans", englishName: "Afrikaans", dir: "ltr", hreflang: "af", region: "Africa", tier: 3, country: "ZA", countryName: "South Africa" },
  { code: "sq", nativeName: "Shqip", englishName: "Albanian", dir: "ltr", hreflang: "sq", region: "Europe", tier: 3, country: "AL", countryName: "Albania" },
  { code: "am", nativeName: "አማርኛ", englishName: "Amharic", dir: "ltr", hreflang: "am", region: "Africa", tier: 3, country: "ET", countryName: "Ethiopia" },
  { code: "hy", nativeName: "Հայերեն", englishName: "Armenian", dir: "ltr", hreflang: "hy", region: "Europe", tier: 3, country: "AM", countryName: "Armenia" },
  { code: "az", nativeName: "Azərbaycan dili", englishName: "Azerbaijani", dir: "ltr", hreflang: "az", region: "Asia-Pacific", tier: 3, country: "AZ", countryName: "Azerbaijan" },
  { code: "eu", nativeName: "Euskara", englishName: "Basque", dir: "ltr", hreflang: "eu", region: "Europe", tier: 3, country: "ES", countryName: "Spain" },
  { code: "be", nativeName: "Беларуская", englishName: "Belarusian", dir: "ltr", hreflang: "be", region: "Europe", tier: 3, country: "BY", countryName: "Belarus" },
  { code: "bg", nativeName: "Български", englishName: "Bulgarian", dir: "ltr", hreflang: "bg", region: "Europe", tier: 3, country: "BG", countryName: "Bulgaria" },
  { code: "my", nativeName: "မြန်မာ", englishName: "Burmese", dir: "ltr", hreflang: "my", region: "Asia-Pacific", tier: 3, country: "MM", countryName: "Myanmar" },
  { code: "ca", nativeName: "Català", englishName: "Catalan", dir: "ltr", hreflang: "ca", region: "Europe", tier: 3, country: "AD", countryName: "Andorra" },
  { code: "hr", nativeName: "Hrvatski", englishName: "Croatian", dir: "ltr", hreflang: "hr", region: "Europe", tier: 3, country: "HR", countryName: "Croatia" },
  { code: "cs", nativeName: "Čeština", englishName: "Czech", dir: "ltr", hreflang: "cs", region: "Europe", tier: 3, country: "CZ", countryName: "Czechia" },
  { code: "da", nativeName: "Dansk", englishName: "Danish", dir: "ltr", hreflang: "da", region: "Europe", tier: 3, country: "DK", countryName: "Denmark" },
  { code: "et", nativeName: "Eesti", englishName: "Estonian", dir: "ltr", hreflang: "et", region: "Europe", tier: 3, country: "EE", countryName: "Estonia" },
  { code: "fi", nativeName: "Suomi", englishName: "Finnish", dir: "ltr", hreflang: "fi", region: "Europe", tier: 3, country: "FI", countryName: "Finland" },
  { code: "gl", nativeName: "Galego", englishName: "Galician", dir: "ltr", hreflang: "gl", region: "Europe", tier: 3, country: "ES", countryName: "Spain" },
  { code: "ka", nativeName: "ქართული", englishName: "Georgian", dir: "ltr", hreflang: "ka", region: "Europe", tier: 3, country: "GE", countryName: "Georgia" },
  { code: "el", nativeName: "Ελληνικά", englishName: "Greek", dir: "ltr", hreflang: "el", region: "Europe", tier: 3, country: "GR", countryName: "Greece" },
  { code: "gu", nativeName: "ગુજરાતી", englishName: "Gujarati", dir: "ltr", hreflang: "gu", region: "Asia-Pacific", tier: 3, country: "IN", countryName: "India" },
  { code: "hu", nativeName: "Magyar", englishName: "Hungarian", dir: "ltr", hreflang: "hu", region: "Europe", tier: 3, country: "HU", countryName: "Hungary" },
  { code: "is", nativeName: "Íslenska", englishName: "Icelandic", dir: "ltr", hreflang: "is", region: "Europe", tier: 3, country: "IS", countryName: "Iceland" },
  { code: "kn", nativeName: "ಕನ್ನಡ", englishName: "Kannada", dir: "ltr", hreflang: "kn", region: "Asia-Pacific", tier: 3, country: "IN", countryName: "India" },
  { code: "kk", nativeName: "Қазақ тілі", englishName: "Kazakh", dir: "ltr", hreflang: "kk", region: "Asia-Pacific", tier: 3, country: "KZ", countryName: "Kazakhstan" },
  { code: "km", nativeName: "ខ្មែរ", englishName: "Khmer", dir: "ltr", hreflang: "km", region: "Asia-Pacific", tier: 3, country: "KH", countryName: "Cambodia" },
  { code: "ky", nativeName: "Кыргызча", englishName: "Kyrgyz", dir: "ltr", hreflang: "ky", region: "Asia-Pacific", tier: 3, country: "KG", countryName: "Kyrgyzstan" },
  { code: "lo", nativeName: "ລາວ", englishName: "Lao", dir: "ltr", hreflang: "lo", region: "Asia-Pacific", tier: 3, country: "LA", countryName: "Laos" },
  { code: "lv", nativeName: "Latviešu", englishName: "Latvian", dir: "ltr", hreflang: "lv", region: "Europe", tier: 3, country: "LV", countryName: "Latvia" },
  { code: "lt", nativeName: "Lietuvių", englishName: "Lithuanian", dir: "ltr", hreflang: "lt", region: "Europe", tier: 3, country: "LT", countryName: "Lithuania" },
  { code: "mk", nativeName: "Македонски", englishName: "Macedonian", dir: "ltr", hreflang: "mk", region: "Europe", tier: 3, country: "MK", countryName: "North Macedonia" },
  { code: "ml", nativeName: "മലയാളം", englishName: "Malayalam", dir: "ltr", hreflang: "ml", region: "Asia-Pacific", tier: 3, country: "IN", countryName: "India" },
  { code: "mr", nativeName: "मराठी", englishName: "Marathi", dir: "ltr", hreflang: "mr", region: "Asia-Pacific", tier: 3, country: "IN", countryName: "India" },
  { code: "mn", nativeName: "Монгол", englishName: "Mongolian", dir: "ltr", hreflang: "mn", region: "Asia-Pacific", tier: 3, country: "MN", countryName: "Mongolia" },
  { code: "ne", nativeName: "नेपाली", englishName: "Nepali", dir: "ltr", hreflang: "ne", region: "Asia-Pacific", tier: 3, country: "NP", countryName: "Nepal" },
  { code: "no", nativeName: "Norsk", englishName: "Norwegian", dir: "ltr", hreflang: "no", region: "Europe", tier: 3, country: "NO", countryName: "Norway" },
  { code: "pa", nativeName: "ਪੰਜਾਬੀ", englishName: "Punjabi", dir: "ltr", hreflang: "pa", region: "Asia-Pacific", tier: 3, country: "IN", countryName: "India" },
  { code: "ro", nativeName: "Română", englishName: "Romanian", dir: "ltr", hreflang: "ro", region: "Europe", tier: 3, country: "RO", countryName: "Romania" },
  { code: "sr", nativeName: "Српски", englishName: "Serbian", dir: "ltr", hreflang: "sr", region: "Europe", tier: 3, country: "RS", countryName: "Serbia" },
  { code: "si", nativeName: "සිංහල", englishName: "Sinhala", dir: "ltr", hreflang: "si", region: "Asia-Pacific", tier: 3, country: "LK", countryName: "Sri Lanka" },
  { code: "sk", nativeName: "Slovenčina", englishName: "Slovak", dir: "ltr", hreflang: "sk", region: "Europe", tier: 3, country: "SK", countryName: "Slovakia" },
  { code: "sl", nativeName: "Slovenščina", englishName: "Slovenian", dir: "ltr", hreflang: "sl", region: "Europe", tier: 3, country: "SI", countryName: "Slovenia" },
  { code: "sv", nativeName: "Svenska", englishName: "Swedish", dir: "ltr", hreflang: "sv", region: "Europe", tier: 3, country: "SE", countryName: "Sweden" },
  { code: "ta", nativeName: "தமிழ்", englishName: "Tamil", dir: "ltr", hreflang: "ta", region: "Asia-Pacific", tier: 3, country: "IN", countryName: "India" },
  { code: "te", nativeName: "తెలుగు", englishName: "Telugu", dir: "ltr", hreflang: "te", region: "Asia-Pacific", tier: 3, country: "IN", countryName: "India" },
];

/** 국기를 코드에서 계산해 붙인 완성 레지스트리 (70개). */
export const LOCALES: readonly LocaleDefinition[] = LOCALE_DATA.map((locale) => ({
  ...locale,
  flag: flagEmoji(locale.country),
}));

/** 계약된 언어 수 — 테스트가 이 값과 실제 레지스트리 길이를 함께 검증한다. */
export const LOCALE_COUNT = 70;

export const DEFAULT_LOCALE = "en";

export const RTL_LOCALES: readonly string[] = ["ar", "fa", "he", "ur"];

const BY_CODE = new Map(LOCALES.map((locale) => [locale.code.toLowerCase(), locale]));
const BY_BASE = new Map<string, LocaleDefinition[]>();
for (const locale of LOCALES) {
  const base = locale.code.split("-")[0]!.toLowerCase();
  const list = BY_BASE.get(base) ?? [];
  list.push(locale);
  BY_BASE.set(base, list);
}

/** 코드·대소문자·지역 변형을 허용해 등록된 로케일을 찾는다. */
export function getLocale(code: string): LocaleDefinition | undefined {
  const normalized = normalizeLocale(code);
  return normalized ? BY_CODE.get(normalized.toLowerCase()) : undefined;
}

export function isRtl(code: string): boolean {
  const locale = getLocale(code);
  return locale ? locale.dir === "rtl" : RTL_LOCALES.includes(code.toLowerCase());
}

export function directionOf(code: string): Direction {
  return isRtl(code) ? "rtl" : "ltr";
}

const LANGUAGE_TAG = /^[A-Za-z]{2,8}(?:-[A-Za-z0-9]{1,8})*$/;

/** 별칭·지역 변형을 70개 로케일 중 하나로 정규화한다. 지원 밖이면 null. */
export function normalizeLocale(input: string): string | null {
  const value = input.trim();
  if (!value || value.length > 35 || !LANGUAGE_TAG.test(value)) return null;

  let canonical: string;
  try {
    canonical = Intl.getCanonicalLocales(value)[0] ?? value;
  } catch {
    return null;
  }

  const exact = BY_CODE.get(canonical.toLowerCase());
  if (exact) return exact.code;

  const [base = "", ...subtags] = canonical.split("-");
  const lowerBase = base.toLowerCase();
  const hasScript = (script: string) => subtags.some((tag) => tag.toLowerCase() === script);
  const hasRegion = (region: string) => subtags.some((tag) => tag.toUpperCase() === region);

  // 중국어: 번체 스크립트/지역은 zh-TW, 그 외는 zh-CN
  if (lowerBase === "zh") {
    return hasScript("hant") || hasRegion("TW") || hasRegion("HK") || hasRegion("MO") ? "zh-TW" : "zh-CN";
  }

  // 노르웨이어 Bokmål/Nynorsk, 타갈로그어는 등록 로케일로 흡수
  const aliases: Record<string, string> = { nb: "no", nn: "no", tl: "fil" };
  const alias = aliases[lowerBase];
  if (alias) return alias;

  const candidates = BY_BASE.get(lowerBase);
  if (candidates?.length === 1) return candidates[0]!.code;
  if (candidates?.length && hasRegion("TW")) {
    const regional = candidates.find((candidate) => candidate.code.endsWith("-TW"));
    if (regional) return regional.code;
  }
  return null;
}

export interface AcceptLanguageEntry {
  readonly locale: string;
  readonly quality: number;
}

/** Accept-Language 헤더를 q 순서대로 파싱한다(지원 여부는 matchLocale에서 판단). */
export function parseAcceptLanguage(header: string): AcceptLanguageEntry[] {
  if (!header || header.length > 4096) return [];
  return header
    .split(",")
    .map((entry, order) => {
      const [tag = "", ...parameters] = entry.trim().split(";");
      const q = parameters.find((parameter) => parameter.trim().startsWith("q="));
      const quality = q ? Number(q.trim().slice(2)) : 1;
      return { tag: tag.trim(), quality, order };
    })
    .filter((entry) => entry.tag && Number.isFinite(entry.quality) && entry.quality > 0 && entry.quality <= 1)
    .sort((a, b) => b.quality - a.quality || a.order - b.order)
    .flatMap((entry): AcceptLanguageEntry[] => {
      const locale = normalizeLocale(entry.tag);
      return locale ? [{ locale, quality: entry.quality }] : [];
    });
}

/** 브라우저 언어 목록/헤더에서 첫 지원 로케일을 고른다. */
export function matchLocale(signals: string | readonly string[]): string | null {
  if (typeof signals !== "string") {
    for (const value of signals) {
      const locale = normalizeLocale(value);
      if (locale) return locale;
    }
    return null;
  }
  return parseAcceptLanguage(signals)[0]?.locale ?? normalizeLocale(signals);
}

const SEARCH_FOLD = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();

/** 자국명·영어명·코드로 70개 언어를 검색한다. */
export function searchLocales(query: string, locales: readonly LocaleDefinition[] = LOCALES): LocaleDefinition[] {
  const needle = SEARCH_FOLD(query.trim());
  if (!needle) return [...locales].sort((a, b) => a.tier - b.tier || a.englishName.localeCompare(b.englishName, "en"));

  const scored: Array<{ locale: LocaleDefinition; score: number }> = [];
  for (const locale of locales) {
    const fields = [locale.code, locale.nativeName, locale.englishName].map(SEARCH_FOLD);
    let score = Number.POSITIVE_INFINITY;
    fields.forEach((field, index) => {
      if (field === needle) score = Math.min(score, index);
      else if (field.startsWith(needle)) score = Math.min(score, 3 + index);
      else if (field.includes(needle)) score = Math.min(score, 6 + index);
    });
    if (Number.isFinite(score)) scored.push({ locale, score });
  }
  return scored
    .sort((a, b) => a.score - b.score || a.locale.tier - b.locale.tier || a.locale.englishName.localeCompare(b.locale.englishName, "en"))
    .map((entry) => entry.locale);
}

export function localesByTier(tier: Tier): LocaleDefinition[] {
  return LOCALES.filter((locale) => locale.tier === tier);
}

export function localesByRegion(region: Region): LocaleDefinition[] {
  return LOCALES.filter((locale) => locale.region === region);
}

/** <html lang dir> 값. 라우트 로케일이 지원 밖이어도 안전한 기본값을 준다. */
export function htmlLang(code: string): { lang: string; dir: Direction } {
  const locale = getLocale(code);
  return locale ? { lang: locale.code, dir: locale.dir } : { lang: code || DEFAULT_LOCALE, dir: "ltr" };
}
