export const locales = [
  "en",
  "ko",
  "ja",
  "es",
  "pt",
  "de",
  "fr",
  "zh-Hans",
  "zh-Hant",
  "hi",
  "id",
  "it",
  "vi",
] as const;

export type Locale = (typeof locales)[number];
export type ImplementedLocale = Extract<Locale, "en" | "ko">;

export const implementedLocales = ["en", "ko"] as const;

export function isImplementedLocale(value: string): value is ImplementedLocale {
  return implementedLocales.includes(value as ImplementedLocale);
}
