export const localeInfo = {
  en: { name: "English", direction: "ltr", og: "en_US" },
  ko: { name: "한국어", direction: "ltr", og: "ko_KR" },
  ja: { name: "日本語", direction: "ltr", og: "ja_JP" },
  es: { name: "Español", direction: "ltr", og: "es_ES" },
  pt: { name: "Português", direction: "ltr", og: "pt_BR" },
  de: { name: "Deutsch", direction: "ltr", og: "de_DE" },
  fr: { name: "Français", direction: "ltr", og: "fr_FR" },
  "zh-CN": { name: "简体中文", direction: "ltr", og: "zh_CN" },
  "zh-TW": { name: "繁體中文", direction: "ltr", og: "zh_TW" },
  hi: { name: "हिन्दी", direction: "ltr", og: "hi_IN" },
  id: { name: "Bahasa Indonesia", direction: "ltr", og: "id_ID" },
  it: { name: "Italiano", direction: "ltr", og: "it_IT" },
  vi: { name: "Tiếng Việt", direction: "ltr", og: "vi_VN" },
  ar: { name: "العربية", direction: "rtl", og: "ar_AR" },
  ru: { name: "Русский", direction: "ltr", og: "ru_RU" },
} as const;

export type Locale = keyof typeof localeInfo;

/**
 * Standard Unicode flag emoji per locale: the country and the language match
 * one to one, and no SVG or image conversion is used.
 */
export const localeFlags: Record<Locale, string> = {
  en: "🇺🇸", ko: "🇰🇷", ja: "🇯🇵", es: "🇪🇸", pt: "🇵🇹", de: "🇩🇪", fr: "🇫🇷",
  "zh-CN": "🇨🇳", "zh-TW": "🇹🇼", hi: "🇮🇳", id: "🇮🇩", it: "🇮🇹", vi: "🇻🇳",
  ar: "🇸🇦", ru: "🇷🇺",
};
export type ImplementedLocale = Locale;
export const locales = Object.keys(localeInfo) as Locale[];
export const implementedLocales = locales;
export const defaultLocale: Locale = "en";
export const siteUrl = "https://fixworld.app";
export const languageAlternates = Object.fromEntries([
  ...locales.map((locale) => [locale, `/${locale}`]),
  ["x-default", `/${defaultLocale}`],
]);
/**
 * 같은 하위 경로(예: privacy)의 로케일별 주소표. canonical·hreflang을 만들 때 쓴다.
 * 언어 선택기는 홈(`/{locale}`)으로 가고, 문서는 자기 언어 주소로 간다.
 */
export function localePathAlternates(path: string) {
  return Object.fromEntries([
    ...locales.map((locale) => [locale, `/${locale}/${path}`] as const),
    ["x-default", `/${defaultLocale}/${path}`] as const,
  ]);
}

export function isImplementedLocale(value: string): value is Locale {
  return Object.hasOwn(localeInfo, value);
}
