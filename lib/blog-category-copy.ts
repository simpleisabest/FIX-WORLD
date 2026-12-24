/**
 * FIX WORLD — 카테고리(디렉토리) 페이지 GEO·AEO 보강 블록 문구 (2026-12-24 1차).
 *
 *  · 카테고리마다 실제 글(대표 글)의 자주 묻는 질문을 그대로 보여 주고,
 *    글 목록 비교표 · 안쪽 링크 · FAQPage/HowTo/Organization/Service 구조화 데이터를 붙인다.
 *  · 문장은 이 데이터 모듈에만 둔다(15개 로케일 UI 문구 게이트 — components 에는 한국어 리터럴을 넣지 않는다).
 */
export const BLOG_CATEGORY_COPY = {
  sectionLabel: (name: string) => `${name} 자주 묻는 질문과 글 목록`,
  titleSuffix: "자주 묻는 질문",
  lead: (name: string, featuredTitle: string) =>
    `${name} 카테고리에서 가장 많이 읽는 「${featuredTitle}」의 질문과 답을 모았어요. 아래 표에서 글 목록과 읽는 시간을 한눈에 볼 수 있습니다.`,
  tableCaption: (name: string) => `${name} 글 한눈에 보기 · 2026년 12월 기준`,
  colTitle: "글 제목",
  colMinutes: "읽는 시간",
  colReviewed: "최근 검토",
  minuteUnit: "분",
  allGuides: "가이드 전체 보기",
  categoryLink: (name: string) => `${name} 가이드`,
  copyright: "© 2026 FIX WORLD™. 모든 권리는 보호됩니다.",
  orgName: "FIX WORLD",
  serviceName: "FIX WORLD 프린터·스캐너 무료 해결 가이드",
  serviceType: "프린터·스캐너·네트워크 문제 해결 안내",
  serviceDescription: "프린터·스캐너·공유기 고장 증상을 고르면 원인과 해결 순서를 단계별로 안내하는 무료 가이드입니다.",
  howToDescription: (name: string) => `${name} 카테고리 글을 순서대로 따라 점검하는 3단계입니다.`,
  howToFallbackName: (name: string) => `${name} 문제 해결 순서`,
  howToFallbackSteps: [
    { name: "증상 확인", text: "인쇄·스캔·연결 중 어디서 멈췄는지 증상을 한 줄로 적습니다." },
    { name: "안내 순서 점검", text: "카테고리 글의 점검 순서를 위에서부터 하나씩 따라 확인합니다." },
    { name: "결과 확인", text: "점검 뒤 시험 인쇄·스캔으로 해결 여부를 확인하고, 남으면 기록을 남깁니다." },
  ],
  /** 카테고리 글 FAQ 가 3개 미만일 때 카테고리 자체 소개 말로 채우는 질문·답 (가짜 수치 없음). */
  fallback: {
    q1: (name: string) => `${name} 카테고리는 무엇을 다루나요?`,
    a1: (description: string, intro0: string, lead: string) => `${description} ${intro0 || lead}`,
    q2: (name: string) => `${name} 글은 어떤 순서로 읽으면 되나요?`,
    a2: (intro1: string, lead: string, title: string) =>
      `${intro1 || lead} 대표 글 「${title}」에서 점검 순서를 하나씩 따라 하면 됩니다.`,
    q3: (name: string) => `${name}에서 먼저 볼 글은 무엇인가요?`,
    a3: (title: string, description: string) => `가장 최근에 검토한 「${title}」을 먼저 보세요. ${description}`,
  },
} as const;
