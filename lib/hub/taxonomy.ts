import type { RadarCategory } from "@/lib/radar";

/**
 * FIX WORLD 백과 최상위 분류 — 2026-12-24 대표님 지시.
 *
 * "고장나면 픽스월드"는 프린터·스캐너에 한정되지 않는다. 이 세상의 모든
 * 소프트웨어·하드웨어·공작기계·공장기계·전자제품·가전·자동차와 단종 제품,
 * 펫 기기의 고장 증상과 해결책을 모으는 종합 백과다.
 *
 * 단, 생물(사람·동물)은 범위 밖이다 — 질환·진료·처방 정보는 다루지 않는다.
 * 화면 문구(이름·하위 주제·범위 안내)는 15개 로케일 사전(`radar.hub.*`)에 있고,
 * 이 파일은 분류 체계와 레이더 피드·가이드 디렉토리의 연결만 담는다.
 */

export type HubDomainId =
  | "software"
  | "hardware"
  | "machineTool"
  | "factoryMachine"
  | "electronics"
  | "appliance"
  | "automotive"
  | "discontinued"
  | "petDevice";

export type HubDomain = {
  id: HubDomainId;
  /** 이 분야에 속한 실시간 레이더 피드 분류(`data/radar/feed.json`). 없으면 빈 배열. */
  radarCategories: readonly RadarCategory[];
  /** 이 분야에 속한 해설 가이드 디렉토리(`lib/content/blog-categories.ts`). 아직 없으면 빈 배열. */
  guideCategories: readonly string[];
};

export const HUB_DOMAINS: readonly HubDomain[] = [
  { id: "software", radarCategories: ["ai", "cloud", "network", "os", "browser", "mobile", "game", "security"], guideCategories: ["windows-setup", "driver-update", "wifi-internet", "wifi-speed", "router-change"] },
  { id: "hardware", radarCategories: ["printer"], guideCategories: ["laptop-power", "bluetooth", "bluetooth-audio", "printer-network", "printer-care", "printer-buying", "spooler", "print-quality"] },
  { id: "machineTool", radarCategories: ["industrial"], guideCategories: [] },
  { id: "factoryMachine", radarCategories: ["industrial"], guideCategories: [] },
  { id: "electronics", radarCategories: [], guideCategories: [] },
  { id: "appliance", radarCategories: ["appliance"], guideCategories: [] },
  { id: "automotive", radarCategories: ["automotive"], guideCategories: [] },
  { id: "discontinued", radarCategories: [], guideCategories: [] },
  { id: "petDevice", radarCategories: [], guideCategories: [] },
];

export function hubDomainsForRadarCategory(category: RadarCategory): HubDomainId[] {
  return HUB_DOMAINS.filter((domain) => domain.radarCategories.includes(category)).map((domain) => domain.id);
}

/** 범위 밖으로 선언된 분류 — 생물(사람·동물). 화면에는 `radar.hub.exclude` 문장으로 안내한다. */
export const HUB_EXCLUDED_SCOPE = ["people", "animals"] as const;
