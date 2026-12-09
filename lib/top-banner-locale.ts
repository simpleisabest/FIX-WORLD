/**
 * 상단 배너를 띄울 화면 언어.
 *
 * 비자이토 중앙 배너는 한국어·영어 문구만 제공한다. 그 밖의 언어 화면에
 * 영어 배너를 얹으면 그 사이트의 언어 QA(한국어/영어 누수)에 걸리므로,
 * 두 언어에서만 띄우고 나머지는 아예 그리지 않는다.
 */
const bannerLocales = new Set(["ko", "en"]);

export function bannerLocaleFor(locale: string): "ko" | "en" | null {
  return bannerLocales.has(locale) ? (locale as "ko" | "en") : null;
}
