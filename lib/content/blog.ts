import { batch2Posts } from "./blog-batch2.ts";
import { batch3Posts } from "./blog-batch3.ts";
import { batch4Posts } from "./blog-batch4.ts";
import { batch5Posts } from "./blog-batch5.ts";
import { batch6Posts } from "./blog-batch6.ts";
import { batch7Posts } from "./blog-batch7.ts";
import { batch8Posts } from "./blog-batch8.ts";
import { batch9Posts } from "./blog-batch9.ts";
import { batch10Posts } from "./blog-batch10.ts";
import { batch11Posts } from "./blog-batch11.ts";
import { batch12Posts } from "./blog-batch12.ts";
import { batch13Posts } from "./blog-batch13.ts";
import { batch14Posts } from "./blog-batch14.ts";
import { batch15Posts } from "./blog-batch15.ts";
import { batch16Posts } from "./blog-batch16.ts";
import { GUIDE_CATEGORIES } from "./blog-categories.ts";
import { applyUpgradeP3 } from "./blog-upgrade-p3.ts";
import { applyUpgradeP4 } from "./blog-upgrade-p4.ts";
import { applyUpgradeP5 } from "./blog-upgrade-p5.ts";

// Static editorial content for the /blog guide section.
//
// Posts are plain data: no database, no request-time work, no generated text.
// Each guide states what it applies to, what to do before touching anything,
// ordered steps, a rollback and when to stop and ask the manufacturer. Nothing
// here replaces a manufacturer's own instructions for a specific model.

export type BlogImage = {
  src: string;
  alt: string;
  /** Shown under the picture. */
  caption?: string;
  /** Photographer, platform and licence, when the picture is not ours. */
  credit?: string;
  width?: number;
  height?: number;
};

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "note"; title: string; text: string }
  | { type: "warning"; text: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "checklist"; title: string; items: string[] }
  /** A body picture or diagram. Every visible word lives in the data. */
  | { type: "figure"; image: BlogImage }
  /** Internal links to this site's other guides and pages. */
  | { type: "links"; title: string; items: { href: string; label: string; note?: string }[] };

export type BlogSection = { id: string; heading: string; blocks: BlogBlock[] };

export type BlogFaq = { q: string; a: string };

export type BlogSource = { publisher: string; title: string; url: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  reviewedAt: string;
  readingMinutes: number;
  keywords: string[];
  appliesTo: string;
  safety: string[];
  /** Answer-first summary: the short answer an answer engine can quote. */
  summary: string[];
  sections: BlogSection[];
  howTo?: { name: string; steps: string[]; tools?: string[] };
  faq: BlogFaq[];
  sources: BlogSource[];
  related: string[];
  /** The guide's own illustration, served as a static SVG. */
  image: { src: string; alt: string };
  /** Light hashtag chips shown under the article. */
  hashtags: string[];
  /**
   * One optional recommendation card for a sister site run by the same operator.
   * Every visible word lives here, not in the page, so the language gate stays
   * satisfied and the card can be changed without touching the layout.
   */
  recommend?: { heading: string; name: string; tagline: string; body: string; href: string; cta: string };
  /**
   * Recommendation cards with a real screenshot of the service and its own
   * transparent logo. Newer guides use these instead of the text-only card.
   */
  recommends?: BlogRecommendCard[];
  /** Heading above the recommendation cards. Required when `recommends` is set. */
  recommendsHeading?: string;
};

export type BlogRecommendCard = {
  name: string;
  tagline: string;
  body: string;
  /** Short facts shown as chips under the body (price, scope, delivery). */
  points?: string[];
  href: string;
  cta: string;
  /** A screen of the actual service, captured from the live site. */
  screenshot: BlogImage;
  /** The service's own logo, transparent PNG. */
  logo: BlogImage;
};

/** Chrome labels live here so no page file hard-codes visible text. */
export const blogChrome = {
  siteName: "FIX WORLD™",
  titleDefault: "FIX WORLD 가이드",
  titleTemplate: "%s | FIX WORLD™",
  brandHref: "/en",
  brandLabel: "FIX WORLD home",
  navLabel: "가이드 메뉴",
  legalLabel: "약관과 개인정보",
  nav: [
    { href: "/blog", label: "가이드" },
    { href: "/ko/fixes", label: "오류 해결 DB" },
  ],
  crumbLabel: "현재 위치",
  guideLabel: "가이드",
  otherTopicsLabel: "다른 주제",
  topicsLabel: "가이드 주제",
  indexEyebrow: "FIX WORLD · GUIDE",
  indexTitle: "직접 고쳐 본 사람의 순서",
  indexLead:
    "프린터, 스캐너, 네트워크, 윈도우와 맥에서 반복되는 문제를 원인별로 정리했습니다. 모델별 세부 화면은 제조사 안내를 따르세요.",
  indexCountLabel: "편",
  indexUpdatedLabel: "최근 검토",
  readLabel: "읽기",
  minutesLabel: "분",
  readMore: "가이드 읽기 →",
  summaryTitle: "먼저 읽는 요약",
  tocTitle: "목차",
  appliesToLabel: "적용 대상",
  safetyTitle: "시작하기 전에",
  stepsTitle: "순서",
  faqTitle: "자주 묻는 질문",
  sourcesTitle: "참고 자료",
  relatedTitle: "이어서 보기",
  backToBlog: "← 가이드 전체",
  disclosure:
    "이 글은 일반적인 절차를 정리한 안내이며, 제조사 공식 설명이나 보증 조건을 대신하지 않습니다. 모델에 따라 메뉴 이름과 위치가 다를 수 있습니다.",
  updatedLabel: "검토",
  reviewedBy: "FIX WORLD 편집",
  hashtagsLabel: "태그",
  ctaTitle: "여기까지 해도 해결되지 않는다면",
  ctaBody:
    "같은 증상이라도 모델과 펌웨어에 따라 원인이 다릅니다. 증상과 모델명을 정리해 두면 다음 단계가 빨라집니다.",
  ctaLinks: [
    { href: "/ko/fixes", label: "오류 해결 DB에서 찾기" },
    { href: "/en/fixes", label: "Browse fixes in English" },
  ],
} as const;

export const blogOrigin = "https://fixworld.app";

/** Category page titles are composed here so no page file hard-codes visible text. */
export function guideCategoryTitle(name: string) {
  return `${name} ${blogChrome.guideLabel}`;
}

export function guideCategorySocialTitle(name: string) {
  return `${guideCategoryTitle(name)} | ${blogChrome.siteName}`;
}

/**
 * The guide section is published for search and answer-engine inflow (owner brief, 2026-12-05).
 * The rest of FIX WORLD keeps its existing preview `noindex` policy. Setting this to false
 * returns /blog to that policy and stops emitting JSON-LD; nothing else changes.
 */
export const blogIndexingEnabled = true;

