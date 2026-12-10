import type { BlogPost } from "../blog.ts";

export const macPrinterPpdMissing: BlogPost = {
  slug: "mac-printer-ppd-missing",
  title: "맥에서 프린터가 ‘사용 불가’로 보일 때: PPD와 대기열 재설정",
  description:
    "macOS 업데이트나 프린터 이동 후 ‘사용 불가’, ‘프린터 소프트웨어를 사용할 수 없음’이 뜨는 경우가 있습니다. AirPrint로 다시 추가하는 방법과 드라이버가 필요한 모델에서 PPD를 정리하는 순서를 정리했습니다.",
  category: "맥·iOS",
  publishedAt: "2026-12-06",
  reviewedAt: "2026-12-06",
  readingMinutes: 8,
  keywords: ["맥 프린터 사용 불가", "PPD 없음", "프린터 소프트웨어 사용 불가", "macOS 프린터 추가", "CUPS 대기열", "AirPrint 전환"],
  appliesTo: "맥에서 프린터 상태가 ‘사용 불가’로 표시되거나, 프린터를 추가할 때 ‘사용 가능한 소프트웨어가 없음’이 나오는 경우.",
  safety: [
    "대기열을 지우면 아직 인쇄되지 않은 작업이 사라집니다. 필요한 작업은 먼저 저장합니다.",
    "제조사 드라이버는 모델과 macOS 버전을 확인한 뒤 내려받습니다.",
    "회사 맥은 관리 정책으로 프린터 추가가 제한될 수 있으니 담당자에게 확인합니다."
  ],
  summary: [
    "맥의 ‘사용 불가’는 프린터가 꺼졌다는 뜻보다 저장된 대기열이 프린터를 찾지 못한다는 뜻인 경우가 많습니다.",
    "AirPrint를 지원하는 모델은 기존 대기열을 지우고 ‘기본’ 또는 ‘AirPrint’로 다시 추가하면 대부분 해결됩니다.",
    "드라이버가 필요한 모델은 최신 macOS용 드라이버를 설치한 뒤 ‘소프트웨어 선택’ 목록에 모델이 나타나는지 확인합니다.",
    "재추가 후에도 안 되면 같은 네트워크인지, VPN과 방화벽이 막고 있지 않은지 확인합니다."
  ],
  sections: [
    {
      id: "what-means",
      heading: "‘사용 불가’가 뜻하는 것",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/mac-printer-ppd-missing-photo-1.webp",
              alt: "맥에 프린터가 추가되지만 ‘사용 불가’로 보이면 대기열을 지우고 다시 잡는 편이 빠릅니다.",
              caption: "맥에 프린터가 추가되지만 ‘사용 불가’로 보이면 대기열을 지우고 다시 잡는 편이 빠릅니다.",
              credit: "사진: Tranmautritam / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "p",
          text: "맥은 프린터마다 대기열을 만들고 그 안에 연결 방법과 드라이버를 저장합니다. 프린터 주소가 바뀌거나 macOS 업데이트로 드라이버 구성이 달라지면 대기열이 프린터를 찾지 못해 ‘사용 불가’로 표시됩니다. 프린터 자체는 정상일 수 있습니다."
        },
        {
          type: "p",
          text: "프린터를 추가할 때 ‘사용 가능한 소프트웨어가 없음’이 나오는 것은 맥이 그 모델의 드라이버를 갖고 있지 않다는 뜻입니다. AirPrint 모델이라면 드라이버 없이 추가할 수 있으므로, 먼저 AirPrint로 시도하는 편이 빠릅니다."
        }
      ]
    },
    {
      id: "airprint-first",
      heading: "먼저 AirPrint로 다시 추가하기",
      blocks: [
        {
          type: "steps",
          items: [
            "시스템 설정 → 프린터 및 스캐너를 엽니다.",
            "문제가 되는 프린터를 선택하고 ‘프린터 제거’를 누릅니다.",
            "프린터 전원을 껐다 켜고 맥과 같은 Wi-Fi인지 확인합니다.",
            "‘프린터 추가’를 눌러 목록의 같은 모델을 고릅니다.",
            "‘사용’ 항목에서 ‘AirPrint’ 또는 ‘기본’을 선택합니다.",
            "테스트 페이지를 인쇄합니다."
          ]
        },
        {
          type: "note",
          title: "목록에 두 개가 보일 때",
          text: "같은 프린터가 Bonjour 항목과 IP 항목으로 각각 보일 수 있습니다. Bonjour를 먼저 고르고, 인쇄가 안 되면 IP 항목으로 추가해 보세요."
        }
      ]
    },
    {
      id: "ppd",
      heading: "PPD가 필요한 모델이라면",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/mac-printer-ppd-missing-photo-2.webp",
              alt: "애플 기기는 같은 네트워크에서 Bonjour로 프린터를 찾습니다. 검색이 안 되면 대역부터 봅니다.",
              caption: "애플 기기는 같은 네트워크에서 Bonjour로 프린터를 찾습니다. 검색이 안 되면 대역부터 봅니다.",
              credit: "사진: Pavel Danilyuk / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "p",
          text: "AirPrint를 지원하지 않는 프린터는 제조사 드라이버(PPD)가 필요합니다. 제조사 홈페이지에서 모델명과 macOS 버전을 정확히 고른 뒤 설치하세요. 설치 후 ‘프린터 추가’의 ‘소프트웨어 선택’ 목록에 해당 모델이 보이면 정상입니다."
        },
        {
          type: "table",
          caption: "상황별 선택",
          head: ["상황", "권장 연결", "비고"],
          rows: [
            ["AirPrint 지원 모델", "Bonjour + AirPrint", "드라이버 설치 불필요"],
            ["AirPrint 미지원, 최신 드라이버 있음", "IP + 제조사 PPD", "고정 IP 권장"],
            ["구형 모델, 최신 드라이버 없음", "구형 드라이버 또는 대체 앱", "제조사 지원 종료 여부 확인"],
            ["회사 공용 프린터", "관리자가 배포한 대기열", "임의 설정 금지"]
          ]
        }
      ]
    },
    {
      id: "reset",
      heading: "대기열과 인쇄 시스템 정리",
      blocks: [
        {
          type: "p",
          text: "대기열을 여러 번 만들었다 지우면 예전 설정이 남아 충돌할 수 있습니다. 프린터 및 스캐너에서 쓰지 않는 대기열을 모두 지우고, 필요하면 인쇄 시스템을 재설정합니다. 재설정은 저장된 모든 프린터를 지우므로 사용 중인 목록을 먼저 적어 두세요."
        },
        {
          type: "warning",
          text: "‘인쇄 시스템 재설정’은 macOS 버전에 따라 위치가 다릅니다. 프린터 목록에서 Control 키를 누른 채 클릭하면 나타나는 경우가 많고, 회사 맥에서는 정책으로 숨겨질 수 있습니다."
        },
        {
          type: "checklist",
          title: "재설정 후 확인",
          items: [
            "사용할 프린터만 다시 추가했다.",
            "프린터 상태가 ‘대기 중’으로 바뀌었다.",
            "테스트 페이지가 정상적으로 나왔다.",
            "스캔이 필요한 경우 스캔도 따로 확인했다.",
            "대기열 이름을 알아보기 쉽게 바꿨다."
          ]
        }
      ]
    },
    {
      id: "network",
      heading: "프린터가 계속 보이지 않을 때",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/mac-printer-ppd-missing-photo-3.webp",
              alt: "맥과 프린터를 같은 공유기에 두면 AirPrint와 일반 드라이버 모두 안정적입니다.",
              caption: "맥과 프린터를 같은 공유기에 두면 AirPrint와 일반 드라이버 모두 안정적입니다.",
              credit: "사진: Tranmautritam / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "p",
          text: "같은 Wi-Fi인데도 목록에 안 나오면 VPN, 개인정보 보호 릴레이, 공유기의 무선 격리를 확인하세요. 맥과 프린터가 다른 대역에 있거나 게스트 네트워크에 있으면 Bonjour 검색이 되지 않습니다."
        },
        {
          type: "p",
          text: "자동 검색이 계속 실패하면 프린터 IP로 추가합니다. 맥의 ‘프린터 추가 → IP’에서 주소를 입력하고 프로토콜을 IPP로 고르세요. IP가 바뀌지 않도록 공유기에서 예약해 두면 재발이 줄어듭니다."
        }
      ]
    }
  ],
  howTo: {
    name: "맥에서 ‘사용 불가’ 프린터 다시 연결하기",
    steps: [
      "프린터 및 스캐너에서 문제 프린터를 제거합니다.",
      "프린터와 맥이 같은 Wi-Fi에 있는지 확인합니다.",
      "프린터 추가에서 같은 모델을 Bonjour로 추가합니다.",
      "사용 소프트웨어를 AirPrint로 지정합니다.",
      "테스트 페이지를 인쇄합니다.",
      "안 되면 제조사 PPD를 설치하거나 IP로 추가합니다."
    ]
  },
  faq: [
    {
      q: "‘프린터 소프트웨어를 사용할 수 없음’이라고 나옵니다.",
      a: "맥에 해당 모델 드라이버가 없거나 설치한 드라이버가 현재 macOS와 맞지 않는 경우입니다. AirPrint 지원 모델이면 AirPrint로 추가하고, 아니면 제조사에서 macOS 버전에 맞는 드라이버를 받으세요."
    },
    {
      q: "AirPrint로 추가했는데 인쇄가 시작되지 않습니다.",
      a: "대기열에 실패한 작업이 남아 있을 수 있습니다. 대기열을 열어 작업을 모두 취소하고, 프린터 전원을 껐다 켠 뒤 다시 인쇄해 보세요."
    },
    {
      q: "맥에서는 안 되고 아이폰에서는 됩니다.",
      a: "아이폰은 AirPrint를 쓰고 맥은 다른 드라이버를 쓰고 있을 수 있습니다. 맥의 대기열을 지우고 AirPrint로 다시 추가하면 같은 경로를 쓰게 됩니다."
    },
    {
      q: "프린터 제조사가 맥 드라이버 지원을 끝냈습니다.",
      a: "AirPrint 지원 여부를 먼저 확인하세요. 지원하지 않으면 제조사의 대체 앱이나 범용 PostScript 드라이버를 검토해야 하며, 인쇄 품질과 기능이 제한될 수 있습니다."
    }
  ],
  sources: [
    { publisher: "Apple Support", title: "Mac에서 프린터 추가 및 관리", url: "https://support.apple.com/ko-kr/guide/mac-help" },
    { publisher: "Apple Support", title: "AirPrint 프린터 사용하기", url: "https://support.apple.com/ko-kr" },
    { publisher: "HP Support", title: "macOS 프린터 드라이버 설치", url: "https://support.hp.com" }
  ],
  related: ["mac-airprint-not-working", "windows-update-printer-gone", "printer-fixed-ip-dhcp"],
  image: { src: "/blog/mac-printer-ppd-missing.svg", alt: "맥의 프린터 대기열과 AirPrint 재설정 과정을 나타낸 그림" },
  hashtags: ["#맥프린터", "#AirPrint", "#PPD", "#macOS", "#프린터사용불가", "#FIXWORLD"]
};
