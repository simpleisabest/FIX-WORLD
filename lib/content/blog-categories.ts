/**
 * 가이드 세부 디렉토리 — 20개.
 *
 * 프린터·스캐너·네트워크·윈도우/맥에서 반복되는 문제를 20개 주제로 나눈다.
 * 글 주소(`/blog/{slug}`)는 그대로 두고, 디렉토리는 `/blog/category/{slug}`로 모은다.
 * 각 디렉토리는 최소 한 편의 가이드를 갖는다.
 */
export type GuideCategory = {
  slug: string;
  name: string;
  group: string;
  /** 디렉토리 한 줄 소개 */
  lead: string;
  /** 메타 설명(150자 내외) */
  description: string;
  /** 디렉토리 상단 문단 */
  intro: string[];
  keywords: string[];
  /** 이 디렉토리에 들어가는 글의 slug */
  posts: string[];
};

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    slug: "paper-jam",
    name: "용지 걸림",
    group: "프린터 기본",
    lead: "찢어지기 전에 빼는 순서",
    description: "용지가 걸렸을 때 찢지 않고 빼는 순서, 다시 걸리지 않게 용지와 롤러를 정리하는 방법을 정리했어요.",
    intro: [
      "용지 걸림은 프린터 고장 중 가장 흔하고, 가장 많이 망치는 지점이에요. 급하게 잡아당기면 찢어진 조각이 안쪽에 남아서 다음 인쇄부터 계속 걸려요.",
      "전원을 끄고, 어느 방향으로 당겨야 하는지 확인하고, 남은 조각을 찾는 순서를 다뤄요.",
    ],
    keywords: ["프린터 용지 걸림", "용지 찢어짐", "롤러 청소", "급지"],
    posts: ["printer-paper-jam"],
  },
  {
    slug: "printer-offline",
    name: "프린터 오프라인",
    group: "프린터 기본",
    lead: "‘오프라인’ 표시가 뜻하는 것",
    description: "프린터가 오프라인으로 뜰 때 전원·연결·대기열을 차례로 확인하는 순서와, 임시 해결과 근본 해결을 구분했어요.",
    intro: [
      "프린터가 꺼져 있지 않은데도 '오프라인'으로 보이는 경우가 많아요. 윈도우가 마지막으로 본 상태를 그대로 보여 주기 때문이에요.",
      "전원과 케이블, 대기열, 포트 순서로 확인하는 법을 다뤄요.",
    ],
    keywords: ["프린터 오프라인", "프린터 연결 안 됨", "인쇄 대기열", "프린터 포트"],
    posts: ["windows-printer-offline", "printer-offline-spooler-fix"],
  },
  {
    slug: "spooler",
    name: "인쇄 대기열·스풀러",
    group: "프린터 기본",
    lead: "멈춘 작업을 안전하게 지우기",
    description: "인쇄 대기열이 멈췄을 때 스풀러를 안전하게 다시 시작하고, 남은 작업 파일을 지우는 순서를 정리했어요.",
    intro: [
      "인쇄를 눌렀는데 아무 일도 안 일어나고 대기열만 쌓이는 경우, 범인은 대개 스풀러 서비스예요.",
      "서비스를 끄고 파일을 지우고 다시 켜는 순서를 다뤄요.",
    ],
    keywords: ["인쇄 대기열", "스풀러", "인쇄 안 됨", "Print Spooler"],
    posts: ["windows-print-spooler-stuck", "print-cancel-job-stuck"],
  },
  {
    slug: "printer-network",
    name: "프린터 네트워크",
    group: "프린터 연결",
    lead: "IP가 바뀌면 프린터가 사라진다",
    description: "프린터 IP가 바뀌거나 와이파이가 끊길 때, 고정 IP와 대역 확인으로 다시 연결하는 방법을 정리했어요.",
    intro: [
      "프린터는 공유기에서 IP를 받아 쓰기 때문에, 공유기가 재부팅되면 주소가 바뀌고 컴퓨터는 예전 주소로 찾아요.",
      "고정 IP를 잡아 주는 방법과, 끊김을 줄이는 순서를 다뤄요.",
    ],
    keywords: ["프린터 IP", "프린터 고정 IP", "와이파이 프린터", "프린터 끊김"],
    posts: ["printer-fixed-ip-dhcp", "wifi-printer-keeps-disconnecting"],
  },
  {
    slug: "router-change",
    name: "공유기 교체",
    group: "프린터 연결",
    lead: "공유기를 바꾼 뒤 프린터만 안 될 때",
    description: "공유기를 새로 바꾼 뒤 프린터만 오프라인이 될 때, 대역과 서브넷을 맞추는 순서를 정리했어요.",
    intro: [
      "공유기를 바꾸면 와이파이 이름과 대역이 달라져요. 컴퓨터는 새 공유기에 붙었는데 프린터는 예전 대역에 남아 있으면 서로 못 봐요.",
      "대역을 맞추고 프린터를 다시 잡는 순서를 다뤄요.",
    ],
    keywords: ["공유기 교체 프린터", "같은 대역", "서브넷", "프린터 재설정"],
    posts: ["router-change-printer-offline", "new-router-printer-nas-gone"],
  },
  {
    slug: "shared-printer",
    name: "공유 프린터",
    group: "프린터 연결",
    lead: "0x0000011b 오류",
    description: "공유 프린터에 접근이 거부될 때(0x0000011b) 원인과, 보안을 낮추지 않고 연결하는 순서를 정리했어요.",
    intro: [
      "윈도우 업데이트 뒤 공유 프린터에서 0x0000011b가 뜨는 일이 반복돼요. 보안 패치와 드라이버 문제가 겹쳐서 생겨요.",
      "레지스트리를 함부로 건드리지 않고 연결하는 순서를 다뤄요.",
    ],
    keywords: ["0x0000011b", "공유 프린터 오류", "프린터 접근 거부", "RPC"],
    posts: ["shared-printer-access-denied"],
  },
  {
    slug: "print-quality",
    name: "인쇄 품질",
    group: "프린터 관리",
    lead: "줄·얼룩·번짐",
    description: "레이저 프린터에 세로 줄이나 얼룩이 생길 때, 토너·드럼·정착기 중 어디를 먼저 볼지 정리했어요.",
    intro: [
      "같은 줄이 계속 같은 위치에 찍히면 드럼이나 롤러처럼 회전하는 부품이 원인이에요. 줄 간격을 재면 범인을 좁힐 수 있어요.",
      "증상별로 확인 순서를 다뤄요.",
    ],
    keywords: ["레이저 프린터 줄", "인쇄 얼룩", "드럼", "토너"],
    posts: ["laser-print-smudge-streaks", "printer-color-only-grayscale-print", "printer-duplex-one-side-only"],
  },
  {
    slug: "driver-update",
    name: "드라이버·업데이트",
    group: "프린터 관리",
    lead: "윈도우 업데이트 뒤 프린터가 사라졌다",
    description: "윈도우 업데이트 후 프린터가 목록에서 사라질 때, 드라이버와 업데이트 기록을 확인하는 순서를 정리했어요.",
    intro: [
      "업데이트가 프린터 드라이버를 새 버전으로 바꾸면서, 제조사 드라이버와 충돌하는 경우가 있어요.",
      "업데이트 기록을 확인하고 드라이버를 다시 잡는 순서를 다뤄요.",
    ],
    keywords: ["윈도우 업데이트 프린터", "프린터 드라이버", "프린터 사라짐", "드라이버 롤백"],
    posts: ["windows-update-printer-gone"],
  },
  {
    slug: "printer-care",
    name: "프린터 관리·소모품",
    group: "프린터 관리",
    lead: "토너·잉크·헤드 오래 쓰기",
    description: "토너와 잉크를 아끼고, 잉크젯 헤드 막힘을 풀고, 오래 안 쓸 때 보관하는 방법을 정리했어요.",
    intro: [
      "프린터는 고장보다 '안 써서' 망가지는 경우가 많아요. 잉크젯은 한 달만 방치해도 헤드가 막혀요.",
      "소모품을 아끼는 설정과, 막힌 헤드를 푸는 순서를 다뤄요.",
    ],
    keywords: ["토너 절약", "잉크젯 헤드 청소", "프린터 보관", "소모품"],
    posts: ["printer-ink-toner-care", "inkjet-long-unused-clog"],
  },
  {
    slug: "mac-print",
    name: "맥·아이폰 인쇄",
    group: "맥·모바일",
    lead: "AirPrint와 PPD",
    description: "맥과 아이폰에서 프린터를 찾지 못하거나 '사용 불가'로 보일 때, AirPrint와 PPD를 확인하는 순서를 정리했어요.",
    intro: [
      "맥에서는 프린터가 목록에 있어도 '사용 불가'로 뜨는 일이 있어요. 대기열과 PPD가 어긋나면 인쇄가 막혀요.",
      "AirPrint로 다시 찾는 법과, PPD를 재설정하는 순서를 다뤄요.",
    ],
    keywords: ["맥 프린터", "AirPrint", "PPD", "아이폰 인쇄"],
    posts: ["mac-airprint-not-working", "mac-printer-ppd-missing"],
  },
  {
    slug: "scanner-connect",
    name: "스캐너 연결",
    group: "스캐너",
    lead: "네트워크에서 스캐너가 안 보일 때",
    description: "네트워크 스캐너가 목록에 없을 때, 같은 대역·스캔 프로그램·방화벽을 확인하는 순서를 정리했어요.",
    intro: [
      "프린터는 되는데 스캔만 안 되는 경우, 스캔 프로그램이 쓰는 포트가 막혀 있을 수 있어요.",
      "같은 대역 확인부터 방화벽 예외까지 순서대로 다뤄요.",
    ],
    keywords: ["스캐너 인식", "네트워크 스캐너", "스캔 프로그램", "방화벽"],
    posts: ["scanner-not-found-network", "scan-not-registered-after-printer-change"],
  },
  {
    slug: "scan-quality",
    name: "스캔 화질",
    group: "스캐너",
    lead: "세로 줄과 색 번짐",
    description: "스캔한 이미지에 세로 줄이나 색 번짐이 생길 때, 유리·롤러·설정을 확인하는 순서를 정리했어요.",
    intro: [
      "스캔에 생기는 세로 줄은 대부분 유리판이나 롤러의 먼지 때문이에요. 프린터 쪽 문제와 헷갈리기 쉬워요.",
      "닦는 순서와 설정을 다뤄요.",
    ],
    keywords: ["스캔 줄", "스캔 얼룩", "스캐너 유리", "스캔 화질"],
    posts: ["scan-vertical-lines", "scan-blurry-skewed"],
  },
  {
    slug: "scan-ocr",
    name: "스캔·OCR",
    group: "스캐너",
    lead: "종이 문서를 검색되는 파일로",
    description: "스캔한 PDF에 한글 OCR을 넣어 검색되고 복사되는 문서로 만드는 순서와 인식률을 높이는 스캔 설정을 정리했어요.",
    intro: [
      "스캔만 하면 그림 파일이라 검색이 안 돼요. OCR을 넣어야 글자를 찾고 복사할 수 있어요.",
      "한글 OCR이 잘 되는 조건과, 결과를 확인하는 순서를 다뤄요.",
    ],
    keywords: ["PDF OCR", "한글 OCR", "스캔 PDF", "검색 가능한 PDF"],
    posts: ["scan-pdf-korean-ocr", "scan-pdf-file-too-large"],
  },
  {
    slug: "wifi-internet",
    name: "와이파이·인터넷",
    group: "네트워크",
    lead: "연결은 됐는데 인터넷이 안 될 때",
    description: "와이파이는 잡히는데 인터넷이 안 될 때, DNS와 게이트웨이 중 어디서 막혔는지 가르는 순서를 정리했어요.",
    intro: [
      "와이파이가 연결됐다는 표시와 인터넷이 된다는 것은 다른 이야기예요. 공유기까지만 붙고 바깥으로 못 나가는 상태가 흔해요.",
      "DNS인지 게이트웨이인지 가르는 순서를 다뤄요.",
    ],
    keywords: ["와이파이 인터넷 안 됨", "DNS", "게이트웨이", "공유기"],
    posts: ["wifi-connected-no-internet", "wifi-password-changed-devices", "wifi-connected-no-internet-check-order"],
  },
  {
    slug: "wifi-speed",
    name: "와이파이 속도",
    group: "네트워크",
    lead: "절반만 나오는 속도",
    description: "계약한 속도의 절반만 나올 때, 대역과 채널, 유선 비교로 원인을 좁히는 점검 순서를 정리했어요.",
    intro: [
      "속도가 느린 이유는 회선보다 공유기 설정과 거리인 경우가 많아요. 유선으로 재 보면 절반은 정리돼요.",
      "측정하고 원인을 좁히는 순서를 다뤄요.",
    ],
    keywords: ["와이파이 속도", "인터넷 느림", "5GHz", "채널"],
    posts: ["wifi-speed-half-slow", "wifi-weak-room-signal"],
  },
  {
    slug: "bluetooth",
    name: "블루투스 키보드·마우스",
    group: "주변기기",
    lead: "끊김과 입력 지연",
    description: "블루투스 키보드·마우스가 끊기거나 늦게 반응할 때, 전원·간섭·페어링을 확인하는 순서를 정리했어요.",
    intro: [
      "블루투스 끊김은 대부분 전원과 간섭이에요. USB 3.0 포트 옆에 리시버를 꽂으면 끊기기 쉬워요.",
      "무선과 블루투스를 구분하고, 간섭을 줄이는 순서를 다뤄요.",
    ],
    keywords: ["블루투스 끊김", "무선 마우스 지연", "2.4GHz 간섭", "페어링"],
    posts: ["bluetooth-keyboard-mouse-lag"],
  },
  {
    slug: "bluetooth-audio",
    name: "블루투스 오디오",
    group: "주변기기",
    lead: "이어폰 한쪽만 들릴 때",
    description: "블루투스 이어폰 한쪽에서만 소리가 날 때, 페어링 초기화·코덱·충전 접점을 확인하는 순서를 정리했어요.",
    intro: [
      "한쪽만 안 들리면 고장보다 접점과 페어링이 먼저예요. 케이스 접점을 닦고 초기화하면 대부분 돌아와요.",
      "초기화와 코덱 확인 순서를 다뤄요.",
    ],
    keywords: ["블루투스 이어폰 한쪽", "이어폰 초기화", "코덱", "충전 접점"],
    posts: ["bluetooth-earbuds-one-side-silent", "bluetooth-audio-video-sync"],
  },
  {
    slug: "laptop-power",
    name: "노트북 배터리·충전",
    group: "PC·노트북",
    lead: "충전이 안 될 때",
    description: "노트북이 충전되지 않을 때, 어댑터·케이블·포트·배터리 보호 설정을 확인하는 순서를 정리했어요.",
    intro: [
      "충전이 안 되는 이유는 어댑터 용량 부족부터 배터리 보호 모드까지 다양해요. 표시등과 설정부터 보면 빨라요.",
      "확인 순서를 다뤄요.",
    ],
    keywords: ["노트북 충전 안 됨", "어댑터", "USB-C 충전", "배터리 보호"],
    posts: ["laptop-battery-not-charging"],
  },
  {
    slug: "printer-buying",
    name: "프린터 고르기",
    group: "구매·준비",
    lead: "잉크젯과 레이저, 무엇을 살까",
    description: "가정·소규모 사무실에서 프린터를 고를 때 월 인쇄량·소모품·양면·무선을 기준으로 비교하는 방법을 정리했어요.",
    intro: [
      "프린터는 본체 가격보다 소모품 값이 오래 붙어요. 한 달에 몇 장 인쇄하는지부터 세면 답이 좁혀져요.",
      "인쇄량과 문서 종류로 기기를 고르는 기준을 다뤄요.",
    ],
    keywords: ["프린터 추천", "가정용 프린터", "레이저 프린터", "잉크젯 비교"],
    posts: ["choose-home-printer"],
  },
  {
    slug: "windows-setup",
    name: "윈도우 설정 복구",
    group: "PC·노트북",
    lead: "업데이트 뒤 설정이 바뀌었을 때",
    description: "윈도우 업데이트나 초기화 뒤 프린터·네트워크 설정이 바뀌었을 때, 되돌리는 순서를 정리했어요.",
    intro: [
      "업데이트는 보안을 위해 필요하지만, 프린터와 네트워크 설정을 조용히 바꿔 놓기도 해요.",
      "무엇이 바뀌었는지 확인하고 되돌리는 순서를 다뤄요.",
    ],
    keywords: ["윈도우 업데이트 설정", "네트워크 초기화", "프린터 설정 복구", "복원 지점"],
    posts: ["windows-update-settings-restore", "slow-boot-startup-apps", "usb-device-not-recognized-windows"],
  },
];

const bySlug = new Map(GUIDE_CATEGORIES.map((category) => [category.slug, category]));
const byPost = new Map<string, GuideCategory>();
for (const category of GUIDE_CATEGORIES) for (const slug of category.posts) byPost.set(slug, category);

export function guideCategory(slug: string): GuideCategory | undefined {
  return bySlug.get(slug);
}

export function guideCategoryOfPost(slug: string): GuideCategory | undefined {
  return byPost.get(slug);
}

export function guideCategoryPath(slug: string): string {
  return `/blog/category/${slug}`;
}

/** 20개 디렉토리가 모두 한 편 이상을 갖는지 테스트에서 확인한다. */
export function emptyGuideCategories(): string[] {
  return GUIDE_CATEGORIES.filter((category) => category.posts.length === 0).map((category) => category.slug);
}
