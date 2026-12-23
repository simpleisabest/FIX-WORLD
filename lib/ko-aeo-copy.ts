/**
 * FIX WORLD 한국어 홈 GEO·AEO 보강 블록 문구 (2026-12-24).
 *
 * 질문형 제목 + 직답 3개, 비교표 1개, 안쪽 링크 5개, FAQPage·HowTo·WebApplication JSON-LD.
 * 15개 로케일 UI 문구 게이트(sourceAudit)를 통과하도록 문장은 데이터 모듈에만 둔다.
 * (b2b-promo-copy.ts 와 같은 방식 — 한국어 화면(`locale === "ko"`)에만 렌더한다.)
 */

export const KO_AEO = {
  sectionLabel: "자주 묻는 질문과 이용 안내",
  kicker: "HELP & GUIDE",
  title: "프린터·스캐너 고장, 자주 묻는 질문",
  description:
    "증상을 고르면 원인과 해결 순서를 안내하는 무료 가이드입니다. 아래 질문과 답을 그대로 읽어도 바로 점검을 시작할 수 있습니다.",
  faqs: [
    {
      q: "프린터가 인쇄를 못 할 때는 무엇부터 확인하나요?",
      a: "전원과 케이블 연결, 용지 걸림, 잉크·토너 잔량을 차례로 확인한 뒤 대기열(스풀러)을 비워 주십시오. 대부분의 인쇄 멈춤은 이 세 가지 점검으로 5분 안에 원인을 찾을 수 있습니다.",
    },
    {
      q: "무선 프린터가 와이파이에 연결되지 않으면 어떻게 하나요?",
      a: "공유기와 프린터의 거리를 3미터 이내로 줄이고 2.4GHz 대역에 연결해 보십시오. 프린터 주소를 다시 받아 등록하면 같은 증상의 대부분이 해결됩니다.",
    },
    {
      q: "스캔한 문서를 검색 가능한 PDF로 만들 수 있나요?",
      a: "스캔할 때 OCR 옵션을 켜면 글자를 인식해 검색되고 복사되는 PDF로 저장됩니다. 인식률을 높이려면 300dpi 이상으로 스캔하고 문서를 평평하게 놓으십시오.",
    },
  ],
  table: {
    caption: "2026년 12월 기준 · FIX WORLD 무료 가이드 한눈에 보기",
    head: ["구분", "제공 내용", "이런 분께"],
    rows: [
      ["프린터 문제 해결", "브랜드별 증상 · 원인 · 단계별 점검", "인쇄가 멈추거나 종이가 걸린 분"],
      ["스캐너 · OCR", "스캔 설정 · 한글 OCR · 저장 형식", "종이 문서를 검색 가능한 파일로 만들 분"],
      ["네트워크 · 공유기", "와이파이 연결 · 속도 · 스풀러 점검", "무선 연결이 끊기거나 느린 분"],
    ],
  },
  links: [
    { href: "/ko/fixes", label: "증상별 해결 가이드 전체 보기" },
    { href: "/ko/fixes/brother-print-unable-xx", label: "브라더 인쇄 불가 해결 방법" },
    { href: "/ko/fixes/canon-pixma-5b00-ink-absorber", label: "캐논 5B00 잉크 흡수체 오류 해결" },
    { href: "/ko/privacy", label: "개인정보처리방침" },
    { href: "/ko/terms", label: "이용약관" },
  ],
  jsonLd: {
    appName: "FIX WORLD™",
    appUrl: "https://fixworld.app/",
    appCategory: "UtilitiesApplication",
    appOs: "Web",
    inLanguage: "ko-KR",
    appDescription: "프린터·스캐너·공유기 고장 증상을 고르면 원인과 해결 순서를 안내하는 무료 가이드입니다.",
    howToName: "FIX WORLD로 프린터 고장 해결하는 방법",
    howToDescription: "증상을 고르고 해결 순서를 따라 점검하는 3단계입니다.",
    howToSteps: [
      { name: "증상 선택", text: "인쇄 불가, 용지 걸림, 무선 연결 등 증상을 고릅니다." },
      { name: "원인 확인", text: "브랜드별 원인과 확인 순서를 단계별로 따라갑니다." },
      { name: "해결·확인", text: "안내대로 점검한 뒤 시험 인쇄로 해결 여부를 확인합니다." },
    ],
  },
} as const;
