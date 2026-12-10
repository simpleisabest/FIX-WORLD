import type { BlogPost } from "../blog.ts";

export const windowsPrintSpoolerStuck: BlogPost = {
  slug: "windows-print-spooler-stuck",
  title: "인쇄 대기열이 멈췄을 때: 스풀러를 안전하게 다시 시작하는 순서",
  description:
    "인쇄를 눌러도 대기열에서 멈춰 있거나, 취소한 작업이 계속 남아 있는 경우가 있습니다. 인쇄 스풀러를 재시작하고 남은 작업 파일을 지우는 순서, 프린터를 다시 설치하지 않고 해결하는 방법을 정리했습니다.",
  category: "윈도우",
  publishedAt: "2026-12-06",
  reviewedAt: "2026-12-06",
  readingMinutes: 7,
  keywords: ["인쇄 대기열 멈춤", "스풀러 재시작", "프린터 작업 취소 안됨", "Print Spooler", "인쇄 오류", "대기열 삭제"],
  appliesTo: "윈도우 10·11에서 인쇄 작업이 ‘대기 중’ 또는 ‘오류’로 멈춰 있고, 취소해도 사라지지 않는 경우.",
  safety: [
    "스풀러를 중지하면 그동안의 인쇄 작업이 모두 멈춥니다. 다른 사람이 쓰는 공용 PC에서는 먼저 알립니다.",
    "대기열 파일을 지우기 전에 필요한 인쇄 작업이 없는지 확인합니다.",
    "관리자 권한이 없으면 서비스를 다시 시작할 수 없습니다."
  ],
  summary: [
    "인쇄가 멈추는 가장 흔한 원인은 인쇄 스풀러 서비스가 멈췄거나, 손상된 작업 파일이 대기열에 남아 있는 것입니다.",
    "서비스에서 Print Spooler를 중지하고, 대기열 폴더의 파일을 지운 뒤 서비스를 다시 시작하면 대부분 해결됩니다.",
    "프린터를 지웠다 다시 설치하기 전에 이 순서를 먼저 해 보세요. 재설치보다 빠르고 되돌리기도 쉽습니다.",
    "같은 증상이 반복되면 드라이버 충돌이나 인쇄 프로세서 문제일 수 있어 드라이버 교체를 검토합니다."
  ],
  sections: [
    {
      id: "symptom",
      heading: "대기열이 멈춘 상태 구분",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/windows-print-spooler-stuck-photo-1.webp",
              alt: "인증 실패나 대기열 오류 문구가 뜨면 스풀러를 멈추고 남은 작업을 정리합니다.",
              caption: "인증 실패나 대기열 오류 문구가 뜨면 스풀러를 멈추고 남은 작업을 정리합니다.",
              credit: "사진: Markusspiske / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "p",
          text: "인쇄를 누르면 작업이 대기열에 들어가고, 스풀러가 이를 프린터로 보냅니다. 프린터가 응답하지 않거나 파일이 손상되면 작업이 ‘인쇄 중’에서 멈춥니다. 뒤에 쌓인 작업도 함께 막히기 때문에, 하나를 취소해도 줄이 풀리지 않습니다."
        },
        {
          type: "table",
          caption: "대기열 상태별 의미",
          head: ["표시", "의미", "할 일"],
          rows: [
            ["대기 중", "순서를 기다리는 중", "앞 작업이 막혔는지 확인"],
            ["인쇄 중에서 멈춤", "프린터 응답 없음 또는 파일 손상", "스풀러 재시작"],
            ["오류", "드라이버·포트·프린터 상태 문제", "포트와 프린터 전원 확인"],
            ["삭제 중에서 멈춤", "작업 파일이 잠겨 있음", "스풀러 중지 후 파일 삭제"]
          ]
        }
      ]
    },
    {
      id: "restart",
      heading: "스풀러 다시 시작하기",
      blocks: [
        {
          type: "steps",
          items: [
            "Win + R을 눌러 services.msc를 입력하고 실행합니다.",
            "목록에서 Print Spooler를 찾아 마우스 오른쪽 버튼을 누릅니다.",
            "‘중지’를 선택하고 서비스가 멈출 때까지 기다립니다.",
            "탐색기 주소창에 %SystemRoot%\\System32\\spool\\PRINTERS를 입력합니다.",
            "폴더 안의 파일을 모두 삭제합니다. 폴더 자체는 지우지 않습니다.",
            "서비스로 돌아가 Print Spooler를 ‘시작’합니다.",
            "프린터 및 스캐너에서 대기열을 열어 비어 있는지 확인합니다."
          ]
        },
        {
          type: "warning",
          text: "PRINTERS 폴더의 파일은 인쇄 중이던 작업입니다. 지우면 그 작업은 사라집니다. 공용 프린터라면 다른 사용자의 작업이 남아 있지 않은지 먼저 확인하세요."
        }
      ]
    },
    {
      id: "after",
      heading: "재시작 후에도 남는 문제",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/windows-print-spooler-stuck-photo-2.webp",
              alt: "대기열이 멈춘 뒤에는 인쇄 작업을 모두 지우고 서비스를 다시 시작하는 순서가 안전합니다.",
              caption: "대기열이 멈춘 뒤에는 인쇄 작업을 모두 지우고 서비스를 다시 시작하는 순서가 안전합니다.",
              credit: "사진: Technobulka / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "p",
          text: "대기열은 비었는데 인쇄가 안 되면 프린터 포트와 전원을 확인합니다. 프린터가 오프라인이면 대기열이 다시 막힙니다. 프린터를 껐다 켜고, 네트워크 프린터는 IP가 바뀌지 않았는지 봅니다."
        },
        {
          type: "checklist",
          title: "재시작 후 점검표",
          items: [
            "대기열이 비어 있다.",
            "프린터 상태가 ‘준비’ 또는 ‘온라인’이다.",
            "프린터 포트가 현재 IP 또는 USB를 가리킨다.",
            "테스트 페이지가 인쇄된다.",
            "같은 작업을 다시 보냈을 때 멈추지 않는다."
          ]
        }
      ]
    },
    {
      id: "repeat",
      heading: "같은 증상이 반복될 때",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/windows-print-spooler-stuck-photo-3.webp",
              alt: "오류 문구의 코드를 그대로 검색하면 원인이 좁혀지는 경우가 많습니다.",
              caption: "오류 문구의 코드를 그대로 검색하면 원인이 좁혀지는 경우가 많습니다.",
              credit: "사진: Markusspiske / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "p",
          text: "특정 문서에서만 멈춘다면 그 문서의 글꼴이나 이미지가 원인일 수 있습니다. 다른 문서로 시험해 보고, PDF라면 ‘PDF로 인쇄’ 대신 다른 형식으로 저장해 다시 인쇄하세요. 특정 프로그램에서만 생기면 해당 프로그램의 인쇄 설정을 확인합니다."
        },
        {
          type: "p",
          text: "모든 작업이 반복해서 멈추면 드라이버를 교체합니다. 제조사 기본 드라이버(PCL/PS)로 바꾸고, 인쇄 프로세서가 맞지 않는 경우가 있는지 확인하세요. 그래도 안 되면 프린터를 제거하고 포트까지 새로 만듭니다."
        }
      ]
    }
  ],
  howTo: {
    name: "윈도우 인쇄 대기열 초기화",
    steps: [
      "services.msc에서 Print Spooler를 찾습니다.",
      "서비스를 중지합니다.",
      "spool\\PRINTERS 폴더의 파일을 모두 삭제합니다.",
      "Print Spooler를 다시 시작합니다.",
      "대기열이 비었는지 확인합니다.",
      "테스트 페이지를 인쇄합니다."
    ]
  },
  faq: [
    {
      q: "대기열에서 취소를 눌러도 작업이 사라지지 않습니다.",
      a: "작업 파일이 잠겨 있으면 취소가 되지 않습니다. 스풀러를 중지한 뒤 PRINTERS 폴더의 파일을 지우고 서비스를 다시 시작하세요."
    },
    {
      q: "스풀러가 자동으로 다시 멈춥니다.",
      a: "손상된 작업이나 드라이버 충돌이 반복되는 상태입니다. 대기열을 비운 뒤 문제가 된 문서를 다른 형식으로 다시 인쇄하고, 계속되면 드라이버를 교체하세요."
    },
    {
      q: "관리자 권한이 없다고 나옵니다.",
      a: "서비스 중지와 폴더 삭제에는 관리자 권한이 필요합니다. 회사 PC라면 전산 담당자에게 요청하세요."
    },
    {
      q: "네트워크 프린터만 대기열이 막힙니다.",
      a: "프린터가 오프라인이거나 포트 주소가 바뀌었을 수 있습니다. 프린터 전원과 IP를 확인하고, PC의 포트가 그 주소를 가리키는지 보세요."
    }
  ],
  sources: [
    { publisher: "Microsoft Support", title: "프린터 스풀러 문제 해결", url: "https://support.microsoft.com" },
    { publisher: "Microsoft Learn", title: "Print Spooler 서비스 개요", url: "https://learn.microsoft.com" },
    { publisher: "HP Support", title: "인쇄 대기열 지우기", url: "https://support.hp.com" }
  ],
  related: ["windows-printer-offline", "windows-update-printer-gone", "printer-paper-jam"],
  image: { src: "/blog/windows-print-spooler-stuck.svg", alt: "윈도우 인쇄 스풀러 서비스를 중지하고 대기열을 비우는 순서를 나타낸 그림" },
  hashtags: ["#인쇄대기열", "#스풀러", "#윈도우인쇄", "#프린터오류", "#PrintSpooler", "#FIXWORLD"]
};