const basePosts: BlogPost[] = [
  {
    slug: "printer-paper-jam",
    title: "프린터 용지 걸림: 찢어지기 전에 빼는 순서",
    description:
      "용지가 걸렸을 때 무리하게 당기면 센서와 롤러가 손상됩니다. 전원을 끄고, 용지 진행 방향으로 빼고, 찢어진 조각까지 확인하는 순서와 재발을 줄이는 점검 항목을 정리했습니다.",
    category: "프린터",
    publishedAt: "2026-12-05",
    reviewedAt: "2026-12-05",
    readingMinutes: 8,
    keywords: ["프린터 용지 걸림", "paper jam", "용지 빼는 방법", "프린터 롤러", "급지 불량", "프린터 센서"],
    appliesTo: "잉크젯·레이저 프린터와 복합기의 일반적인 용지 걸림. 모델별 커버 위치와 해제 레버는 제조사 안내를 따릅니다.",
    safety: [
      "전원을 끄고 전원 코드를 뽑은 뒤 작업합니다. 내부는 뜨거울 수 있습니다.",
      "롤러와 센서를 날카로운 도구로 긁지 않습니다. 마른 천이나 부드러운 솜으로만 닦습니다.",
      "찢어진 조각이 남아 있으면 증상이 반복됩니다. 보이는 조각만 빼고 끝내지 않습니다.",
    ],
    summary: [
      "용지 걸림의 기본 순서는 전원 끄기 → 덮개와 트레이 확인 → 용지가 나가는 방향으로 천천히 당기기 → 찢어진 조각 제거 → 테스트 인쇄입니다.",
      "반대 방향으로 당기면 센서와 급지 롤러가 손상되어 같은 위치에서 계속 걸립니다.",
      "같은 위치에서 반복해서 걸리면 용지 상태(습기·구김·두께), 트레이 가이드, 롤러 마모를 차례로 확인합니다.",
      "커버를 닫은 뒤에도 오류가 남으면 전원을 껐다 켜서 걸림 상태를 초기화하고, 그래도 남으면 서비스 점검이 필요합니다."
    ],
    sections: [
      {
        id: "why",
        heading: "왜 무리하게 당기면 안 되나",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/printer-paper-jam-photo-1.webp",
              alt: "용지가 걸린 상태에서 덮개를 열고 양손으로 천천히 빼냅니다. 한쪽만 당기면 찢어져 안쪽에 남습니다.",
              caption: "용지가 걸린 상태에서 덮개를 열고 양손으로 천천히 빼냅니다. 한쪽만 당기면 찢어져 안쪽에 남습니다.",
              credit: "사진: George Milton / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "프린터 내부에는 용지의 위치를 읽는 센서와 용지를 끌어당기는 롤러가 있습니다. 걸린 용지를 반대 방향으로 당기면 센서 플래그가 휘거나 롤러 표면이 벗겨집니다. 이때부터는 용지가 정상적으로 들어가도 특정 위치에서 계속 멈춥니다."
          },
          {
            type: "p",
            text: "또 하나는 찢어진 조각입니다. 눈에 보이는 큰 조각을 빼고 덮개를 닫으면, 남은 조각이 다음 용지와 함께 말려 들어가 같은 오류를 만듭니다. 조각을 찾는 일이 번거로워도 한 번에 끝내는 편이 전체 시간을 줄입니다."
          }
,
          {
            type: "table",
            caption: "걸림 위치별로 확인할 곳",
            head: ["걸린 위치", "자주 생기는 원인", "확인할 부품"],
            rows: [
              ["트레이 입구", "용지 비스듬함, 적재 과다", "가이드, 분리 패드"],
              ["본체 내부", "찢어진 조각, 롤러 오염", "급지 롤러, 센서"],
              ["양면 인쇄부", "얇은 용지, 습기", "양면 유닛 롤러"],
              ["출력부", "배출 롤러 마모", "배출 롤러, 정전기"],
              ["자동 급지(ADF)", "분리 패드 마모", "ADF 롤러, 분리 패드"]
            ]
          }
       ]
      },
      {
        id: "steps",
        heading: "용지를 빼는 순서",
        blocks: [
          {
            type: "steps",
            items: [
              "인쇄를 멈추고 전원 버튼을 눌러 끈 뒤 전원 코드를 뽑습니다.",
              "용지 트레이를 빼고 트레이에 남은 용지를 모두 꺼냅니다.",
              "앞 덮개, 뒤 덮개, 양면 인쇄 유닛을 모델 안내에 따라 엽니다.",
              "걸린 용지를 양손으로 잡고 용지가 진행하는 방향으로 천천히 당깁니다. 저항이 크면 멈추고 다른 덮개를 확인합니다.",
              "찢어진 조각과 용지 가루를 모두 제거합니다. 손전등으로 내부를 비추면 남은 조각이 잘 보입니다.",
              "트레이 가이드를 용지 폭에 맞추고, 용지를 모서리까지 가지런히 정렬해 넣습니다.",
              "전원을 연결하고 테스트 페이지를 한 장 인쇄합니다."
            ]
          },
          {
            type: "warning",
            text: "정전기와 날카로운 금속부에 주의합니다. 핀셋을 깊이 넣으면 센서를 건드릴 수 있으므로, 손이 닿는 범위까지만 제거합니다."
          }
        ]
      },
      {
        id: "repeat",
        heading: "같은 위치에서 계속 걸릴 때",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/printer-paper-jam-photo-2.webp",
              alt: "인쇄물과 화면을 함께 두고 보면 어느 단계에서 멈췄는지 금방 드러납니다.",
              caption: "인쇄물과 화면을 함께 두고 보면 어느 단계에서 멈췄는지 금방 드러납니다.",
              credit: "사진: Pavel Danilyuk / Pexels",
              width: 1280,
              height: 800
            }
          },
          { type: "h3", text: "1. 용지 상태" },
          {
            type: "p",
            text: "습기를 머금은 용지, 모서리가 말린 용지, 너무 얇거나 두꺼운 용지는 급지 단계에서 자주 걸립니다. 새로 개봉한 용지로 한 번 시험해 보면 원인이 용지인지 프린터인지 구분됩니다."
          },
          { type: "h3", text: "2. 트레이 가이드와 적재량" },
          {
            type: "p",
            text: "가이드가 용지보다 넓으면 용지가 비스듬히 들어가 걸립니다. 최대 적재선을 넘겨 넣은 경우에도 같은 증상이 생깁니다."
          },
          { type: "h3", text: "3. 롤러 마모" },
          {
            type: "p",
            text: "급지 롤러 표면이 반들반들해졌다면 마른 천으로 닦아도 효과가 짧습니다. 사용 기간이 길었다면 롤러 교체 시점입니다. 교체형 부품인지 여부는 모델 설명서에서 확인합니다."
          },
          { type: "h3", text: "4. 센서와 이물" },
          {
            type: "p",
            text: "스테이플러 핀, 테이프 조각, 머리카락처럼 얇은 이물이 센서 앞에 붙어 있으면 걸린 것으로 잘못 인식합니다. 내부를 밝은 빛으로 비춰 확인하고, 보이지 않으면 무리하게 분해하지 않습니다."
          }
        ]
      },
      {
        id: "after",
        heading: "오류가 사라지지 않을 때",
        blocks: [
          {
            type: "p",
            text: "덮개를 모두 닫고 전원을 껐다가 10초 뒤 다시 켜면 걸림 상태가 초기화되는 모델이 많습니다. 그래도 같은 메시지가 남는다면 다음 순서로 좁힙니다."
          },
          {
            type: "list",
            items: [
              "프린터 화면이나 제조사 앱에서 걸림 위치를 확인합니다.",
              "해당 위치의 덮개를 다시 열고 조각이 없는지 확인합니다.",
              "양면 인쇄 유닛과 후면 배출구를 확인합니다.",
              "다른 트레이(있다면)로 인쇄해 트레이 문제인지 구분합니다.",
              "그래도 반복되면 모델명과 오류 코드를 적어 제조사 지원에 문의합니다."
            ]
          },
          {
            type: "note",
            title: "서비스가 필요한 신호",
            text: "내부에서 금속성 소음이 나거나, 용지가 전혀 들어가지 않거나, 같은 오류가 3회 이상 반복되면 사용자가 더 분해하지 말고 점검을 받는 편이 안전합니다."
          }
        ]
      },
      {
        id: "prevent",
        heading: "재발을 줄이는 습관",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/printer-paper-jam-photo-3.webp",
              alt: "사무실 공용 프린터라면 옆자리에서 같은 증상이 있었는지 먼저 물어보는 편이 빠릅니다.",
              caption: "사무실 공용 프린터라면 옆자리에서 같은 증상이 있었는지 먼저 물어보는 편이 빠릅니다.",
              credit: "사진: Mikhail Nilov / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "list",
            items: [
              "용지는 개봉 후 밀봉해 습기를 피합니다.",
              "트레이에 용지를 가득 채우지 않습니다.",
              "라벨지·두꺼운 용지는 모델이 지원하는 경로로만 인쇄합니다.",
              "인쇄 전에 용지가 트레이에 평평하게 놓였는지 확인합니다.",
              "한 달에 한 번은 내부의 용지 가루를 부드러운 천으로 닦습니다."
            ]
          }
        ]
      }
    ],
    howTo: {
      name: "프린터에 걸린 용지를 안전하게 빼는 방법",
      tools: ["전원 코드", "부드러운 천", "손전등"],
      steps: [
        "인쇄를 멈추고 전원을 끈 뒤 전원 코드를 뽑습니다.",
        "용지 트레이와 앞·뒤 덮개, 양면 인쇄 유닛을 엽니다.",
        "걸린 용지를 용지 진행 방향으로 천천히 당깁니다.",
        "찢어진 조각과 용지 가루를 모두 제거합니다.",
        "트레이 가이드를 용지 폭에 맞추고 용지를 정렬해 넣습니다.",
        "전원을 연결하고 테스트 페이지를 인쇄합니다."
      ]
    },
    faq: [
      {
        q: "용지가 찢어져 내부에 남았을 때는 어떻게 하나요?",
        a: "전원을 뽑고 손전등으로 내부를 비춰 남은 조각을 확인합니다. 손이 닿는 범위에서 부드럽게 제거하고, 깊숙한 곳에 남아 있으면 무리하게 도구를 넣지 말고 서비스 점검을 받습니다."
      },
      {
        q: "용지를 반대 방향으로 당겼는데 괜찮을까요?",
        a: "한 번 정도는 문제가 없을 수 있습니다. 다만 센서 플래그가 휘거나 롤러가 손상되면 같은 위치에서 반복해서 걸립니다. 이후로는 반드시 용지가 나가는 방향으로 빼세요."
      },
      {
        q: "오류 메시지는 사라졌는데 인쇄가 안 됩니다.",
        a: "인쇄 대기열에 실패한 작업이 남아 있을 수 있습니다. 대기열을 비우고 전원을 껐다 켠 뒤 다시 인쇄해 보세요. 그래도 안 되면 드라이버의 프린터 상태를 확인합니다."
      },
      {
        q: "잉크젯과 레이저 프린터의 방법이 다른가요?",
        a: "기본 원리는 같지만 내부 구조가 다릅니다. 레이저 프린터는 정착부가 뜨거우므로 전원을 끄고 충분히 식힌 뒤 작업합니다. 덮개 위치와 해제 레버는 모델 설명서를 따릅니다."
      }
    ],
    sources: [
      { publisher: "HP Support", title: "프린터 용지 걸림 해결 안내", url: "https://support.hp.com" },
      { publisher: "Epson Support", title: "용지 걸림 및 급지 문제", url: "https://support.epson.net" },
      { publisher: "Canon Support", title: "용지 걸림 해제 안내", url: "https://www.canon.co.kr/support/" },
      { publisher: "Brother Support", title: "용지 걸림 문제 해결", url: "https://support.brother.com" }
    ],
    related: ["windows-printer-offline", "scanner-not-found-network", "mac-airprint-not-working"],
    image: { src: "/blog/printer-paper-jam.svg", alt: "프린터에 걸린 용지를 안전하게 빼는 순서를 나타낸 그림" },
    hashtags: ["#프린터용지걸림", "#용지걸림", "#프린터센서", "#급지롤러", "#인쇄오류", "#FIXWORLD"]
  },
  {
    slug: "windows-printer-offline",
    title: "윈도우에서 프린터가 오프라인으로 표시될 때",
    description:
      "프린터 전원은 켜져 있는데 윈도우가 오프라인으로 표시한다면, 대기열·스풀러·포트·드라이버 순서로 원인을 좁힙니다. 무선과 USB 연결 각각의 확인 지점을 정리했습니다.",
    category: "윈도우",
    publishedAt: "2026-12-05",
    reviewedAt: "2026-12-05",
    readingMinutes: 9,
    keywords: ["프린터 오프라인", "윈도우 프린터 연결 안 됨", "인쇄 대기열", "Print Spooler", "프린터 드라이버 재설치", "프린터 포트"],
    appliesTo: "윈도우 10·11에서 무선 또는 USB로 연결한 프린터가 '오프라인' 또는 '사용 안 함'으로 표시되는 경우.",
    safety: [
      "드라이버를 지우기 전에 프린터 모델명과 현재 드라이버 버전을 적어 둡니다.",
      "스풀러를 중지하면 인쇄 중인 작업이 멈춥니다. 필요한 작업이 남아 있는지 먼저 확인합니다.",
      "회사·학교 네트워크에서는 정책으로 포트가 막혀 있을 수 있으므로 관리자에게 확인합니다.",
    ],
    summary: [
      "윈도우의 '오프라인' 표시는 프린터 고장이 아니라 연결 또는 대기열 문제인 경우가 대부분입니다.",
      "순서는 ① 프린터 자체 오류 확인 ② 대기열 비우기 ③ 스풀러 다시 시작 ④ 포트 확인 ⑤ 드라이버 재설치입니다.",
      "무선은 같은 네트워크·2.4GHz 대역·공유기 격리 설정을, USB는 케이블과 다른 포트를 확인합니다.",
      "드라이버는 제조사 사이트의 모델 전용 버전을 사용하고, 윈도우 기본 드라이버로 임시 인쇄한 뒤 교체하는 편이 안전합니다."
    ],
    sections: [
      {
        id: "symptom",
        heading: "'오프라인'이 뜻하는 것",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/windows-printer-offline-photo-1.webp",
              alt: "프린터 전원과 케이블이 정상인데도 윈도우가 오프라인으로 표시하면 대기열부터 확인합니다.",
              caption: "프린터 전원과 케이블이 정상인데도 윈도우가 오프라인으로 표시하면 대기열부터 확인합니다.",
              credit: "사진: Skylar Kang / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "윈도우는 프린터와의 연결을 확인하지 못하면 장치를 오프라인으로 표시합니다. 프린터 화면에 오류가 없고 복사도 된다면 프린터 자체는 정상일 가능성이 큽니다. 문제는 컴퓨터와 프린터 사이, 또는 윈도우의 인쇄 대기열에 있습니다."
          },
          {
            type: "p",
            text: "먼저 프린터에서 상태 페이지나 네트워크 설정 페이지를 인쇄해 보세요. 이 페이지가 나오면 프린터의 인쇄 기능은 살아 있습니다. 나오지 않는다면 프린터 쪽 문제이므로 이 글의 순서가 아니라 제조사 안내를 먼저 확인합니다."
          }
,
          {
            type: "table",
            caption: "오프라인 표시의 세 가지 층",
            head: ["층", "확인 방법", "해결 방향"],
            rows: [
              ["프린터 자체", "상태 페이지 인쇄", "나오지 않으면 제조사 안내"],
              ["네트워크", "프린터 IP로 접속", "Wi-Fi 재연결, IP 예약"],
              ["윈도우", "대기열과 포트 확인", "스풀러 재시작, 포트 수정"]
            ]
          }
       ]
      },
      {
        id: "queue",
        heading: "1단계: 대기열과 스풀러",
        blocks: [
          {
            type: "steps",
            items: [
              "설정 → Bluetooth 및 장치 → 프린터 및 스캐너를 엽니다.",
              "해당 프린터를 선택하고 '인쇄 대기열 열기'를 누릅니다.",
              "대기 중인 작업을 모두 취소합니다.",
              "서비스 관리자(services.msc)에서 Print Spooler를 찾아 다시 시작합니다.",
              "프린터를 선택하고 '테스트 페이지 인쇄'를 실행합니다."
            ]
          },
          {
            type: "p",
            text: "실패한 작업이 남아 있으면 새 작업도 같은 오류로 멈춥니다. 대기열을 비우는 것만으로 해결되는 경우가 적지 않습니다."
          },
          {
            type: "note",
            title: "'사용 안 함'으로 표시될 때",
            text: "프린터 속성의 '포트' 탭에서 '이 프린터 사용'이 꺼져 있는지 확인합니다. 무선 프린터를 오래 쓰지 않으면 윈도우가 장치를 절전 상태로 표시하기도 합니다."
          }
        ]
      },
      {
        id: "port",
        heading: "2단계: 연결 방식별 확인",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/windows-printer-offline-photo-2.webp",
              alt: "프린터와 PC가 같은 네트워크에 있는지, 포트가 무엇으로 잡혀 있는지가 첫 갈림길입니다.",
              caption: "프린터와 PC가 같은 네트워크에 있는지, 포트가 무엇으로 잡혀 있는지가 첫 갈림길입니다.",
              credit: "사진: Tima Miroshnichenko / Pexels",
              width: 1280,
              height: 800
            }
          },
          { type: "h3", text: "무선 연결" },
          {
            type: "list",
            items: [
              "컴퓨터와 프린터가 같은 네트워크에 있는지 확인합니다. 게스트 네트워크는 분리되어 있을 수 있습니다.",
              "프린터 설정 페이지에서 IP 주소를 확인하고, 컴퓨터 브라우저에서 그 주소로 접속되는지 봅니다.",
              "2.4GHz와 5GHz를 따로 쓰는 공유기라면 둘이 같은 대역인지 확인합니다.",
              "공유기의 '무선 격리(AP isolation)'가 켜져 있으면 서로 통신할 수 없습니다."
            ]
          },
          { type: "h3", text: "USB 연결" },
          {
            type: "list",
            items: [
              "USB 케이블을 다른 포트에 꽂아 봅니다. 전면 허브보다 본체 후면 포트가 안정적입니다.",
              "USB 허브를 거치지 말고 직접 연결합니다.",
              "장치 관리자에서 인식되지 않는 장치가 있는지 확인합니다.",
              "다른 컴퓨터에서 같은 케이블로 인쇄해 케이블 문제인지 구분합니다."
            ]
          }
        ]
      },
      {
        id: "driver",
        heading: "3단계: 드라이버와 포트 정리",
        blocks: [
          {
            type: "p",
            text: "연결이 정상인데도 오프라인이 남으면 드라이버 항목이 실제 포트와 어긋난 상태일 수 있습니다. 프린터를 삭제하고 다시 추가하면 포트가 새로 잡힙니다."
          },
          {
            type: "steps",
            items: [
              "제조사 사이트에서 모델명으로 최신 드라이버를 내려받아 둡니다.",
              "프린터 및 스캐너에서 장치를 제거합니다.",
              "제조사 제거 도구가 있다면 함께 실행합니다.",
              "컴퓨터를 다시 시작합니다.",
              "내려받은 드라이버를 설치하고, 설치 마법사가 프린터를 찾게 합니다.",
              "테스트 페이지와 실제 문서를 한 번씩 인쇄합니다."
            ]
          },
          {
            type: "p",
            text: "설치 마법사가 프린터를 찾지 못하면 IP 주소로 직접 추가합니다. 이때 프린터의 IP가 바뀌지 않도록 공유기에서 고정 IP를 지정해 두면 같은 문제가 반복되지 않습니다."
          }
        ]
      },
      {
        id: "still",
        heading: "그래도 오프라인이면",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/windows-printer-offline-photo-3.webp",
              alt: "노트북만 안 되고 다른 PC는 된다면 문제는 프린터가 아니라 그 PC 쪽에 있습니다.",
              caption: "노트북만 안 되고 다른 PC는 된다면 문제는 프린터가 아니라 그 PC 쪽에 있습니다.",
              credit: "사진: Pu Ca Adryan 163345030 / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "list",
            items: [
              "윈도우 업데이트 후 발생했다면 최근 업데이트와 프린터 드라이버의 호환성을 확인합니다.",
              "보안 프로그램의 방화벽이 프린터 통신을 막는 경우가 있습니다. 프린터 IP를 예외로 두고 시험합니다.",
              "프린터를 공유기에 유선으로 연결해 무선 문제인지 구분합니다.",
              "다른 컴퓨터에서 같은 프린터로 인쇄해 프린터 문제인지 컴퓨터 문제인지 나눕니다.",
              "회사 네트워크라면 인쇄 서버 정책을 관리자에게 확인합니다."
            ]
          }
        ]
      }
    ],
    howTo: {
      name: "윈도우에서 오프라인 프린터를 다시 연결하는 방법",
      steps: [
        "프린터에서 상태 페이지를 인쇄해 프린터 자체 상태를 확인합니다.",
        "인쇄 대기열을 열어 남은 작업을 모두 취소합니다.",
        "Print Spooler 서비스를 다시 시작합니다.",
        "프린터의 IP 주소 또는 USB 연결을 확인합니다.",
        "프린터를 제거하고 제조사 드라이버로 다시 설치합니다.",
        "테스트 페이지를 인쇄해 연결을 확인합니다."
      ]
    },
    faq: [
      {
        q: "프린터는 켜져 있는데 왜 오프라인으로 나오나요?",
        a: "윈도우가 프린터와의 통신을 확인하지 못했다는 뜻입니다. 프린터 자체 인쇄가 된다면 대기열, 포트, 드라이버 순서로 확인하면 대부분 해결됩니다."
      },
      {
        q: "스풀러를 다시 시작하면 무엇이 달라지나요?",
        a: "인쇄 작업을 관리하는 윈도우 서비스가 재시작되면서 멈춘 작업이 정리됩니다. 인쇄 중이던 문서는 취소되므로 필요한 작업이 남아 있는지 먼저 확인하세요."
      },
      {
        q: "무선 프린터의 IP가 계속 바뀌면 어떻게 하나요?",
        a: "공유기 설정에서 프린터의 MAC 주소에 고정 IP를 지정하면 됩니다. IP가 바뀌면 윈도우의 포트 설정과 드라이버가 이전 주소를 바라보게 됩니다."
      },
      {
        q: "드라이버를 지웠다가 다시 설치해도 되나요?",
        a: "대부분 문제없지만, 스캔 기능이 함께 있는 복합기라면 스캔 소프트웨어도 다시 설치해야 합니다. 설치 전에 모델명과 현재 드라이버 버전을 적어 두세요."
      }
    ],
    sources: [
      { publisher: "Microsoft Support", title: "Windows에서 프린터 문제 해결", url: "https://support.microsoft.com" },
      { publisher: "HP Support", title: "프린터 오프라인 문제 해결", url: "https://support.hp.com" },
      { publisher: "Brother Support", title: "네트워크 프린터 연결 문제", url: "https://support.brother.com" }
    ],
    related: ["printer-paper-jam", "scanner-not-found-network", "mac-airprint-not-working"],
    image: { src: "/blog/windows-printer-offline.svg", alt: "윈도우에서 프린터가 오프라인으로 표시될 때 확인하는 순서를 나타낸 그림" },
    hashtags: ["#윈도우프린터", "#프린터오프라인", "#인쇄안됨", "#프린터연결", "#스풀러", "#FIXWORLD"]
  },
  {
    slug: "scanner-not-found-network",
    title: "스캐너가 네트워크에서 보이지 않을 때",
    description:
      "복합기는 인쇄가 되는데 스캔만 안 될 때, 네트워크 검색·방화벽·스캔 소프트웨어·WSD 순서로 확인합니다. 윈도우와 맥에서 각각 볼 지점을 정리했습니다.",
    category: "스캐너",
    publishedAt: "2026-12-05",
    reviewedAt: "2026-12-05",
    readingMinutes: 8,
    keywords: ["스캐너 인식 안 됨", "네트워크 스캔", "복합기 스캔", "WSD 스캔", "이미지 캡처", "스캔 프로그램"],
    appliesTo: "네트워크에 연결된 복합기에서 인쇄는 되지만 스캔 기능이 컴퓨터에서 보이지 않는 경우.",
    safety: [
      "스캔 유리와 급지 롤러는 부드러운 천으로만 닦습니다.",
      "펌웨어 업데이트 중에는 전원을 끄지 않습니다.",
      "회사 네트워크에서는 검색 프로토콜이 차단되어 있을 수 있으므로 관리자에게 확인합니다."
    ],
    summary: [
      "인쇄가 되는데 스캔이 안 되면 프린터 연결이 아니라 스캔 경로(검색 프로토콜, 방화벽, 스캔 소프트웨어) 문제일 가능성이 큽니다.",
      "프린터의 IP 주소를 확인하고 브라우저로 접속되는지 먼저 봅니다. 접속되면 네트워크는 정상입니다.",
      "윈도우는 WSD 또는 제조사 스캔 프로그램, 맥은 이미지 캡처·AirPrint 계열 기능을 사용합니다.",
      "공유기의 무선 격리와 방화벽 예외를 확인하고, 그래도 안 되면 IP로 장치를 직접 추가합니다."
    ],
    sections: [
      {
        id: "path",
        heading: "스캔은 인쇄와 다른 경로를 씁니다",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/scanner-not-found-network-photo-3.webp",
              alt: "복합기는 인쇄가 되는데 스캔만 안 되면 네트워크 검색과 스캔 소프트웨어를 나눠서 봅니다.",
              caption: "복합기는 인쇄가 되는데 스캔만 안 되면 네트워크 검색과 스캔 소프트웨어를 나눠서 봅니다.",
              credit: "사진: Olly / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "인쇄는 컴퓨터가 프린터로 데이터를 보내는 단방향 통신입니다. 스캔은 컴퓨터가 스캐너를 찾아 상태를 물어보고 이미지를 받아오는 과정이라, 장치 검색(디스커버리)과 별도의 포트를 사용합니다. 그래서 인쇄가 정상이어도 스캔은 보이지 않을 수 있습니다."
          },
          {
            type: "p",
            text: "먼저 확인할 것은 프린터의 IP 주소입니다. 프린터 설정 페이지나 네트워크 상태 페이지에서 주소를 확인하고, 같은 네트워크에 연결된 컴퓨터의 브라우저에서 그 주소로 접속해 보세요. 설정 페이지가 열리면 네트워크 자체는 정상입니다."
          }
,
          {
            type: "table",
            caption: "스캔 경로별 확인",
            head: ["방식", "사용하는 포트·프로토콜", "막히면 보이는 증상"],
            rows: [
              ["WSD", "장치 검색, 3702/UDP", "윈도우 기본 앱에 안 보임"],
              ["제조사 소프트웨어", "제조사 지정 포트", "인쇄만 되고 스캔 버튼이 실패"],
              ["AirPrint/이메일 스캔", "Bonjour, SMTP", "목록에는 보이나 전송 실패"],
              ["USB", "로컬 포트", "다른 PC에서만 인식"]
            ]
          }
       ]
      },
      {
        id: "same-network",
        heading: "1단계: 같은 네트워크인지",
        blocks: [
          {
            type: "list",
            items: [
              "컴퓨터와 프린터가 같은 공유기에 연결되어 있는지 확인합니다.",
              "게스트 네트워크나 사물인터넷 전용 네트워크에 프린터가 붙어 있지 않은지 봅니다.",
              "2.4GHz와 5GHz를 분리 운영한다면 두 기기가 같은 대역인지 확인합니다.",
              "공유기의 무선 격리(클라이언트 격리)가 켜져 있으면 기기끼리 통신할 수 없습니다.",
              "VPN이 켜져 있으면 로컬 네트워크 검색이 막힐 수 있습니다. 잠시 끄고 시험합니다."
            ]
          }
        ]
      },
      {
        id: "windows",
        heading: "2단계: 윈도우에서 확인",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/scanner-not-found-network-photo-2.webp",
              alt: "복사는 기기 안에서 끝나는 기능이라, 복사가 되는데 스캔이 안 되면 연결 단계를 의심합니다.",
              caption: "복사는 기기 안에서 끝나는 기능이라, 복사가 되는데 스캔이 안 되면 연결 단계를 의심합니다.",
              credit: "사진: Mikhail Nilov / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "steps",
            items: [
              "설정 → Bluetooth 및 장치 → 프린터 및 스캐너에서 복합기가 보이는지 확인합니다.",
              "제조사 스캔 프로그램이 설치되어 있는지 확인하고, 없다면 모델 전용 통합 드라이버를 설치합니다.",
              "Windows 방화벽에서 네트워크 검색과 파일 공유가 허용되어 있는지 확인합니다.",
              "제어판 → 네트워크 및 공유 센터에서 현재 네트워크가 '개인 네트워크'로 설정되어 있는지 확인합니다.",
              "스캔 프로그램에서 '스캐너 검색'을 다시 실행합니다."
            ]
          },
          {
            type: "p",
            text: "윈도우의 기본 스캔 앱은 WSD 방식으로 스캐너를 찾습니다. 제조사 프로그램이 WSD를 지원하지 않거나 네트워크에서 WSD가 차단되어 있으면 기본 앱에 나타나지 않습니다. 이때는 제조사 프로그램으로 스캔하면 됩니다."
          }
        ]
      },
      {
        id: "mac",
        heading: "3단계: 맥에서 확인",
        blocks: [
          {
            type: "steps",
            items: [
              "시스템 설정 → 프린터 및 스캐너에서 장치가 보이는지 확인합니다.",
              "이미지 캡처를 열고 왼쪽 목록에 스캐너가 있는지 봅니다.",
              "없다면 '스캐너 공유'가 켜져 있는지, 프린터가 AirPrint 또는 IPP를 지원하는지 확인합니다.",
              "같은 네트워크인지, VPN이 켜져 있지 않은지 다시 확인합니다.",
              "제조사 맥 드라이버를 설치한 뒤 이미지 캡처를 다시 엽니다."
            ]
          },
          {
            type: "p",
            text: "macOS는 Bonjour(mDNS)로 주변 장치를 찾습니다. 공유기가 멀티캐스트를 막거나 격리 모드가 켜져 있으면 목록에 나타나지 않습니다."
          }
        ]
      },
      {
        id: "manual",
        heading: "4단계: IP로 직접 추가",
        blocks: [
          {
            type: "p",
            text: "자동 검색이 계속 실패하면 주소로 직접 추가합니다. 프린터 IP를 고정해 두면 이후 연결이 안정됩니다."
          },
          {
            type: "list",
            items: [
              "프린터에서 IP 주소를 확인하고 공유기에서 고정 IP로 지정합니다.",
              "윈도우: 프린터 추가 → '수동으로 추가' → TCP/IP 주소로 추가합니다.",
              "맥: 프린터 및 스캐너 → 프린터 추가 → IP 탭에서 주소와 프로토콜을 입력합니다.",
              "스캔 기능은 프린터 추가와 별도로 제조사 프로그램에서 설정해야 할 수 있습니다."
            ]
          }
        ]
      },
      {
        id: "firmware",
        heading: "펌웨어와 계정 설정",
        blocks: [
          {
            type: "p",
            text: "최근 펌웨어 업데이트 후 스캔 기능이 바뀐 모델도 있습니다. 제조사 지원 페이지에서 모델의 최신 펌웨어와 스캔 관련 공지를 확인하세요. 일부 복합기는 스캔을 위해 프린터 자체에 등록된 사용자 계정이나 PIN이 필요합니다."
          }
        ]
      }
    ],
    howTo: {
      name: "네트워크에서 보이지 않는 스캐너를 찾는 방법",
      steps: [
        "프린터의 IP 주소를 확인하고 브라우저로 접속해 네트워크 상태를 확인합니다.",
        "컴퓨터와 프린터가 같은 네트워크·같은 대역에 있는지 확인합니다.",
        "공유기의 무선 격리와 VPN을 확인합니다.",
        "방화벽에서 네트워크 검색을 허용합니다.",
        "제조사 스캔 프로그램을 설치하고 스캐너 검색을 실행합니다.",
        "자동 검색이 실패하면 IP 주소로 직접 추가합니다."
      ]
    },
    faq: [
      {
        q: "인쇄는 되는데 스캔만 안 되는 이유가 뭔가요?",
        a: "인쇄와 스캔은 서로 다른 통신 경로를 사용합니다. 스캔은 장치 검색과 별도 포트가 필요하므로, 검색 프로토콜이 막히거나 스캔 소프트웨어가 없으면 인쇄만 정상으로 보입니다."
      },
      {
        q: "윈도우 기본 스캔 앱에 스캐너가 안 보입니다.",
        a: "기본 앱은 WSD 방식으로 스캐너를 찾습니다. 제조사 프로그램을 설치해 스캔하거나, 장치가 WSD를 지원하는지 확인하세요. 네트워크에서 WSD가 차단된 경우도 있습니다."
      },
      {
        q: "무선 격리 설정은 어디서 끄나요?",
        a: "공유기 관리 화면의 무선 설정에 'AP 격리', '클라이언트 격리' 같은 항목이 있습니다. 제조사마다 이름이 다르므로 공유기 설명서에서 확인하세요."
      },
      {
        q: "스캔한 이미지가 항상 흐리게 나옵니다.",
        a: "스캔 유리의 먼지와 급지 롤러의 오염이 가장 흔한 원인입니다. 부드러운 천으로 유리를 닦고, 해상도와 색상 모드를 확인한 뒤 다시 스캔해 보세요."
      }
    ],
    sources: [
      { publisher: "Microsoft Support", title: "Windows에서 스캐너 문제 해결", url: "https://support.microsoft.com" },
      { publisher: "Apple Support", title: "Mac에서 스캐너 사용하기", url: "https://support.apple.com/ko-kr" },
      { publisher: "Epson Support", title: "네트워크 스캔 설정 안내", url: "https://support.epson.net" },
      { publisher: "Canon Support", title: "네트워크 스캔 문제 해결", url: "https://www.canon.co.kr/support/" }
    ],
    related: ["windows-printer-offline", "printer-paper-jam", "mac-airprint-not-working"],
    image: { src: "/blog/scanner-not-found-network.svg", alt: "네트워크에서 스캐너가 보이지 않을 때 확인하는 항목을 나타낸 그림" },
    hashtags: ["#스캐너연결", "#네트워크스캔", "#스캐너인식", "#WSD", "#스캔안됨", "#FIXWORLD"]
  },
  {
    slug: "mac-airprint-not-working",
    title: "아이폰·맥에서 AirPrint 인쇄가 안 될 때",
    description:
      "AirPrint는 같은 Wi-Fi에서 자동으로 찾아야 하지만, 공유기 설정과 VPN, 프린터 지원 여부에 따라 목록에 나타나지 않습니다. 확인 순서와 IP로 직접 추가하는 방법을 정리했습니다.",
    category: "맥·iOS",
    publishedAt: "2026-12-05",
    reviewedAt: "2026-12-05",
    readingMinutes: 7,
    keywords: ["AirPrint 안 됨", "아이폰 프린터", "맥 프린터 추가", "Bonjour", "IPP", "프린터 검색 안 됨"],
    appliesTo: "아이폰·아이패드·맥에서 AirPrint 프린터가 목록에 보이지 않거나 인쇄가 시작되지 않는 경우.",
    safety: [
      "프린터가 AirPrint를 지원하는지 모델 설명서에서 먼저 확인합니다.",
      "공유기 설정을 바꾸기 전에 현재 설정을 기록해 둡니다.",
      "회사·학교 Wi-Fi는 기기 간 통신이 막혀 있을 수 있습니다."
    ],
    summary: [
      "AirPrint는 같은 Wi-Fi에서 Bonjour로 프린터를 찾습니다. 기기 간 통신이 막히면 목록에 나타나지 않습니다.",
      "확인 순서는 ① 같은 Wi-Fi ② 프린터의 AirPrint 지원 ③ VPN 끄기 ④ 공유기 격리·멀티캐스트 ⑤ 재시작입니다.",
      "자동 검색이 안 되면 프린터 IP를 확인해 IP로 직접 추가할 수 있습니다.",
      "iOS·macOS 업데이트 후 발생했다면 재시동과 프린터 재추가가 가장 빠른 확인입니다."
    ],
    sections: [
      {
        id: "how",
        heading: "AirPrint가 동작하는 방식",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/mac-airprint-not-working-photo-1.webp",
              alt: "AirPrint는 같은 와이파이에 있을 때만 보입니다. 프린터와 맥이 같은 대역인지 먼저 확인합니다.",
              caption: "AirPrint는 같은 와이파이에 있을 때만 보입니다. 프린터와 맥이 같은 대역인지 먼저 확인합니다.",
              credit: "사진: Olly / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "AirPrint는 애플 기기와 프린터가 같은 네트워크에서 서로를 찾는 방식입니다. 별도 드라이버 없이 인쇄할 수 있는 대신, 공유기의 설정에 영향을 받습니다. 기기 간 통신 차단, 멀티캐스트 차단, 게스트 네트워크 분리가 대표적인 원인입니다."
          },
          {
            type: "p",
            text: "프린터가 AirPrint를 지원하지 않으면 아무리 설정을 바꿔도 목록에 나오지 않습니다. 제조사 사양 페이지에서 모델의 AirPrint 지원 여부를 먼저 확인하세요. 지원하지 않는 모델은 제조사 앱으로 인쇄해야 합니다."
          }
,
          {
            type: "table",
            caption: "AirPrint 연결을 이루는 요소",
            head: ["요소", "역할", "확인 방법"],
            rows: [
              ["Bonjour", "같은 네트워크에서 프린터 검색", "공유기 멀티캐스트 허용"],
              ["IPP", "인쇄 작업 전달", "프린터 IP로 접속 확인"],
              ["같은 서브넷", "기기 간 직접 통신", "PC와 프린터 IP 대역 비교"],
              ["프린터 지원", "AirPrint 프로토콜 지원", "모델 사양 확인"]
            ]
          }
       ]
      },
      {
        id: "check",
        heading: "확인 순서",
        blocks: [
          {
            type: "steps",
            items: [
              "아이폰·맥과 프린터가 같은 Wi-Fi에 연결되어 있는지 확인합니다.",
              "프린터 사양에서 AirPrint 지원 여부를 확인합니다.",
              "VPN과 개인정보 보호 릴레이를 잠시 끄고 다시 검색합니다.",
              "공유기의 무선 격리와 게스트 네트워크 설정을 확인합니다.",
              "프린터와 공유기를 껐다가 순서대로 다시 켭니다.",
              "아이폰은 프린터 목록을 새로 고치고, 맥은 프린터 및 스캐너에서 다시 추가합니다."
            ]
          }
        ]
      },
      {
        id: "router",
        heading: "공유기 설정에서 볼 것",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/mac-airprint-not-working-photo-2.webp",
              alt: "잉크 카트리지나 토너 상태도 인쇄 실패의 흔한 원인입니다. 오류 문구가 없다고 정상은 아닙니다.",
              caption: "잉크 카트리지나 토너 상태도 인쇄 실패의 흔한 원인입니다. 오류 문구가 없다고 정상은 아닙니다.",
              credit: "사진: It Services Eu 9278798 / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "list",
            items: [
              "무선 격리(AP isolation): 켜져 있으면 기기끼리 통신할 수 없습니다.",
              "멀티캐스트/Bonjour: 일부 공유기는 멀티캐스트를 기본으로 막습니다.",
              "게스트 네트워크: 프린터가 게스트망에 있으면 메인망 기기에서 보이지 않습니다.",
              "2.4GHz·5GHz 분리: 두 기기가 같은 대역인지 확인합니다.",
              "방화벽 수준: 높은 보안 단계에서 로컬 통신이 막히는 모델이 있습니다."
            ]
          }
        ]
      },
      {
        id: "manual",
        heading: "IP로 직접 추가하기",
        blocks: [
          {
            type: "p",
            text: "자동 검색이 계속 실패하면 프린터 IP를 확인해 직접 추가합니다. 프린터 설정 페이지에서 네트워크 정보를 인쇄하거나, 공유기 관리 화면의 연결 기기 목록에서 확인할 수 있습니다."
          },
          {
            type: "steps",
            items: [
              "프린터의 IP 주소를 확인하고 공유기에서 고정 IP로 지정합니다.",
              "맥: 시스템 설정 → 프린터 및 스캐너 → 프린터 추가 → IP 탭을 엽니다.",
              "주소에 IP를 입력하고 프로토콜을 IPP로 선택합니다.",
              "사용 중인 프린터 소프트웨어를 선택하고 추가합니다.",
              "아이폰은 IP 직접 추가가 제한되므로, 같은 네트워크에서 검색되도록 설정을 조정합니다."
            ]
          }
        ]
      },
      {
        id: "app",
        heading: "제조사 앱을 쓰는 경우",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/mac-airprint-not-working-photo-3.webp",
              alt: "같은 사무실 다른 기기에서 인쇄가 되면 프린터가 아니라 맥의 대기열 문제입니다.",
              caption: "같은 사무실 다른 기기에서 인쇄가 되면 프린터가 아니라 맥의 대기열 문제입니다.",
              credit: "사진: Mikhail Nilov / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "AirPrint를 지원하지 않는 프린터는 제조사 앱으로 인쇄합니다. 앱이 프린터를 찾지 못하면 앱의 네트워크 권한이 허용되어 있는지, 프린터가 같은 네트워크에 있는지 확인하세요. 아이폰의 '로컬 네트워크' 권한이 꺼져 있으면 검색이 되지 않습니다."
          }
        ]
      }
    ],
    howTo: {
      name: "AirPrint 프린터를 다시 찾는 방법",
      steps: [
        "기기와 프린터가 같은 Wi-Fi에 있는지 확인합니다.",
        "프린터가 AirPrint를 지원하는지 사양을 확인합니다.",
        "VPN과 개인정보 보호 릴레이를 끕니다.",
        "공유기의 무선 격리와 멀티캐스트 설정을 확인합니다.",
        "프린터와 공유기를 재시작합니다.",
        "맥에서는 IP로 직접 프린터를 추가합니다."
      ]
    },
    faq: [
      {
        q: "아이폰에서 프린터가 아예 보이지 않습니다.",
        a: "같은 Wi-Fi인지, 프린터가 AirPrint를 지원하는지, 공유기의 무선 격리가 꺼져 있는지 확인하세요. VPN이나 개인정보 보호 릴레이가 켜져 있으면 검색이 막힐 수 있습니다."
      },
      {
        q: "AirPrint를 지원하지 않는 프린터는 어떻게 인쇄하나요?",
        a: "제조사 앱을 설치해 인쇄하거나, 프린터를 지원하는 컴퓨터를 거쳐 인쇄해야 합니다. 아이폰의 '로컬 네트워크' 권한이 허용되어 있어야 앱이 프린터를 찾을 수 있습니다."
      },
      {
        q: "같은 Wi-Fi인데 왜 검색이 안 되나요?",
        a: "같은 이름의 Wi-Fi라도 2.4GHz와 5GHz가 분리되어 있거나, 게스트 네트워크에 연결되어 있으면 서로 보이지 않습니다. 공유기 관리 화면에서 두 기기의 네트워크를 확인하세요."
      },
      {
        q: "인쇄가 시작되다가 멈춥니다.",
        a: "대기열에 실패한 작업이 남아 있을 수 있습니다. 프린터 전원을 껐다 켜고, 맥에서는 프린터 및 스캐너에서 대기열을 비운 뒤 다시 인쇄해 보세요."
      }
    ],
    sources: [
      { publisher: "Apple Support", title: "AirPrint 프린터 사용하기", url: "https://support.apple.com/ko-kr" },
      { publisher: "Apple Support", title: "Mac에서 프린터 추가 및 관리", url: "https://support.apple.com/ko-kr/guide/mac-help" },
      { publisher: "HP Support", title: "AirPrint 연결 문제 해결", url: "https://support.hp.com" }
    ],
    related: ["scanner-not-found-network", "windows-printer-offline", "printer-paper-jam"],
    image: { src: "/blog/mac-airprint-not-working.svg", alt: "아이폰과 맥에서 AirPrint 프린터를 다시 찾는 과정을 나타낸 그림" },
    hashtags: ["#AirPrint", "#아이폰프린터", "#맥프린터", "#Bonjour", "#프린터검색", "#FIXWORLD"]
  }
];

