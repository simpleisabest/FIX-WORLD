// Third editorial batch (2026-12-10). 무선 입력·충전·와이파이 세 가지.
// 작성 원칙은 blog.ts와 같다: 기기 앞에 선 사람이 그대로 따라 할 수 있는 순서,
// 되돌릴 수 있는 조치부터, 제조사에 맡겨야 할 지점을 분명히 적는다.

import type { BlogPost } from "./blog.ts";
import { sharedPrinterAccessDenied } from "./guides/shared-printer-access-denied.ts";

export const batch3Posts: BlogPost[] = [
  {
    slug: "bluetooth-keyboard-mouse-lag",
    title: "블루투스 키보드·마우스가 끊길 때: 페어링보다 전원·간섭부터 보는 순서",
    description:
      "회의 중에 글자가 두 개씩 찍히고 마우스가 튀는 증상은 대부분 새 기기가 필요해서가 아닙니다. 무선 어댑터, USB 3.0 허브, 절전 설정을 차례로 확인하고 마지막에 기기를 바꾸는 순서를 정리했습니다.",
    category: "블루투스",
    publishedAt: "2026-12-10",
    reviewedAt: "2026-12-10",
    readingMinutes: 9,
    keywords: ["블루투스 키보드 끊김", "무선 마우스 끊김", "블루투스 지연", "USB 3.0 간섭", "블루투스 절전", "동글 위치"],
    appliesTo:
      "윈도우 10·11 PC나 맥에서 블루투스 키보드·마우스가 간헐적으로 끊기거나, 입력이 한 박자 늦게 도착하는 경우. 회사에서 보안 정책으로 블루투스를 관리하는 PC는 담당자 확인이 먼저입니다.",
    safety: [
      "새로 사기 전에 지금 쓰는 기기를 다른 PC에 붙여 같은 증상이 나는지 먼저 확인합니다. 여기서 증상이 없으면 PC 쪽 문제입니다.",
      "장치 관리자에서 드라이버를 지우면 페어링 정보도 함께 사라집니다. 지우기 전에 기기 이름과 페어링 방식을 적어 둡니다.",
      "회사 PC는 블루투스 정책이 걸려 있을 수 있습니다. 임의로 어댑터를 빼지 말고 전산 담당자에게 먼저 알립니다."
    ],
    summary: [
      "끊김의 8할은 신호 세기가 아니라 전원과 간섭입니다. 수신기(동글)가 USB 3.0 포트나 모니터 허브에 꽂혀 있으면 2.4GHz 잡음이 그대로 들어옵니다.",
      "확인 순서는 ① 같은 증상이 다른 PC에서도 나는지 ② 동글 위치 ③ 전원 관리의 '이 장치를 끌 수 있음' ④ 배터리·펌웨어 ⑤ 드라이버 재설치입니다.",
      "입력이 밀리는 증상과 끊기는 증상은 원인이 다릅니다. 밀림은 대개 절전과 신호 재전송, 끊김은 간섭과 거리 문제입니다.",
      "다섯 단계를 거쳐도 남으면 그때 기기를 바꿉니다. 반대로 순서를 건너뛰고 새로 사면 같은 문제가 새 기기에서 반복됩니다."
    ],
    sections: [
      {
        id: "three-faces",
        heading: "먼저 증상을 세 갈래로 나눕니다",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/bluetooth-keyboard-mouse-lag-photo-1.webp",
              alt: "블루투스 키보드와 마우스는 수신기와의 거리, 주변 무선 기기의 간섭에 민감합니다.",
              caption: "블루투스 키보드와 마우스는 수신기와의 거리, 주변 무선 기기의 간섭에 민감합니다.",
              credit: "사진: Lucian Petrean 1716046 / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "회의가 시작되고 10분쯤 지나면 키보드가 한 글자씩 밀리기 시작합니다. 마우스 커서는 한 번씩 튀고, 다시 잡으면 괜찮아집니다. 이때 대부분은 '수명이 다했나' 하고 새 기기를 검색합니다. 하지만 세 가지 증상은 원인이 다르고, 그중 두 가지는 돈을 쓰지 않고 끝낼 수 있습니다."
          },
          {
            type: "table",
            caption: "증상별로 먼저 볼 곳",
            head: ["증상", "흔한 원인", "첫 조치"],
            rows: [
              ["글자가 밀리거나 두 번 찍힘", "절전 후 재연결 지연, 신호 재전송", "전원 관리에서 '이 장치를 끌 수 있음' 해제"],
              ["몇 초씩 완전히 멈춤", "2.4GHz 간섭(USB 3.0·모니터 허브), 거리", "동글을 연장 케이블로 책상 앞쪽에"],
              ["특정 프로그램에서만 튐", "프로그램의 입력 처리, 원격 접속", "원격·녹화 프로그램을 잠시 끄고 비교"],
              ["부팅 직후에만 안 됨", "블루투스 서비스 시작 순서", "설정에서 장치 제거 후 다시 페어링"],
              ["마우스만 끊김", "배터리 부족, 폴링 설정", "배터리 교체·충전 후 재확인"]
            ]
          },
          {
            type: "note",
            title: "밀이는 것과 끊기는 것은 다릅니다",
            text: "입력이 조금 늦게 도착하는 '밀림'은 절전과 재전송에서 옵니다. 반대로 몇 초간 아무 반응이 없는 '끊김'은 전파 간섭이나 거리 문제일 때가 많습니다. 이 구분만 해도 절반은 원인이 좁혀집니다."
          }
        ]
      },
      {
        id: "ten-minutes",
        heading: "10분 안에 끝나는 점검 순서",
        blocks: [
          {
            type: "p",
            text: "아래 순서는 싼 조치부터 비싼 조치로 올라갑니다. 3번까지 해서 좋아지면 새 기기를 살 이유가 없고, 5번까지 해도 그대로라면 그때는 PC가 아니라 기기를 의심할 차례입니다."
          },
          {
            type: "steps",
            items: [
              "같은 키보드·마우스를 노트북이나 다른 PC에 붙여 10분 써 봅니다. 증상이 사라지면 기기는 정상입니다.",
              "수신기(동글)를 본체 뒤가 아니라 연장 케이블로 책상 위, 모니터 옆에 둡니다. 금속 책상·모니터 받침대 뒤는 피합니다.",
              "USB 3.0 포트와 허브를 피합니다. 외장 SSD·허브·모니터 USB 포트에 동글이 꽂혀 있으면 본체의 USB 2.0 포트로 옮깁니다.",
              "장치 관리자 → 블루투스 → 해당 장치 속성 → 전원 관리에서 '전원을 절약하기 위해 컴퓨터가 이 장치를 끌 수 있음'을 해제합니다.",
              "제조사 앱에서 펌웨어와 배터리 상태를 확인하고, 배터리가 20% 아래면 교체·충전합니다.",
              "그래도 남으면 설정에서 장치를 제거하고, 드라이버를 제조사 버전으로 다시 설치한 뒤 페어링합니다."
            ]
          },
          {
            type: "figure",
            image: {
              src: "/blog/bluetooth-lag-check-order.svg",
              alt: "페어링 모드, 절전, USB 3.0 간섭, 동글 위치 순으로 확인하는 네 단계 그림",
              caption: "점검은 싼 조치에서 비싼 조치로 올라갑니다. 페어링 초기화는 마지막 단계입니다.",
              width: 1200,
              height: 675
            }
          }
        ]
      },
      {
        id: "usb-interference",
        heading: "USB 3.0이 블루투스를 방해하는 이유",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/bluetooth-keyboard-mouse-lag-photo-2.webp",
              alt: "노트북과 키보드를 가까이 두고 USB 3.0 포트 옆 수신기를 피하면 끊김이 줄어듭니다.",
              caption: "노트북과 키보드를 가까이 두고 USB 3.0 포트 옆 수신기를 피하면 끊김이 줄어듭니다.",
              credit: "사진: Pramodtiwari / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "블루투스와 와이파이는 2.4GHz 대역을 함께 씁니다. USB 3.0 케이블과 포트는 데이터를 빠르게 주고받는 과정에서 이 대역에 가까운 잡음을 냅니다. 동글이 그 포트 바로 옆에 꽂혀 있으면 신호가 약해진 것이 아니라 잡음에 묻히는 것입니다."
          },
          {
            type: "p",
            text: "그래서 해법이 '더 비싼 마우스'가 아니라 '동글을 30cm 옮기는 것'인 경우가 많습니다. 모니터에 달린 USB 허브는 편하지만, 모니터 뒤편은 금속판과 전원선이 겹치는 자리입니다. 연장 케이블 하나로 책상 앞쪽으로 빼는 것만으로 끊김이 사라지는 일이 흔합니다."
          },
          {
            type: "checklist",
            title: "동글 위치 점검표",
            items: [
              "본체 뒤 금속 패널에 바로 꽂혀 있지 않다.",
              "외장 SSD·허브와 같은 포트 묶음에 있지 않다.",
              "모니터 USB 포트가 아니라 본체 USB 2.0 포트에 있다.",
              "키보드와 동글 사이에 금속 책상 받침이나 서류함이 없다.",
              "무선 공유기·전자레인지와 1m 이상 떨어져 있다."
            ]
          }
        ]
      },
      {
        id: "replace-or-not",
        heading: "새로 사야 하는 경우와 사지 않아도 되는 경우",
        blocks: [
          {
            type: "p",
            text: "사무실에서 흔한 사례입니다. 3년 된 무선 키보드가 회의 때만 끊긴다는 문의였습니다. 확인해 보니 회의 때만 노트북을 회의실 모니터에 물리는데, 그 모니터의 USB 허브에 동글이 꽂혀 있었습니다. 동글을 노트북 본체로 옮기자 증상이 사라졌고, 새로 산 것은 8천 원짜리 연장 케이블뿐이었습니다."
          },
          {
            type: "table",
            caption: "바꿀 때와 바꾸지 않을 때",
            head: ["상황", "판단", "이유"],
            rows: [
              ["다른 PC에서는 멀쩡", "바꾸지 않음", "PC의 포트·절전·드라이버 문제"],
              ["동글 위치를 옮기니 해결", "바꾸지 않음", "간섭 문제. 케이블로 해결"],
              ["배터리를 새로 넣어도 3일 만에 방전", "교체 검토", "배터리·충전 회로 노후"],
              ["키가 물리적으로 눌린 채 올라오지 않음", "교체 검토", "스위치 마모"],
              ["여러 PC에서 같은 증상", "교체 검토", "기기 자체의 무선 모듈 문제"]
            ]
          },
          {
            type: "note",
            title: "무선은 조용히 열화됩니다",
            text: "2.4GHz는 이어폰·공유기·이웃집 공유기까지 같은 공간을 씁니다. 같은 기기가 몇 년 전에는 괜찮았는데 지금 끊긴다면, 기기가 나빠진 것이 아니라 주변 환경이 빽빽해진 것일 수 있습니다. 이때는 채널을 바꿀 수 있는 제품인지가 교체 기준이 됩니다."
          }
        ]
      },
      {
        id: "cta",
        heading: "정리: 순서를 지키면 대부분 돈을 쓰지 않습니다",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/bluetooth-keyboard-mouse-lag-photo-3.webp",
              alt: "같은 책상 위 기기가 늘면 2.4GHz 대역이 붐빕니다. 하나씩 빼서 확인하는 편이 빠릅니다.",
              caption: "같은 책상 위 기기가 늘면 2.4GHz 대역이 붐빕니다. 하나씩 빼서 확인하는 편이 빠릅니다.",
              credit: "사진: Katetrifo / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "무선 입력기 끊김은 '기기 고장'으로 결론 내리기 전에 확인할 것이 네 가지 남아 있습니다. 다른 PC, 동글 위치, USB 3.0 회피, 절전 해제입니다. 이 네 가지를 먼저 지나가면 새 기기를 사는 판단도 훨씬 정확해집니다."
          },
          {
            type: "links",
            title: "이어서 보면 좋은 글",
            items: [
              { href: "/blog/wifi-connected-no-internet", label: "와이파이는 잡히는데 인터넷이 안 될 때", note: "공유기·DNS·게이트웨이 순서" },
              { href: "/blog/wifi-printer-keeps-disconnecting", label: "무선 프린터가 자꾸 오프라인으로 바뀔 때", note: "절전과 IP 예약" }
            ]
          },
          {
            type: "links",
            title: "같은 운영자의 다른 서비스",
            items: [
              { href: "https://www.bizaito.com", label: "온라인 세일즈맨 365", note: "프랜차이즈·청소·에어컨·전국 지점 전용몰 + 365일 자동 블로그·숏폼" },
              { href: "https://www.bizaito.com/store", label: "비자이토 스토어", note: "실전 전자책·비즈니스 도구" },
              { href: "https://neostools.com", label: "NEOS TOOLS", note: "설치 없이 쓰는 문서·이미지 도구" },
              { href: "https://indexworld.app", label: "INDEX WORLD", note: "지표를 읽는 기초" },
              { href: "https://play.bizaito.com", label: "챌린지아", note: "가입 없이 하는 두뇌 게임" }
            ]
          },
        ]
      }
    ],
    howTo: {
      name: "블루투스 입력기 끊김을 10분에 좁히기",
      steps: [
        "키보드·마우스를 다른 PC에 붙여 10분간 같은 증상이 나는지 확인합니다.",
        "수신기를 연장 케이블로 책상 앞쪽에 옮깁니다.",
        "USB 3.0 포트·허브에서 본체 USB 2.0 포트로 옮깁니다.",
        "장치 관리자에서 절전 설정을 해제합니다.",
        "배터리와 펌웨어를 확인합니다.",
        "마지막으로 장치를 제거하고 다시 페어링합니다."
      ]
    },
    faq: [
      {
        q: "블루투스인데 왜 USB 3.0이 문제인가요?",
        a: "블루투스와 USB 3.0은 모두 2.4GHz 근처의 주파수를 씁니다. USB 3.0 케이블과 포트는 데이터 전송 중 이 대역에 잡음을 만들고, 수신기가 그 옆에 있으면 신호 대 잡음비가 떨어집니다. 케이블 길이보다 위치가 중요합니다."
      },
      {
        q: "절전 설정을 끄면 배터리가 더 빨리 닳나요?",
        a: "키보드·마우스 자체 배터리에는 영향이 거의 없습니다. PC가 유휴 상태에서 무선 장치를 잠시 끄는 것을 막는 설정이라, 오히려 재연결 지연이 줄어듭니다. 노트북 배터리 소모 차이는 미미합니다."
      },
      {
        q: "동글이 없는 블루투스 키보드는 어떻게 하나요?",
        a: "본체 내장 블루투스에 연결된 경우라면 안테나 위치와 케이스 재질이 변수입니다. 본체를 책상 아래 콘솔에 넣어 두면 금속이 신호를 가립니다. USB 연장으로 외장 블루투스 어댑터를 앞쪽에 두는 방법이 있습니다."
      },
      {
        q: "유선으로 바꾸면 확실한가요?",
        a: "끊김은 사라지지만 케이블과 포트가 늘어납니다. 책상에서 키보드를 자주 옮긴다면 무선이 편합니다. 끊김이 업무 손실로 이어지는 자리(회의 발표, 결제 화면)에는 유선이나 2.4GHz 전용 동글 제품이 안전합니다."
      }
    ],
    sources: [
      { publisher: "Microsoft Support", title: "Bluetooth 연결 문제 해결", url: "https://support.microsoft.com" },
      { publisher: "Logitech Support", title: "무선 수신기 위치와 연결 문제", url: "https://support.logi.com" },
      { publisher: "Intel", title: "USB 3.0 무선 간섭 안내", url: "https://www.intel.com" }
    ],
    related: ["wifi-connected-no-internet", "wifi-printer-keeps-disconnecting", "windows-update-printer-gone"],
    image: { src: "/blog/bluetooth-keyboard-mouse-lag.svg", alt: "블루투스 입력기 끊김 점검 순서를 9:16 포스터로 담은 그림" },
    hashtags: ["#블루투스끊김", "#무선마우스", "#USB3간섭", "#동글위치", "#절전설정", "#FIXWORLD"],
    recommendsHeading: "함께 보면 좋은 서비스",
    recommends: [
      {
        name: "BIZAITO",
        tagline: "온라인 세일즈맨 365 — 프랜차이즈·청소·에어컨·전국 지점·네트워크 사업자 전용몰 + 365일 자동 블로그·숏폼 영업 시스템 구축",
        body: "기기 문제를 정리하는 일은 하루의 작은 부분입니다. 진단 퍼널, 주문 접수, 결제, 블로그 발행까지 매일 반복되는 일을 자동으로 돌리는 구성은 비자이토의 온라인 세일즈맨 365로 맞춤 제작합니다. 프랜차이즈·청소·에어컨·전국 지점·네트워크 사업자 전용몰과 365일 자동 블로그·숏폼 영업 시스템을 내 이름·내 도메인으로 받을 수 있습니다.",
        points: [
          "프랜차이즈·청소·에어컨·전국 지점·네트워크 사업자 전용몰 구축",
          "365일 자동 블로그·숏폼 영업 시스템",
          "문의·결제·고객 안내를 한 화면으로 연결"
        ,
          "문의: support@bizaito.com"],
        href: "https://www.bizaito.com?utm_source=fixworld&utm_medium=referral&utm_campaign=blog-bluetooth",
        cta: "맞춤 제작 안내 보기 →",
        screenshot: { src: "/blog/bizaito-store-products.webp", alt: "비자이토 스토어의 사업자 쇼핑몰과 그룹 패키지 상품 카드가 보이는 실제 화면" },
        logo: { src: "/blog/bizaito-mark.png", alt: "비자이토 로고" }
      },
      {
        name: "CHALLENZIA",
        tagline: "가입 없이 바로 하는 두뇌 게임",
        body: "점검을 마치고 머리를 식히고 싶다면, 눈썰미·기억력·계산력을 짧게 겨루는 챌린지아를 권합니다. 설치 없이 브라우저에서 시작하고, 모임에서 방을 만들어 같은 보드로 점수를 겨룰 수 있습니다.",
        points: ["가입·설치 없이 바로 시작", "눈썰미·기억력·계산력 3종", "방을 만들어 함께 겨루기"],
        href: "https://play.bizaito.com/?utm_source=fixworld&utm_medium=referral&utm_campaign=blog-bluetooth",
        cta: "바로 플레이하기 →",
        screenshot: { src: "/blog/challenzia-calc-screen.webp", alt: "챌린지아 계산력 게임의 실제 플레이 화면" },
        logo: { src: "/blog/challenzia-mark.png", alt: "챌린지아 로고" }
      }
    ],
  },
  {
    slug: "laptop-battery-not-charging",
    title: "노트북 배터리가 '충전 중 아님'일 때: 충전기·포트·배터리 순서로 좁히기",
    description:
      "전원을 꽂아도 충전 표시가 붙지 않거나 80%에서 멈추는 노트북은 대개 충전기와 포트에서 답이 나옵니다. 실제 사무실 사례를 따라가며 어댑터 출력, 포트 이물질, 배터리 리포트, 리셋 순서를 정리했습니다.",
    category: "노트북",
    publishedAt: "2026-12-10",
    reviewedAt: "2026-12-10",
    readingMinutes: 10,
    keywords: ["노트북 충전 안됨", "충전 중 아님", "배터리 80% 제한", "충전기 와트", "USB-C PD", "배터리 리포트"],
    appliesTo:
      "윈도우 노트북에서 전원 어댑터를 꽂아도 '충전 중' 표시가 뜨지 않거나, 충전이 60~80%에서 멈추거나, 배터리 사용 시간이 갑자기 줄어든 경우. 맥은 어댑터와 포트 확인까지 같은 순서로 볼 수 있습니다.",
    safety: [
      "배터리가 부풀었거나(하판 들뜸, 트랙패드 튀어나옴) 탄 냄새가 나면 충전을 멈추고 즉시 서비스 센터에 맡깁니다.",
      "노트북을 열어 배터리 커넥터를 만지는 작업은 보증을 무효로 만들 수 있습니다. 보증 기간 중에는 분해하지 않습니다.",
      "회사 자산 노트북은 임의로 어댑터를 바꿔 꽂지 말고, 규정된 어댑터인지 먼저 확인합니다."
    ],
    summary: [
      "충전은 어댑터 → 케이블 → 포트 → 충전 회로 → 배터리로 이어지는 한 줄입니다. 어느 지점에서 끊겼는지를 좁히는 것이 전부입니다.",
      "증상이 '아예 충전 안 됨'이면 어댑터·케이블·포트를, '80%에서 멈춤'이면 배터리 보호 설정과 배터리 리포트를 먼저 봅니다.",
      "USB-C PD 충전은 와트수가 맞아야 합니다. 65W 노트북에 45W 충전기를 쓰면 '충전 중 아님'이 뜨거나, 화면을 켜면 충전이 멈춥니다.",
      "배터리 리포트의 설계 용량 대비 현재 용량이 70% 아래로 떨어졌다면, 충전 문제가 아니라 배터리 노후입니다."
    ],
    sections: [
      {
        id: "case",
        heading: "어느 날부터 '충전 중 아님'이 떴습니다",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/laptop-battery-not-charging-photo-2.webp",
              alt: "충전기가 꽂혀 있는데도 충전 표시가 없으면 어댑터 출력과 케이블을 먼저 바꿔 봅니다.",
              caption: "충전기가 꽂혀 있는데도 충전 표시가 없으면 어댑터 출력과 케이블을 먼저 바꿔 봅니다.",
              credit: "사진: Karola G / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "재택과 사무실을 오가는 노트북 한 대가 어느 날부터 충전 표시를 붙이지 않았습니다. 전원은 들어오고 화면도 켜지는데, 배터리 아이콘에 '충전 중 아님'만 떠 있었습니다. 사용자는 배터리를 바꿔야 한다고 생각하고 새 노트북까지 알아보고 있었습니다."
          },
          {
            type: "p",
            text: "확인은 20분이면 끝났습니다. 사무실에 있던 다른 어댑터로 바꾸니 바로 충전이 시작됐고, 원래 어댑터는 케이블이 접혀 있는 부분에서 간헐적으로 끊기고 있었습니다. 배터리 수명은 89%로 멀쩡했습니다. 문제는 충전기 한 개였습니다."
          },
          {
            type: "figure",
            image: {
              src: "/blog/battery-charge-chain.svg",
              alt: "어댑터 와트, 포트 이물질, 배터리 리포트, 리셋 순으로 확인하는 충전 경로 그림",
              caption: "충전은 한 줄로 이어집니다. 끊긴 지점 하나만 찾으면 됩니다.",
              width: 1200,
              height: 675
            }
          }
        ]
      },
      {
        id: "first-checks",
        heading: "전원을 꽂고 5분 안에 확인할 것",
        blocks: [
          {
            type: "steps",
            items: [
              "어댑터와 노트북에 적힌 전압·전류를 비교합니다. 예: 20V 3.25A(65W). USB-C라면 PD 와트수가 노트북 요구량 이상인지 봅니다.",
              "콘센트를 바꿔 봅니다. 멀티탭보다 벽면 콘센트에 직결해 확인합니다.",
              "케이블을 다른 케이블로 바꿉니다. 충전은 되는데 데이터가 안 되는 케이블은 충전 전용일 수 있습니다.",
              "포트를 불고, 이물질·먼지를 확인합니다. USB-C 포트는 주머니 먼지로 접점이 막히기 쉽습니다.",
              "노트북을 완전히 끄고 어댑터를 꽂은 채 30분 둡니다. 이때 충전 표시가 붙는지 봅니다.",
              "제조사 앱이나 설정에서 배터리 보호(80% 제한) 모드가 켜져 있는지 확인합니다."
            ]
          },
          {
            type: "table",
            caption: "증상과 원인 후보",
            head: ["증상", "가능성이 높은 원인", "다음 확인"],
            rows: [
              ["표시가 전혀 없음", "어댑터·케이블·포트", "다른 어댑터로 교체 테스트"],
              ["80%에서 멈춤", "배터리 보호 모드", "제조사 앱 설정 확인"],
              ["화면을 켜면 충전이 멈춤", "어댑터 출력 부족", "와트수 높은 어댑터로 확인"],
              ["충전은 되는데 매우 느림", "저전력 어댑터·케이블", "PD 규격과 케이블 등급 확인"],
              ["배터리 사용 시간 급감", "배터리 노후", "배터리 리포트 설계 용량 비교"],
              ["하판이 들뜸", "배터리 부풀음", "즉시 사용 중단, 서비스 접수"]
            ]
          }
        ]
      },
      {
        id: "battery-report",
        heading: "숫자로 확인하는 배터리 상태",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/laptop-battery-not-charging-photo-3.webp",
              alt: "USB-C 노트북은 어댑터의 와트수가 부족하면 충전 대신 유지에 그칩니다.",
              caption: "USB-C 노트북은 어댑터의 와트수가 부족하면 충전 대신 유지에 그칩니다.",
              credit: "사진: Karola G / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "윈도우는 배터리 상태를 리포트 파일로 만들어 줍니다. 명령 프롬프트에서 `powercfg /batteryreport`를 실행하면 HTML 파일이 저장되고, 여기서 '설계 용량(Design Capacity)'과 '현재 최대 용량(Full Charge Capacity)'을 비교할 수 있습니다. 이 비율이 70% 아래면 배터리 교체 시점으로 보는 것이 일반적입니다."
          },
          {
            type: "p",
            text: "다만 이 숫자는 추정입니다. 최근에 완전 방전과 완충을 반복하지 않았다면 값이 실제보다 낮게 나오기도 합니다. 3회 이상 충방전 주기를 거친 뒤 다시 확인하면 값이 안정됩니다."
          },
          {
            type: "note",
            title: "충전기를 섞어 쓰는 사무실",
            text: "USB-C 시대에는 같은 모양의 충전기가 성능이 다릅니다. 45W·65W·100W가 같은 케이블로 꽂힙니다. 노트북에 필요한 와트수를 라벨에 적어 두고, 그보다 낮은 어댑터는 비상용으로만 쓰는 편이 안전합니다."
          }
        ]
      },
      {
        id: "reset",
        heading: "리셋은 마지막 단계입니다",
        blocks: [
          {
            type: "p",
            text: "배터리를 뺄 수 없는 요즘 노트북에는 '하드 리셋'이라는 절차가 있습니다. 어댑터를 빼고, 전원 버튼을 15~30초 길게 눌러 잔류 전원을 비운 뒤 다시 켜는 방식입니다. 제조사마다 방법이 다르므로 모델명으로 안내를 확인하세요."
          },
          {
            type: "checklist",
            title: "리셋 전에 남겨 둘 것",
            items: [
              "저장하지 않은 문서가 없는지 확인했다.",
              "BitLocker 복구 키가 계정에 연결돼 있는지 확인했다.",
              "회사 PC라면 전산 담당자에게 먼저 알렸다.",
              "보증 기간과 서비스 센터 연락처를 확인했다."
            ]
          },
          {
            type: "warning",
            text: "배터리가 부풀었거나 열이 비정상적으로 난다면 리셋을 시도하지 말고 사용을 중단하세요. 충전 회로 문제는 리셋으로 해결되지 않습니다."
          }
        ]
      },
      {
        id: "cta",
        heading: "정리: 바꿀 것은 배터리가 아니라 순서입니다",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/laptop-battery-not-charging-photo-1.webp",
              alt: "허브나 확장 독을 거치면 전력이 나뉘어 충전이 느려질 수 있습니다.",
              caption: "허브나 확장 독을 거치면 전력이 나뉘어 충전이 느려질 수 있습니다.",
              credit: "사진: Rann Vijay 677553 / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "충전 문제는 대개 어댑터·케이블·포트 중 하나에서 끝납니다. 그 셋을 지나 배터리 리포트까지 확인하고 나서야 기기 교체를 판단할 수 있습니다. 순서를 건너뛰면 새 노트북에서도 같은 충전기를 쓰다 같은 증상을 만나게 됩니다."
          },
          {
            type: "links",
            title: "이어서 보면 좋은 글",
            items: [
              { href: "/blog/windows-update-printer-gone", label: "윈도우 업데이트 후 프린터가 사라졌을 때", note: "드라이버 재설치 순서" },
              { href: "/blog/bluetooth-keyboard-mouse-lag", label: "블루투스 키보드·마우스가 끊길 때", note: "동글 위치와 절전 설정" }
            ]
          },
          {
            type: "links",
            title: "같은 운영자의 다른 서비스",
            items: [
              { href: "https://www.bizaito.com", label: "온라인 세일즈맨 365", note: "프랜차이즈·청소·에어컨·전국 지점 전용몰 + 365일 자동 블로그·숏폼" },
              { href: "https://www.bizaito.com/store", label: "비자이토 스토어", note: "실전 전자책·비즈니스 도구" },
              { href: "https://neostools.com", label: "NEOS TOOLS", note: "설치 없이 쓰는 문서·이미지 도구" },
              { href: "https://indexworld.app", label: "INDEX WORLD", note: "지표를 읽는 기초" },
              { href: "https://play.bizaito.com", label: "챌린지아", note: "가입 없이 하는 두뇌 게임" }
            ]
          },
        ]
      }
    ],
    faq: [
      {
        q: "배터리를 빼고 어댑터만으로 켜지면 배터리 고장인가요?",
        a: "배터리를 뺄 수 있는 모델이라면 그렇게 확인할 수 있습니다. 어댑터만으로 정상 동작하면 충전 경로는 살아 있고 배터리 쪽 문제일 가능성이 큽니다. 다만 배터리를 뺀 채 쓰면 순간 정전에 취약하므로 임시 확인용으로만 쓰세요."
      },
      {
        q: "80%에서 멈추는 것은 고장인가요?",
        a: "아닙니다. 제조사가 배터리 수명을 늘리려고 넣은 보호 기능인 경우가 많습니다. 제조사 앱에서 '완전 충전' 또는 '최대 수명' 모드를 확인하세요. 회의 전처럼 완충이 필요할 때만 해제하면 됩니다."
      },
      {
        q: "USB-C 충전기가 노트북을 망가뜨릴 수 있나요?",
        a: "USB-PD는 전압과 전류를 협상해서 쓰므로 규격 제품이면 위험은 낮습니다. 다만 인증되지 않은 저가 제품은 협상이 실패해 충전이 반복해서 끊길 수 있습니다. 노트북 제조사가 권장하는 와트수 이상인지 확인하세요."
      },
      {
        q: "배터리 교체는 직접 해도 되나요?",
        a: "보증 기간 중이라면 서비스 센터를 권합니다. 보증이 끝났고 분해 안내가 공개된 모델이라면 가능하지만, 접착제로 고정된 배터리는 분해 중 손상 위험이 큽니다. 부풀은 배터리는 절대 직접 다루지 마세요."
      }
    ],
    sources: [
      { publisher: "Microsoft Support", title: "배터리 리포트 생성과 읽기", url: "https://support.microsoft.com" },
      { publisher: "Apple Support", title: "Mac 배터리 상태 확인", url: "https://support.apple.com" },
      { publisher: "USB Implementers Forum", title: "USB Power Delivery 규격", url: "https://www.usb.org" }
    ],
    related: ["bluetooth-keyboard-mouse-lag", "windows-update-printer-gone", "wifi-connected-no-internet"],
    image: { src: "/blog/laptop-battery-not-charging.svg", alt: "노트북 충전 경로를 점검하는 순서를 9:16 포스터로 담은 그림" },
    hashtags: ["#노트북충전", "#충전중아님", "#배터리리포트", "#USBCPD", "#어댑터와트", "#FIXWORLD"],
    recommendsHeading: "함께 보면 좋은 서비스",
    recommends: [
      {
        name: "BIZAITO",
        tagline: "온라인 세일즈맨 365 — 프랜차이즈·청소·에어컨·전국 지점·네트워크 사업자 전용몰 + 365일 자동 블로그·숏폼 영업 시스템 구축",
        body: "기기 문제를 정리하는 일은 하루의 작은 부분입니다. 진단 퍼널, 주문 접수, 결제, 블로그 발행까지 매일 반복되는 일을 자동으로 돌리는 구성은 비자이토의 온라인 세일즈맨 365로 맞춤 제작합니다. 프랜차이즈·청소·에어컨·전국 지점·네트워크 사업자 전용몰과 365일 자동 블로그·숏폼 영업 시스템을 내 이름·내 도메인으로 받을 수 있습니다.",
        points: [
          "프랜차이즈·청소·에어컨·전국 지점·네트워크 사업자 전용몰 구축",
          "365일 자동 블로그·숏폼 영업 시스템",
          "문의·결제·고객 안내를 한 화면으로 연결"
        ,
          "문의: support@bizaito.com"],
        href: "https://www.bizaito.com?utm_source=fixworld&utm_medium=referral&utm_campaign=blog-battery",
        cta: "맞춤 제작 안내 보기 →",
        screenshot: { src: "/blog/bizaito-store-products.webp", alt: "비자이토 스토어의 사업자 쇼핑몰과 그룹 패키지 상품 카드가 보이는 실제 화면" },
        logo: { src: "/blog/bizaito-mark.png", alt: "비자이토 로고" }
      },
      {
        name: "CHALLENZIA",
        tagline: "가입 없이 바로 하는 두뇌 게임",
        body: "점검을 마치고 머리를 식히고 싶다면, 눈썰미·기억력·계산력을 짧게 겨루는 챌린지아를 권합니다. 설치 없이 브라우저에서 시작하고, 모임에서 방을 만들어 같은 보드로 점수를 겨룰 수 있습니다.",
        points: ["가입·설치 없이 바로 시작", "눈썰미·기억력·계산력 3종", "방을 만들어 함께 겨루기"],
        href: "https://play.bizaito.com/?utm_source=fixworld&utm_medium=referral&utm_campaign=blog-battery",
        cta: "바로 플레이하기 →",
        screenshot: { src: "/blog/challenzia-calc-screen.webp", alt: "챌린지아 계산력 게임의 실제 플레이 화면" },
        logo: { src: "/blog/challenzia-mark.png", alt: "챌린지아 로고" }
      }
    ],
  },
  {
    slug: "wifi-speed-half-slow",
    title: "와이파이 속도가 계약의 절반일 때: 2.4GHz·5GHz와 채널을 먼저 보는 이유",
    description:
      "1Gbps를 계약했는데 측정하면 300Mbps가 나오는 집이 많습니다. 원인은 회선이 아니라 대역·채널·거리인 경우가 대부분입니다. 같은 자리에서 두 번 측정해 비교하는 방법과, 바꿔야 할 것과 바꾸지 않아도 되는 것을 정리했습니다.",
    category: "네트워크",
    publishedAt: "2026-12-10",
    reviewedAt: "2026-12-10",
    readingMinutes: 10,
    keywords: ["와이파이 속도", "2.4GHz 5GHz 차이", "와이파이 채널", "공유기 위치", "속도 측정", "무선 속도 절반"],
    appliesTo:
      "유선에서는 정상 속도가 나오는데 와이파이에서만 절반 이하로 떨어지는 경우. 공유기를 바꾸기 전에 대역·채널·위치를 확인하려는 가정과 소규모 사무실에 해당합니다.",
    safety: [
      "공유기 초기화는 마지막 수단입니다. 초기화하면 통신사 설정과 비밀번호가 함께 사라집니다.",
      "건물 공용 회선이나 관리 사무소가 운영하는 장비는 임의로 설정을 바꾸지 않습니다.",
      "채널 변경 후에는 이웃집·사무실 기기가 끊기지 않았는지 확인합니다. 간섭이 옮겨갈 수 있습니다."
    ],
    summary: [
      "무선 속도는 '회선 속도 × 대역 × 거리 × 단말 성능'으로 정해집니다. 계약 속도는 상한일 뿐이고, 무선에서는 절반 이하로 떨어지는 것이 정상 범위에 들어가는 경우가 많습니다.",
      "측정은 같은 자리에서 ① 5GHz ② 2.4GHz ③ 유선 순으로 세 번 합니다. 세 값의 차이가 원인을 가리킵니다.",
      "5GHz는 빠르지만 벽을 잘 못 넘습니다. 방 하나를 사이에 두면 2.4GHz가 더 안정적일 수 있습니다.",
      "공유기 위치를 바꾸는 것만으로도 체감 속도가 크게 달라집니다. 바닥·금속장·TV 뒤는 피합니다."
    ],
    sections: [
      {
        id: "before-after",
        heading: "같은 자리, 세 번의 측정",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/wifi-speed-half-slow-photo-1.webp",
              alt: "속도가 절반으로 줄면 무선 신호보다 채널과 대역폭을 먼저 확인합니다.",
              caption: "속도가 절반으로 줄면 무선 신호보다 채널과 대역폭을 먼저 확인합니다.",
              credit: "사진: Cottonbro / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "먼저 측정값을 나란히 놓고 보겠습니다. 1Gbps 회선을 쓰는 30평 아파트, 공유기는 거실 TV 뒤, 노트북은 안방 책상. 같은 시간대에 세 가지 방법으로 측정했습니다."
          },
          {
            type: "table",
            caption: "같은 자리에서 측정한 값(예시)",
            head: ["측정 조건", "내려받기", "지연", "해석"],
            rows: [
              ["유선 직결", "약 940Mbps", "3ms", "회선은 정상"],
              ["5GHz, 문 열고", "약 480Mbps", "6ms", "정상 범위"],
              ["5GHz, 문 닫고", "약 210Mbps", "14ms", "벽 감쇠"],
              ["2.4GHz, 문 닫고", "약 90Mbps", "18ms", "혼잡·간섭"],
              ["5GHz, 공유기를 책상 위로", "약 640Mbps", "5ms", "위치 개선 효과"]
            ]
          },
          {
            type: "p",
            text: "여기서 알 수 있는 것은 두 가지입니다. 첫째, 유선이 정상이면 회선을 의심할 이유가 없습니다. 둘째, 공유기를 TV 뒤에서 책상 위로 옮긴 것만으로 같은 조건의 속도가 3배 가까이 달라졌습니다. 새 공유기를 사기 전에 확인할 가치가 있는 차이입니다."
          }
        ]
      },
      {
        id: "bands",
        heading: "2.4GHz와 5GHz는 역할이 다릅니다",
        blocks: [
          {
            type: "table",
            caption: "대역별 특성",
            head: ["항목", "2.4GHz", "5GHz"],
            rows: [
              ["속도", "낮음", "높음"],
              ["벽 통과", "강함", "약함"],
              ["간섭", "많음(이어폰·전자레인지·이웃 공유기)", "적음"],
              ["거리", "멀리까지", "가까운 범위"],
              ["적합한 기기", "IoT·프린터·현관 카메라", "노트북·TV·휴대폰"]
            ]
          },
          {
            type: "p",
            text: "집 안에서 하나의 대역만 쓰려 하면 어딘가는 불편합니다. 최근 공유기는 같은 이름(SSID)으로 두 대역을 묶어 기기가 알아서 고르게 하는데, 기기가 2.4GHz에 붙은 채로 움직이지 않는 경우가 있습니다. 속도가 필요한 기기만 5GHz 이름을 따로 붙여 두면 예측이 쉬워집니다."
          },
          {
            type: "figure",
            image: {
              src: "/blog/wifi-band-channel-map.svg",
              alt: "2.4GHz 거리, 5GHz 속도, 채널 폭, 위치 순으로 확인하는 네 단계 그림",
              caption: "대역 → 채널 → 위치 순으로 확인합니다. 장비 교체는 그다음입니다.",
              width: 1200,
              height: 675
            }
          }
        ]
      },
      {
        id: "channel",
        heading: "채널은 '겹치지 않는 것'이 먼저",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/wifi-speed-half-slow-photo-2.webp",
              alt: "같은 자리에서 유선과 무선을 번갈아 재면 문제가 회선인지 공유기인지 갈립니다.",
              caption: "같은 자리에서 유선과 무선을 번갈아 재면 문제가 회선인지 공유기인지 갈립니다.",
              credit: "사진: Yaroslav Shuraev / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "2.4GHz는 채널이 1~13번까지 있지만 실제로 겹치지 않는 것은 1·6·11번뿐입니다. 이웃 공유기가 모두 6번을 쓰면 내 공유기가 6번에 있을 이유가 없습니다. 폰의 와이파이 분석 앱이나 공유기 관리 화면에서 주변 채널 분포를 보고 빈 번호를 고릅니다."
          },
          {
            type: "p",
            text: "5GHz는 채널이 많아 상대적으로 여유가 있지만, 채널 폭을 160MHz로 넓히면 간섭에 취약해집니다. 가까운 거리에서 최고 속도를 원할 때만 넓히고, 평소에는 80MHz가 균형이 좋습니다."
          },
          {
            type: "checklist",
            title: "채널 점검표",
            items: [
              "주변 와이파이 목록에서 가장 붐비는 채널을 확인했다.",
              "2.4GHz는 1·6·11 중 빈 곳으로 바꿨다.",
              "5GHz는 자동 채널로 두고 1주일 뒤 다시 측정했다.",
              "채널 폭은 80MHz로 두었다.",
              "변경 후 다른 기기의 연결도 확인했다."
            ]
          }
        ]
      },
      {
        id: "placement",
        heading: "위치와 안테나, 그리고 단말의 한계",
        blocks: [
          {
            type: "p",
            text: "공유기는 전파를 사방으로 내보냅니다. 금속장 안, TV 뒤, 바닥에 두면 전파의 절반을 스스로 막는 셈입니다. 눈에 보이는 곳, 바닥에서 1m 이상, 콘크리트 벽과 금속을 피한 자리가 기본입니다."
          },
          {
            type: "p",
            text: "여기에 단말의 한계가 더해집니다. 몇 년 된 노트북은 2스트림까지만 지원해 5GHz에서도 이론 속도의 절반이 상한입니다. 공유기만 바꿔도 노트북이 그 속도를 받지 못합니다. 측정 전에 기기의 무선 규격(Wi-Fi 5/6, 스트림 수)을 확인하세요."
          },
          {
            type: "note",
            title: "속도보다 중요한 것",
            text: "화상회의에서 끊기는 것은 속도보다 지연과 지터 때문인 경우가 많습니다. 내려받기 숫자가 커도 지연이 30ms를 넘으면 체감이 나쁩니다. 측정할 때 속도와 지연을 함께 보세요."
          }
        ]
      },
      {
        id: "cta",
        heading: "정리: 바꾸기 전에 세 번 재 보세요",
        blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/wifi-speed-half-slow-photo-3.webp",
              alt: "거실과 방의 속도가 다르면 벽과 거리가 원인일 수 있습니다. 위치를 옮겨 비교합니다.",
              caption: "거실과 방의 속도가 다르면 벽과 거리가 원인일 수 있습니다. 위치를 옮겨 비교합니다.",
              credit: "사진: Eren Li / Pexels",
              width: 1280,
              height: 800
            }
          },
          {
            type: "p",
            text: "와이파이 속도 문제는 대부분 대역 선택, 채널, 위치에서 정리됩니다. 유선 직결로 회선을 확인하고, 5GHz와 2.4GHz를 같은 자리에서 비교하고, 공유기를 눈에 보이는 곳으로 옮기는 세 단계만으로도 판단이 달라집니다. 장비 교체는 그 뒤에 결정해도 늦지 않습니다."
          },
          {
            type: "links",
            title: "이어서 보면 좋은 글",
            items: [
              { href: "/blog/wifi-connected-no-internet", label: "와이파이는 잡히는데 인터넷이 안 될 때", note: "IP·DNS·게이트웨이 확인" },
              { href: "/blog/router-change-printer-offline", label: "공유기를 바꾼 뒤 프린터가 오프라인일 때", note: "IP 대역과 포트" }
            ]
          },
          {
            type: "links",
            title: "같은 운영자의 다른 서비스",
            items: [
              { href: "https://www.bizaito.com", label: "온라인 세일즈맨 365", note: "프랜차이즈·청소·에어컨·전국 지점 전용몰 + 365일 자동 블로그·숏폼" },
              { href: "https://www.bizaito.com/store", label: "비자이토 스토어", note: "실전 전자책·비즈니스 도구" },
              { href: "https://neostools.com", label: "NEOS TOOLS", note: "설치 없이 쓰는 문서·이미지 도구" },
              { href: "https://indexworld.app", label: "INDEX WORLD", note: "지표를 읽는 기초" },
              { href: "https://play.bizaito.com", label: "챌린지아", note: "가입 없이 하는 두뇌 게임" }
            ]
          },
        ]
      }
    ],
    faq: [
      {
        q: "계약한 속도의 절반만 나오면 통신사에 항의해야 하나요?",
        a: "유선 직결에서도 절반이라면 회선 점검을 요청할 수 있습니다. 반대로 유선은 정상이고 무선만 낮다면 통신사 회선 문제가 아닙니다. 무선은 벽·거리·혼잡의 영향을 받아 계약 속도의 절반 이하가 나오는 일이 흔합니다."
      },
      {
        q: "공유기 안테나를 여러 개 세우면 더 빠른가요?",
        a: "안테나 방향은 신호 분포를 바꿉니다. 모두 수직으로 세우면 수평 방향으로 퍼지고, 하나를 눕히면 위아래 층에도 도달합니다. 개수보다 방향과 위치가 중요합니다."
      },
      {
        q: "5GHz가 더 빠른데 왜 자꾸 2.4GHz에 붙나요?",
        a: "기기가 신호가 강한 쪽을 고르기 때문입니다. 2.4GHz는 벽을 잘 통과해 멀리서도 세게 잡힙니다. 속도가 필요한 기기는 5GHz SSID를 따로 만들어 직접 연결하면 됩니다."
      },
      {
        q: "중계기를 쓰면 빨라지나요?",
        a: "중계기는 신호를 받아 다시 보내므로 속도가 절반으로 줄어드는 경우가 많습니다. 벽 하나를 넘기는 용도로는 유용하지만, 속도 개선을 기대하기는 어렵습니다. 가능하면 유선 연결이 가능한 메시 공유기를 쓰는 편이 낫습니다."
      }
    ],
    sources: [
      { publisher: "Microsoft Support", title: "Wi-Fi 신호 및 속도 문제 해결", url: "https://support.microsoft.com" },
      { publisher: "FCC", title: "무선 라우터 배치 안내", url: "https://www.fcc.gov" },
      { publisher: "Wi-Fi Alliance", title: "Wi-Fi 6 규격 개요", url: "https://www.wi-fi.org" }
    ],
    related: ["wifi-connected-no-internet", "bluetooth-keyboard-mouse-lag", "router-change-printer-offline"],
    image: { src: "/blog/wifi-speed-half-slow.svg", alt: "와이파이 속도 저하 원인을 점검하는 순서를 9:16 포스터로 담은 그림" },
    hashtags: ["#와이파이속도", "#5GHz", "#채널설정", "#공유기위치", "#속도측정", "#FIXWORLD"],
    recommendsHeading: "함께 보면 좋은 서비스",
    recommends: [
      {
        name: "BIZAITO",
        tagline: "온라인 세일즈맨 365 — 프랜차이즈·청소·에어컨·전국 지점·네트워크 사업자 전용몰 + 365일 자동 블로그·숏폼 영업 시스템 구축",
        body: "기기 문제를 정리하는 일은 하루의 작은 부분입니다. 진단 퍼널, 주문 접수, 결제, 블로그 발행까지 매일 반복되는 일을 자동으로 돌리는 구성은 비자이토의 온라인 세일즈맨 365로 맞춤 제작합니다. 프랜차이즈·청소·에어컨·전국 지점·네트워크 사업자 전용몰과 365일 자동 블로그·숏폼 영업 시스템을 내 이름·내 도메인으로 받을 수 있습니다.",
        points: [
          "프랜차이즈·청소·에어컨·전국 지점·네트워크 사업자 전용몰 구축",
          "365일 자동 블로그·숏폼 영업 시스템",
          "문의·결제·고객 안내를 한 화면으로 연결"
        ,
          "문의: support@bizaito.com"],
        href: "https://www.bizaito.com?utm_source=fixworld&utm_medium=referral&utm_campaign=blog-wifi",
        cta: "맞춤 제작 안내 보기 →",
        screenshot: { src: "/blog/bizaito-store-products.webp", alt: "비자이토 스토어의 사업자 쇼핑몰과 그룹 패키지 상품 카드가 보이는 실제 화면" },
        logo: { src: "/blog/bizaito-mark.png", alt: "비자이토 로고" }
      },
      {
        name: "CHALLENZIA",
        tagline: "가입 없이 바로 하는 두뇌 게임",
        body: "점검을 마치고 머리를 식히고 싶다면, 눈썰미·기억력·계산력을 짧게 겨루는 챌린지아를 권합니다. 설치 없이 브라우저에서 시작하고, 모임에서 방을 만들어 같은 보드로 점수를 겨룰 수 있습니다.",
        points: ["가입·설치 없이 바로 시작", "눈썰미·기억력·계산력 3종", "방을 만들어 함께 겨루기"],
        href: "https://play.bizaito.com/?utm_source=fixworld&utm_medium=referral&utm_campaign=blog-wifi",
        cta: "바로 플레이하기 →",
        screenshot: { src: "/blog/challenzia-calc-screen.webp", alt: "챌린지아 계산력 게임의 실제 플레이 화면" },
        logo: { src: "/blog/challenzia-mark.png", alt: "챌린지아 로고" }
      }
    ],
  }
,
  sharedPrinterAccessDenied
];
