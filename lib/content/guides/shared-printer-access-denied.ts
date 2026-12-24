import type { BlogPost } from "../blog.ts";

// 2026-12-11 guide. Written for the person who sees 0x0000011b when they open a
// shared printer on another desk's PC. The order is: confirm the printer itself
// works, then check the sharing PC, then secure ways to connect, and only last
// the registry workaround, which is stated with its risk.
export const sharedPrinterAccessDenied: BlogPost = {
  slug: "shared-printer-access-denied",
  title: "공유 프린터에 접근이 거부될 때(0x0000011b): 원인과 안전한 연결 순서",
  description:
    "옆자리 PC에 연결된 프린터를 열면 'Windows에서 프린터에 연결할 수 없습니다(0x0000011b)'가 뜨는 경우가 있습니다. 프린터 자체가 정상인지, 공유 설정이 막혔는지, 보안 업데이트 뒤 인증 방식이 바뀐 것인지를 차례로 갈라내고, 레지스트리를 건드리지 않고 해결하는 순서를 정리했습니다.",
  category: "네트워크",
  publishedAt: "2026-12-11",
  reviewedAt: "2026-12-11",
  readingMinutes: 9,
  keywords: [
    "0x0000011b",
    "공유 프린터 연결 안됨",
    "윈도우 프린터 공유 오류",
    "프린터 접근 거부",
    "네트워크 프린터 추가",
    "RpcAuthnLevelPrivacyEnabled"
  ],
  appliesTo:
    "같은 사무실이나 집에서 다른 PC에 USB로 연결된 프린터를 '공유'로 열 때 오류 코드 0x0000011b가 뜨는 경우. 프린터가 네트워크에 직접 물려 있는 모델이라면 아래 3단계(IP로 직접 추가)가 더 간단합니다.",
  safety: [
    "인터넷에 공개된 레지스트리 우회 값(RpcAuthnLevelPrivacyEnabled=0)은 공유 프린터 취약점을 다시 여는 설정입니다. 사내망이 아니면 권하지 않습니다.",
    "프린터를 공유하는 PC의 관리자 계정이 필요합니다. 회사 PC라면 전산 담당자에게 먼저 알립니다.",
    "드라이버를 내려받을 때는 제조사 공식 페이지에서 모델명과 운영체제를 정확히 맞춥니다. 출처가 불분명한 드라이버 팩은 쓰지 않습니다."
  ],
  summary: [
    "0x0000011b는 프린터 고장이 아니라 '공유 연결을 받아 주는 PC와의 인증이 맞지 않는다'는 뜻입니다. 프린터 자체 테스트 인쇄가 되면 프린터는 정상입니다.",
    "윈도우 보안 업데이트 이후 공유 프린터 연결에 인증을 요구하는 설정이 기본이 되면서, 예전처럼 '공유 이름'만으로 붙던 방식이 막히는 조합이 생겼습니다.",
    "가장 안전한 순서는 ① 공유 PC에서 로컬 인쇄 확인 ② 자격 증명을 저장해 연결 ③ 프린터가 네트워크 모델이면 IP로 직접 추가입니다.",
    "레지스트리 값을 바꾸는 방법은 마지막 수단입니다. 출처와 위험을 확인하고, 가능하면 프린터를 네트워크에 직접 물리는 편이 오래 갑니다."
  ],
  sections: [
    {
      id: "what-code-means",
      heading: "0x0000011b가 뜻하는 것",
      blocks: [
        {
          type: "figure",
          image: {
            src: "/blog/shared-printer-access-denied-photo-1.webp",
            alt: "공유 프린터에 접근이 거부되면 인쇄 서버 역할을 하는 PC가 켜져 있는지부터 봅니다.",
            caption: "공유 프린터에 접근이 거부되면 인쇄 서버 역할을 하는 PC가 켜져 있는지부터 봅니다.",
            credit: "사진: Mikhail Nilov / Pexels",
            width: 1280,
            height: 800
          }
        },
        {
          type: "p",
          text: "이 오류는 프린터가 고장 났다는 신호가 아닙니다. 다른 PC에 붙은 프린터를 '공유'라는 방식으로 빌려 쓰는 과정에서, 연결을 받아 주는 쪽(인쇄 서버 역할을 하는 PC)이 이 요청을 받아들이지 않았다는 뜻입니다. 그래서 프린터 앞에 가서 직접 인쇄하면 멀쩡하게 나오는 경우가 많습니다."
        },
        {
          type: "p",
          text: "원인은 대개 세 갈래입니다. 인쇄 서버 PC가 꺼져 있거나 잠들어 있는 경우, 공유 설정이나 권한이 막힌 경우, 보안 업데이트로 인증 방식이 바뀌어 예전 연결 정보가 통하지 않는 경우입니다. 이 셋을 순서대로 지우면 남는 것은 설정 하나뿐입니다."
        },
        {
          type: "note",
          title: "먼저 5초 확인",
          text: "프린터를 공유하는 PC가 켜져 있고 같은 네트워크에 있는지 확인합니다. 그 PC에서 인쇄가 되는지도 함께 봅니다. 여기서 갈리면 절반은 끝난 것입니다."
        }
      ]
    },
    {
      id: "local-first",
      heading: "프린터와 공유 PC를 먼저 살핍니다",
      blocks: [
        {
          type: "figure",
          image: {
            src: "/blog/shared-printer-access-denied-photo-2.webp",
            alt: "공유 프린터 문제는 인쇄 서버 PC와 클라이언트 PC 양쪽 설정을 함께 봐야 합니다.",
            caption: "공유 프린터 문제는 인쇄 서버 PC와 클라이언트 PC 양쪽 설정을 함께 봐야 합니다.",
            credit: "사진: fauxels / Pexels",
            width: 1280,
            height: 800
          }
        },
        {
          type: "steps",
          items: [
            "공유하는 PC에서 프린터로 직접 테스트 인쇄를 합니다. 여기서 실패하면 공유 문제가 아니라 프린터·드라이버 문제입니다.",
            "그 PC의 설정 → Bluetooth 및 장치 → 프린터 및 스캐너에서 프린터 속성 → 공유 탭을 열어 '이 프린터 공유'가 켜져 있는지 확인합니다.",
            "같은 화면의 '네트워크 및 공유 센터'에서 네트워크 검색과 파일 및 프린터 공유가 켜져 있는지 봅니다.",
            "두 PC가 같은 공유기에 붙어 있는지 확인합니다. 게스트 와이파이나 다른 대역이면 서로 보이지 않습니다.",
            "공유 PC가 절전으로 잠들면 연결이 끊깁니다. 전원 설정에서 절전 해제를 확인합니다."
          ]
        },
        {
          type: "table",
          caption: "증상별로 먼저 볼 곳",
          head: ["증상", "먼저 볼 곳", "다음에 볼 곳"],
          rows: [
            ["프린터 앞에서도 인쇄 안 됨", "프린터 전원·용지·오류등", "드라이버 재설치"],
            ["공유 PC에서는 되고 내 PC만 안 됨", "내 PC의 자격 증명", "공유 권한"],
            ["목록에 프린터가 아예 안 보임", "네트워크 검색·같은 대역", "방화벽"],
            ["연결은 되는데 인쇄가 멈춤", "대기열·스풀러", "포트 설정"],
            ["업데이트 직후부터 안 됨", "최근 보안 업데이트", "인증 방식·자격 증명"]
          ]
        }
      ]
    },
    {
      id: "credential-connect",
      heading: "자격 증명을 저장해 연결하기",
      blocks: [
        {
          type: "p",
          text: "보안 업데이트 이후에는 공유 프린터를 열 때 계정 확인을 요구하는 경우가 늘었습니다. 이때 한 번 제대로 인증해 두면 다음부터는 조용히 붙습니다. 문제는 오류 창이 뜨는 순간에는 입력할 기회가 없다는 점입니다."
        },
        {
          type: "steps",
          items: [
            "제어판 → 사용자 계정 → 자격 증명 관리자 → Windows 자격 증명을 엽니다.",
            "Windows 자격 증명 추가를 눌러 네트워크 주소에 \\\\공유PC이름 또는 공유 PC의 IP를 넣습니다.",
            "사용자 이름과 암호에 공유 PC의 계정을 넣습니다. 마이크로소프트 계정이면 그 이메일과 암호입니다.",
            "프린터 추가 화면에서 '공유 프린터 이름으로 선택'이 아니라 '이름으로 공유 프린터 선택'에 \\\\공유PC이름\\프린터공유이름을 직접 입력합니다.",
            "연결되면 테스트 페이지를 한 장 인쇄해 대기열까지 확인합니다."
          ]
        },
        {
          type: "note",
          title: "이름보다 IP가 덜 흔들립니다",
          text: "공유 PC의 컴퓨터 이름은 네트워크에서 늦게 풀리거나 바뀌기도 합니다. 고정 IP나 DHCP 예약을 걸어 두고 IP로 연결하면 같은 오류가 반복되는 일이 줄어듭니다."
        }
      ]
    },
    {
      id: "direct-ip",
      heading: "프린터를 네트워크에 직접 붙이기",
      blocks: [
        {
          type: "figure",
          image: {
            src: "/blog/shared-printer-access-denied-photo-3.webp",
            alt: "프린터가 네트워크 모델이라면 PC 공유 대신 IP로 직접 추가하는 편이 안정적입니다.",
            caption: "프린터가 네트워크 모델이라면 PC 공유 대신 IP로 직접 추가하는 편이 안정적입니다.",
            credit: "사진: Christina Morillo / Pexels",
            width: 1280,
            height: 800
          }
        },
        {
          type: "p",
          text: "프린터에 유선 랜 포트나 와이파이 기능이 있다면, 애초에 PC를 거치지 않고 프린터를 네트워크에 직접 물리는 방법이 가장 안정적입니다. 공유 PC가 꺼져 있어도 인쇄가 되고, 인증 문제도 생기지 않습니다."
        },
        {
          type: "steps",
          items: [
            "프린터 조작부에서 네트워크 설정을 열어 IP 주소를 확인합니다. 대개 상태 정보 인쇄로도 볼 수 있습니다.",
            "브라우저 주소창에 그 IP를 넣어 프린터 설정 페이지가 열리는지 확인합니다.",
            "윈도우 설정 → 프린터 및 스캐너 → 장치 추가 → '수동으로 추가'에서 TCP/IP 포트를 고르고 IP를 넣습니다.",
            "공유기에 DHCP 예약을 걸어 프린터 IP가 바뀌지 않게 합니다.",
            "기존 공유 프린터 항목은 지웁니다. 같은 프린터가 두 이름으로 남으면 인쇄가 엉뚱한 곳으로 갑니다."
          ]
        },
        {
          type: "checklist",
          title: "직접 연결 후 확인할 것",
          items: [
            "공유 PC를 꺼도 인쇄가 된다",
            "프린터 IP가 재부팅 후에도 같다",
            "다른 PC에서도 같은 IP로 추가할 수 있다",
            "스캔 기능이 있으면 네트워크 스캔도 동작한다",
            "오래된 공유 프린터 항목이 목록에 남아 있지 않다"
          ]
        }
      ]
    },
    {
      id: "registry-last",
      heading: "레지스트리 방법은 마지막 수단입니다",
      blocks: [
        {
          type: "p",
          text: "인터넷 검색에서 가장 먼저 나오는 해결책은 레지스트리에 RpcAuthnLevelPrivacyEnabled 값을 0으로 넣는 것입니다. 이 방법은 실제로 오류를 없애지만, 공유 프린터를 통한 원격 코드 실행 취약점을 다시 열어 두는 설정입니다. 회사망이나 공용망에서는 권하지 않습니다."
        },
        {
          type: "warning",
          text: "레지스트리 값을 바꾸기 전에 두 PC 모두 최신 업데이트인지 확인하세요. 제조사나 마이크로소프트가 이후 업데이트로 같은 증상을 고친 경우가 있고, 그때는 값을 건드리지 않아도 해결됩니다."
        },
        {
          type: "p",
          text: "정말 필요하다면 ① 변경 전 값을 적어 두고 ② 적용 후 재부팅하고 ③ 인쇄가 되는지 확인한 뒤 ④ 가능한 한 빨리 원래 값으로 되돌리는 순서를 지킵니다. 이 설정은 인쇄 서버 역할을 하는 PC와 연결하는 PC 양쪽 모두에 적용해야 동작하는 경우가 많습니다."
        },
        {
          type: "table",
          caption: "세 가지 방법 비교",
          head: ["방법", "난이도", "유지비용", "보안"],
          rows: [
            ["자격 증명 저장 후 연결", "낮음", "PC 이름·IP가 바뀌면 재설정", "그대로"],
            ["프린터를 IP로 직접 추가", "중간", "DHCP 예약만 걸면 안정", "그대로"],
            ["레지스트리 우회", "중간", "업데이트 때마다 재확인", "취약점 노출"]
          ]
        }
      ]
    },
    {
      id: "cta",
      heading: "한 번 정리해 두면 반복되지 않습니다",
      blocks: [
        {
          type: "p",
          text: "공유 프린터 오류는 대개 같은 사무실에서 계속 반복됩니다. 프린터 IP를 고정하고, 연결 방법을 한 가지로 통일하고, 그 방법을 팀에 한 줄로 적어 두면 다음 사람이 같은 오류로 시간을 쓰지 않습니다."
        },
        {
          type: "links",
          title: "이어서 보면 좋은 가이드",
          items: [
            { href: "/blog/printer-fixed-ip-dhcp", label: "프린터 IP 고정, DHCP 예약과 수동 설정 중 무엇을 고를까" },
            { href: "/blog/windows-printer-offline", label: "윈도우에서 프린터가 오프라인으로 표시될 때" },
            { href: "/blog/wifi-printer-keeps-disconnecting", label: "와이파이 프린터 연결이 자꾸 끊길 때" }
          ]
        }
      ]
    }
  ],
  howTo: {
    name: "공유 프린터 0x0000011b를 안전하게 해결하는 순서",
    steps: [
      "공유하는 PC에서 직접 테스트 인쇄해 프린터 자체가 정상인지 확인합니다.",
      "두 PC가 같은 네트워크에 있고 네트워크 검색·프린터 공유가 켜져 있는지 확인합니다.",
      "자격 증명 관리자에 공유 PC의 계정을 등록하고 \\\\PC이름\\프린터이름으로 연결합니다.",
      "프린터가 네트워크 모델이면 IP로 직접 추가하고 DHCP 예약을 겁니다.",
      "그래도 안 되면 최신 업데이트를 확인하고, 레지스트리 방법은 위험을 감수할 때만 임시로 씁니다."
    ],
    tools: ["윈도우 설정", "제어판 자격 증명 관리자", "프린터 조작부"]
  },
  faq: [
    {
      q: "0x0000011b는 프린터가 고장 난 건가요?",
      a: "아닙니다. 다른 PC에 연결된 프린터를 공유로 빌려 쓰는 과정에서 인증이 맞지 않는다는 뜻입니다. 프린터 앞에서 직접 인쇄가 되면 프린터와 드라이버는 정상입니다."
    },
    {
      q: "레지스트리 값을 바꾸면 꼭 해결되나요?",
      a: "증상이 사라지는 경우가 많지만, 공유 프린터 취약점을 다시 여는 설정이라 보안상 권하지 않습니다. 자격 증명 등록이나 IP 직접 연결로 해결되는 경우가 더 많고, 그쪽이 오래 갑니다."
    },
    {
      q: "회사 PC인데 혼자 고쳐도 되나요?",
      a: "공유 설정과 레지스트리는 회사 보안 정책과 충돌할 수 있습니다. 자격 증명 등록까지는 대개 문제가 없지만, 레지스트리 변경은 전산 담당자에게 먼저 알리는 편이 안전합니다."
    }
  ],
  sources: [
    { publisher: "Microsoft Support", title: "Windows에서 프린터 연결 및 인쇄 문제 해결", url: "https://support.microsoft.com/windows" },
    { publisher: "Microsoft Learn", title: "Print and Document Services", url: "https://learn.microsoft.com/windows-server" },
    { publisher: "Microsoft Learn", title: "Windows 보안 업데이트 및 프린터 취약점 안내", url: "https://learn.microsoft.com/windows/release-health" }
  ],
  related: ["printer-fixed-ip-dhcp", "windows-printer-offline", "wifi-printer-keeps-disconnecting"],
  image: {
    src: "/blog/shared-printer-access-denied.svg",
    alt: "공유 프린터 접근 거부를 점검하는 순서를 9:16 포스터로 담은 그림"
  },
  hashtags: ["#공유프린터", "#프린터오류", "#0x0000011b", "#네트워크프린터", "#프린터공유", "#FIXWORLD"],
  recommendsHeading: "함께 보면 좋은 서비스",
  recommends: [
    {
      name: "BIZAITO",
      tagline: "온라인 세일즈맨 365 — 프랜차이즈·청소·에어컨·전국 지점·네트워크 사업자 전용몰 + 365일 자동 블로그·숏폼 영업 시스템 구축",
      body:
        "프린터와 네트워크를 정리하는 일은 매일 반복되는 업무의 작은 부분입니다. 진단 퍼널, 문의 접수, 결제, 블로그 발행까지 자동으로 돌리는 구성은 비자이토의 온라인 세일즈맨 365로 맞춤 제작합니다. 내 이름·내 도메인으로 전용몰과 365일 자동 블로그·숏폼 영업 시스템을 받을 수 있습니다.",
      points: [
        "프랜차이즈·청소·에어컨·전국 지점·네트워크 사업자 전용몰 구축",
        "365일 자동 블로그·숏폼 영업 시스템",
        "문의·결제·고객 안내를 한 화면으로 연결",
        "문의: support@bizaito.com"
      ],
      href: "https://www.bizaito.com?utm_source=fixworld&utm_medium=referral&utm_campaign=blog-shared-printer",
      cta: "맞춤 제작 안내 보기 →",
      screenshot: {
        src: "/blog/bizaito-store-products.webp",
        alt: "비자이토 스토어의 사업자 쇼핑몰과 그룹 패키지 상품 카드가 보이는 실제 화면"
      },
      logo: { src: "/blog/bizaito-mark.png", alt: "비자이토 로고" }
    },
    {
      name: "CHALLENZIA",
      tagline: "가입 없이 바로 하는 두뇌 게임",
      body:
        "점검을 마치고 머리를 식히고 싶다면, 눈썰미·기억력·계산력을 짧게 겨루는 챌린지아를 권합니다. 설치 없이 브라우저에서 시작하고, 모임에서 방을 만들어 같은 보드로 점수를 겨룰 수 있습니다.",
      points: ["가입·설치 없이 바로 시작", "눈썰미·기억력·계산력 3종", "방을 만들어 함께 겨루기"],
      href: "https://play.bizaito.com/?utm_source=fixworld&utm_medium=referral&utm_campaign=blog-shared-printer",
      cta: "바로 플레이하기 →",
      screenshot: { src: "/blog/challenzia-calc-screen.webp", alt: "챌린지아 계산력 게임의 실제 플레이 화면" },
      logo: { src: "/blog/challenzia-mark.png", alt: "챌린지아 로고" }
    }
  ]
};