/**
 * The published list is the first batch plus the second editorial batch.
 * Keeping the batches separate lets a new guide be reviewed in its own file.
 */
export const blogPosts: BlogPost[] = [...basePosts, ...batch2Posts, ...batch3Posts, ...batch4Posts, ...batch5Posts, ...batch6Posts, ...batch7Posts, ...batch8Posts, ...batch9Posts, ...batch10Posts, ...batch11Posts, ...batch12Posts, ...batch13Posts, ...batch14Posts, ...batch15Posts, ...batch16Posts].map(applyUpgradeP3).map(applyUpgradeP4).map(applyUpgradeP5);

export function blogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function relatedPosts(post: BlogPost): BlogPost[] {
  return post.related.map((slug) => blogPost(slug)).filter((item): item is BlogPost => Boolean(item));
}

export function sortedPosts(): BlogPost[] {
  return [...blogPosts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : a.slug.localeCompare(b.slug)));
}

export function postPath(slug: string): string {
  return `/blog/${slug}`;
}

/** 세부 디렉토리 20개 — 글 주소는 그대로 두고 허브만 /blog/category/{slug}로 모은다. */
export {
  GUIDE_CATEGORIES,
  guideCategory,
  guideCategoryOfPost,
  guideCategoryPath,
  emptyGuideCategories,
  type GuideCategory,
} from "./blog-categories.ts";

