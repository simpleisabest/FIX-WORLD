import { LOCALE_COUNT, LOCALES } from "global-i18n-70/locales";
import { isImplementedLocale } from "../i18n";

/**
 * 70개 언어 목록은 공통 엔진(packages/global-i18n-70)의 레지스트리 하나에서만 온다.
 * 이 파일은 그 레지스트리에 FIX WORLD의 `core`(완전 번역 15개) 표시만 더한다.
 * 순서는 엔진의 인기 그룹(tier 1 → 3) 순서를 그대로 쓴다. 정렬 비교자(Intl collation)를
 * 쓰지 않으므로 서버/브라우저 ICU 차이로 하이드레이션 결과가 달라지지 않는다.
 */
export type LanguageDirection = "ltr" | "rtl";

export type LanguageEntry = Readonly<{
  /** BCP-47 코드 (라우트·저장 키) */
  code: string;
  /** 현지어 자국명 — 선택기에 그대로 노출 */
  nativeName: string;
  /** 영어명 — 검색용 메타데이터 */
  englishName: string;
  direction: LanguageDirection;
  /** 엔진 인기 그룹 (1 = 핵심) */
  tier: 1 | 2 | 3;
  /** 이 언어를 대표하는 나라의 ISO 3166-1 alpha-2 코드 */
  country: string;
  /** 대표 나라의 영어 이름 — 국기와 함께 보여 오해를 막는다 */
  countryName: string;
  /** 국가 코드에서 계산한 국기 이모지 */
  flag: string;
  /** FIX WORLD가 완전 번역·라우트·SEO를 제공하는 15개 언어인가 */
  core: boolean;
}>;

export const languageCatalog: readonly LanguageEntry[] = LOCALES.map((locale) => ({
  code: locale.code,
  nativeName: locale.nativeName,
  englishName: locale.englishName,
  direction: locale.dir,
  tier: locale.tier,
  country: locale.country,
  countryName: locale.countryName,
  flag: locale.flag,
  core: isImplementedLocale(locale.code),
}));

const entryByCode = new Map(languageCatalog.map((entry) => [entry.code.toLowerCase(), entry]));

export function languageEntry(code: string): LanguageEntry | undefined {
  return entryByCode.get(code.toLowerCase());
}

/** 엔진 레지스트리 크기(70). 목록을 손으로 고치지 않았는지 QA가 비교한다. */
export const LANGUAGE_COUNT = LOCALE_COUNT;
