import type { BlogPost } from "../blog.ts";

export const routerChangePrinterOffline: BlogPost = {
  slug: "router-change-printer-offline",
  title: "공유기를 바꾼 뒤 프린터만 오프라인일 때: 대역부터 맞추는 순서",
  description:
    "인터넷은 잘 되는데 프린터만 안 된다면 새 공유기의 주소 대역과 Wi-Fi 설정이 원인일 수 있습니다. 프린터를 새 네트워크에 다시 연결하고, PC의 포트를 고치는 순서를 정리했습니다.",
  category: "네트워크",
  publishedAt: "2026-12-06",
  reviewedAt: "2026-12-06",
  readingMinutes: 7,
  keywords: ["공유기 교체 프린터", "프린터 오프라인", "공유기 바꾼 후 인쇄", "프린터 IP 대역", "네트워크 프린터 재설정", "프린터 안됨"],
  appliesTo: "공유기를 새로 설치하거나 통신사 장비를 바꾼 뒤, 인터넷은 되는데 프린터만 보이지 않거나 인쇄가 안 되는 경우.",
  safety: [
    "공유기 설정을 바꾸기 전에 새 공유기의 관리자 비밀번호를 확인합니다.",
    "프린터를 초기화하면 저장된 Wi-Fi 설정이 사라집니다. 가능하면 초기화 없이 진행합니다.",
    "통신사 장비는 임의로 설정을 바꾸지 말고 안내를 따릅니다."
  ],
  summary: [
    "공유기를 바꾸면 내부 IP 대역이 달라질 수 있습니다. 프린터와 PC가 다른 대역에 있으면 서로 보이지 않습니다.",
    "새 Wi-Fi의 이름과 비밀번호가 이전과 같더라도, 프린터가 다시 연결되지 않았을 수 있습니다.",
    "프린터를 새 네트워크에 연결한 뒤 PC의 프린터 포트를 새 IP로 고치면 대부분 해결됩니다.",
    "자주 반복된다면 프린터 IP를 공유기에 예약하고, 프린터용 2.4GHz SSID를 따로 두는 편이 안정적입니다."
  ],
  sections: [
    {
      id: "why",
      heading: "공유기 교체가 프린터를 끊는 이유",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/router-change-printer-offline-photo-4.webp",
              alt: "공유기를 바꾸면 대역이 달라져 프린터가 목록에서 사라집니다. 새 공유기의 주소 대역을 확인합니다.",
              caption: "공유기를 바꾸면 대역이 달라져 프린터가 목록에서 사라집니다. 새 공유기의 주소 대역을 확인합니다.",
              credit: "사진: Derveit / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "p",
          text: "공유기는 내부 기기에 주소를 나눠 줍니다. 이전 공유기가 192.168.0.x를 썼는데 새 공유기가 192.168.1.x를 쓰면, 프린터는 예전 주소를 그대로 갖고 있어도 PC는 새 대역에서만 찾습니다. 프린터 화면에는 연결됨으로 보이지만 PC에서는 오프라인입니다."
        },
        {
          type: "p",
          text: "SSID와 비밀번호가 같아도 마찬가지입니다. 프린터는 저장된 네트워크를 찾아 다시 붙지만, 새 공유기의 보안 방식이나 대역이 다르면 연결에 실패할 수 있습니다."
        }
      ]
    },
    {
      id: "reconnect",
      heading: "프린터를 새 네트워크에 연결하기",
      blocks: [
        {
          type: "steps",
          items: [
            "프린터의 네트워크 설정에서 현재 연결 상태와 IP를 확인합니다.",
            "‘무선 설정 마법사’ 또는 ‘Wi-Fi 설정’에서 새 공유기의 SSID를 고릅니다.",
            "비밀번호를 입력하고 연결이 완료될 때까지 기다립니다.",
            "네트워크 구성표를 인쇄해 새 IP와 대역을 확인합니다.",
            "PC와 같은 대역인지 비교합니다.",
            "PC의 프린터 포트를 새 IP로 수정합니다."
          ]
        },
        {
          type: "note",
          title: "WPS 버튼",
          text: "프린터와 공유기가 모두 WPS를 지원하면 버튼으로 연결할 수 있습니다. 다만 WPS를 꺼 둔 공유기도 많으니, 되지 않으면 설정 화면에서 직접 고르세요."
        }
      ]
    },
    {
      id: "port",
      heading: "PC의 프린터 포트 고치기",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/router-change-printer-offline-photo-5.webp",
              alt: "와이파이 이름과 비밀번호가 바뀌면 프린터는 조용히 연결을 잃습니다. 다시 잡아 줍니다.",
              caption: "와이파이 이름과 비밀번호가 바뀌면 프린터는 조용히 연결을 잃습니다. 다시 잡아 줍니다.",
              credit: "사진: Image Hunter 281453274 / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "p",
          text: "프린터는 새 주소를 받았는데 PC는 예전 주소를 보고 있으면 인쇄가 실패합니다. 설정 → 프린터 및 스캐너 → 프린터 속성 → 포트에서 새 IP를 가리키는 포트로 바꾸거나, ‘표준 TCP/IP 포트 추가’로 새로 만듭니다."
        },
        {
          type: "table",
          caption: "포트 상태별 조치",
          head: ["포트 표시", "상태", "조치"],
          rows: [
            ["WSD-xxxx", "자동 검색 포트", "검색이 안 되면 TCP/IP 포트로 교체"],
            ["192.168.0.25", "예전 대역 주소", "새 IP로 수정"],
            ["새 IP와 일치", "정상", "프린터 전원과 대기열 확인"],
            ["USB001", "USB 연결", "무선 문제와 무관"]
          ]
        }
      ]
    },
    {
      id: "guest",
      heading: "게스트 네트워크와 격리",
      blocks: [
        {
          type: "p",
          text: "새 공유기의 기본 설정이 게스트 네트워크를 켜 두거나, 무선 기기 간 통신을 막아 두는 경우가 있습니다. 프린터가 게스트망에 붙으면 메인 PC에서 보이지 않습니다. 프린터를 메인 SSID에 연결하고, 무선 격리를 꺼야 합니다."
        },
        {
          type: "checklist",
          title: "새 공유기 점검표",
          items: [
            "프린터가 메인 SSID에 연결되어 있다.",
            "무선 격리(AP isolation)가 꺼져 있다.",
            "프린터와 PC가 같은 대역에 있다.",
            "공유기 방화벽이 로컬 통신을 막지 않는다.",
            "프린터 IP가 DHCP 예약으로 고정되어 있다."
          ]
        }
      ]
    },
    {
      id: "prevent",
      heading: "다음 교체 때를 위한 정리",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/router-change-printer-offline-photo-1.webp",
              alt: "프린터의 무선 설정 화면에서 새 네트워크를 직접 골라 넣는 방법이 가장 확실합니다.",
              caption: "프린터의 무선 설정 화면에서 새 네트워크를 직접 골라 넣는 방법이 가장 확실합니다.",
              credit: "사진: Brettjordan / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "p",
          text: "공유기를 바꿀 때마다 같은 일이 반복되지 않게 하려면, 기기 목록과 IP를 표로 적어 두세요. 프린터는 DHCP 예약으로 고정하고, 가능하면 유선 LAN 포트에 연결하는 것이 가장 안정적입니다."
        },
        {
          type: "p",
          text: "프린터가 2.4GHz만 지원한다면 공유기에서 2.4GHz SSID를 따로 만들어 두세요. 5GHz 우선 설정이 프린터 연결을 방해하는 경우를 줄일 수 있습니다."
        }
      ]
    }
  ],
  howTo: {
    name: "공유기 교체 후 프린터 다시 연결하기",
    steps: [
      "프린터의 현재 네트워크 상태와 IP를 확인합니다.",
      "프린터를 새 공유기의 SSID에 연결합니다.",
      "구성표에서 새 IP와 대역을 확인합니다.",
      "PC의 프린터 포트를 새 IP로 바꿉니다.",
      "게스트 네트워크와 무선 격리를 확인합니다.",
      "테스트 페이지를 인쇄합니다."
    ]
  },
  faq: [
    {
      q: "새 공유기인데 Wi-Fi 이름이 예전과 같습니다.",
      a: "이름이 같아도 내부 주소 대역과 보안 설정이 다를 수 있습니다. 프린터를 새 네트워크에 다시 연결하고, PC의 포트가 새 IP를 가리키는지 확인하세요."
    },
    {
      q: "프린터가 새 공유기를 찾지 못합니다.",
      a: "프린터가 지원하는 대역(2.4GHz/5GHz)과 공유기 설정이 맞는지 확인하세요. 5GHz만 켜 둔 공유기라면 2.4GHz를 켜야 하는 모델이 있습니다."
    },
    {
      q: "프린터를 초기화해야 하나요?",
      a: "대부분 초기화 없이 새 Wi-Fi에 연결할 수 있습니다. 설정 화면에 접근할 수 없을 때만 초기화하고, 초기화 후에는 처음 설치 절차를 다시 따라야 합니다."
    },
    {
      q: "통신사 공유기로 바꿨는데 설정 화면이 다릅니다.",
      a: "통신사 장비는 메뉴 이름과 권한이 다릅니다. 무선 격리와 게스트 네트워크 항목이 있는지 안내서를 확인하고, 없으면 통신사 고객센터에 문의하세요."
    }
  ],
  sources: [
    { publisher: "Microsoft Support", title: "네트워크 프린터 문제 해결", url: "https://support.microsoft.com" },
    { publisher: "HP Support", title: "새 네트워크에 프린터 연결", url: "https://support.hp.com" },
    { publisher: "Epson Support", title: "무선 LAN 설정 안내", url: "https://support.epson.net" }
  ],
  related: ["wifi-printer-keeps-disconnecting", "printer-fixed-ip-dhcp", "windows-printer-offline"],
  image: { src: "/blog/router-change-printer-offline.svg", alt: "공유기 교체로 프린터 주소 대역이 달라져 연결이 끊기는 모습을 나타낸 그림" },
  hashtags: ["#공유기교체", "#프린터오프라인", "#네트워크프린터", "#IP대역", "#프린터연결", "#FIXWORLD"]
};