export function postsInCategory(categorySlug: string): BlogPost[] {
  const category = guideCategoryBySlug(categorySlug);
  if (!category) return [];
  const wanted = new Set(category.posts);
  return sortedPosts().filter((post) => wanted.has(post.slug));
}

function guideCategoryBySlug(slug: string) {
  return GUIDE_CATEGORIES.find((category) => category.slug === slug);
}

export function isoDate(date: string): string {
  return `${date}T09:00:00+09:00`;
}

export function breadcrumbJsonLd(post?: BlogPost) {
  const items = [
    { name: "FIX WORLD", item: `${blogOrigin}/en` },
    { name: "가이드", item: `${blogOrigin}/blog` },
    ...(post ? [{ name: post.title, item: `${blogOrigin}${postPath(post.slug)}` }] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({ "@type": "ListItem", position: index + 1, name: entry.name, item: entry.item })),
  };
}

export function articleJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    inLanguage: "ko-KR",
    datePublished: isoDate(post.publishedAt),
    dateModified: isoDate(post.reviewedAt),
    mainEntityOfPage: { "@type": "WebPage", "@id": `${blogOrigin}${postPath(post.slug)}` },
    author: { "@type": "Organization", name: "FIX WORLD", url: `${blogOrigin}/en` },
    publisher: {
      "@type": "Organization",
      name: "FIX WORLD",
      url: blogOrigin,
      logo: { "@type": "ImageObject", url: `${blogOrigin}/brand/fix-world-logo-web.webp` },
    },
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    timeRequired: `PT${post.readingMinutes}M`,
    image: [`${blogOrigin}${post.image.src}`],
    isAccessibleForFree: true,
  };
}

export function howToJsonLd(post: BlogPost) {
  if (!post.howTo) return null;
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: post.howTo.name,
    description: post.description,
    inLanguage: "ko-KR",
    totalTime: `PT${post.readingMinutes}M`,
    ...(post.howTo.tools ? { tool: post.howTo.tools.map((name) => ({ "@type": "HowToTool", name })) } : {}),
    step: post.howTo.steps.map((text, index) => ({ "@type": "HowToStep", position: index + 1, text })),
  };
}

export function faqJsonLd(post: BlogPost) {
  if (post.faq.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faq.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: { "@type": "Answer", text: entry.a },
    })),
  };
}

export function blogIndexJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "FIX WORLD 가이드",
    description: blogChrome.indexLead,
    inLanguage: "ko-KR",
    url: `${blogOrigin}/blog`,
    publisher: { "@type": "Organization", name: "FIX WORLD", url: blogOrigin },
    blogPost: sortedPosts().map((post) => ({ "@type": "BlogPosting", headline: post.title, url: `${blogOrigin}${postPath(post.slug)}`, datePublished: isoDate(post.publishedAt) })),
  };
}
