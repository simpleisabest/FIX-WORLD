import { defaultLocale, isImplementedLocale, locales, type Locale } from "./i18n";

/**
 * 첫 방문의 브라우저 언어(Accept-Language)로 로케일을 고른다.
 * 명시적으로 언어를 고른 방문자는 그 로케일 주소로 바로 가므로 이 판단과 무관하다.
 */
export function preferredLocaleFromAcceptLanguage(header: string | null): Locale {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const quality = Number(params.find((item) => item.trim().startsWith("q="))?.split("=")[1] ?? "1");
      return { tag: tag.trim().toLowerCase(), quality: Number.isFinite(quality) ? quality : 1 };
    })
    .sort((a, b) => b.quality - a.quality);
  for (const { tag } of ranked) {
    const exact = locales.find((locale) => locale.toLowerCase() === tag);
    if (exact) return exact;
    const base = tag.split("-")[0];
    const partial = locales.find((locale) => locale.toLowerCase() === base || locale.toLowerCase().startsWith(`${base}-`));
    if (partial) return partial;
  }
  return defaultLocale;
}

/** 로케일 계산 결과가 구현되지 않은 값이면 기본 로케일로 내린다. */
export function safeLocale(target: string): Locale {
  return isImplementedLocale(target) ? target : defaultLocale;
}
