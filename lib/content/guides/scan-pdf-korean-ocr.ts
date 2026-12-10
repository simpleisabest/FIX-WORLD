import type { BlogPost } from "../blog.ts";

export const scanPdfKoreanOcr: BlogPost = {
  slug: "scan-pdf-korean-ocr",
  title: "스캔한 PDF에 한글 OCR 넣기: 검색되는 문서로 만드는 순서",
  description:
    "스캔한 PDF는 사진 묶음이라 글자를 검색할 수 없습니다. OCR이 무엇을 바꾸고 무엇을 바꾸지 못하는지, 한글 인식률을 올리는 스캔 설정과 개인정보를 지키는 처리 순서를 정리했습니다.",
  category: "스캐너",
  publishedAt: "2026-12-06",
  reviewedAt: "2026-12-06",
  readingMinutes: 9,
  keywords: ["스캔 PDF OCR", "한글 OCR", "PDF 검색 안됨", "스캔 문서 텍스트", "OCR 정확도", "PDF 텍스트 추출"],
  appliesTo: "종이 문서를 스캔해 만든 PDF에서 글자를 검색하거나 복사하고 싶은 경우. 계약서·증명서처럼 원본 보존이 중요한 문서는 별도 사본으로 작업합니다.",
  safety: [
    "OCR은 원본을 바꾸지 않지만, 도구에 따라 파일을 새로 저장합니다. 원본 스캔 파일을 따로 보관하세요.",
    "신분증·계약서처럼 민감한 문서는 외부 서버로 전송되는 무료 OCR 사이트 사용을 피합니다.",
    "인식 결과는 사람이 확인해야 합니다. 숫자와 고유명사는 특히 틀리기 쉽습니다."
  ],
  summary: [
    "스캔 PDF에는 글자 이미지만 있고 텍스트 정보가 없습니다. OCR은 이미지를 읽어 보이지 않는 텍스트 레이어를 추가합니다.",
    "한글 인식률은 스캔 해상도(200~300dpi), 기울기, 대비, 글꼴 크기에 크게 영향을 받습니다.",
    "OCR 후에도 문서 모양은 그대로이며, 검색·복사·화면 읽기 기능이 생깁니다.",
    "민감한 문서는 브라우저 안에서 처리되는 도구를 쓰거나, 오프라인 프로그램으로 처리합니다."
  ],
  sections: [
    {
      id: "why-no-text",
      heading: "스캔 PDF에 검색이 안 되는 이유",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/scan-pdf-korean-ocr-photo-1.webp",
              alt: "종이 문서를 스캔한 뒤 OCR을 돌리면 글자를 복사하고 검색할 수 있는 PDF가 됩니다.",
              caption: "종이 문서를 스캔한 뒤 OCR을 돌리면 글자를 복사하고 검색할 수 있는 PDF가 됩니다.",
              credit: "사진: Mikhail Nilov / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "p",
          text: "복합기에서 만든 PDF는 각 페이지를 사진처럼 저장합니다. 사람 눈에는 글자로 보이지만 파일 안에는 픽셀만 있어서, 검색 프로그램은 글자를 찾지 못합니다. 이 상태를 ‘이미지 PDF’라고 합니다."
        },
        {
          type: "p",
          text: "OCR(광학 문자 인식)은 이미지에서 글자 모양을 찾아 텍스트로 바꿉니다. OCR을 거친 PDF는 이미지 위에 보이지 않는 텍스트 레이어가 얹힌 형태가 되어, 화면은 그대로인데 검색과 복사가 가능해집니다."
        }
      ]
    },
    {
      id: "scan-settings",
      heading: "인식률을 높이는 스캔 설정",
      blocks: [
        {
          type: "table",
          caption: "설정별 권장값",
          head: ["항목", "권장", "이유"],
          rows: [
            ["해상도", "300dpi", "본문 글자 인식에 충분하고 파일 크기가 감당 가능"],
            ["색상", "흑백 또는 회색조", "배경이 깨끗해 글자 경계가 선명"],
            ["기울기", "자동 보정 켬", "기울면 줄 단위 인식이 어긋남"],
            ["대비", "자동 또는 중간", "너무 진하면 가는 획이 뭉개짐"],
            ["파일 형식", "PDF(이미지+텍스트)", "OCR 결과를 함께 저장"]
          ]
        },
        {
          type: "p",
          text: "이미 150dpi로 스캔해 둔 문서라면 OCR이 잘 되지 않을 수 있습니다. 원본 종이가 있다면 300dpi로 다시 스캔하는 편이 빠릅니다. 원본이 없으면 확대나 선명화를 먼저 적용해 보세요."
        }
      ]
    },
    {
      id: "ocr-steps",
      heading: "OCR을 적용하는 순서",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/scan-pdf-korean-ocr-photo-2.webp",
              alt: "스캔 품질이 낮으면 인식률도 떨어집니다. 300dpi 안팎의 흑백 스캔이 무난합니다.",
              caption: "스캔 품질이 낮으면 인식률도 떨어집니다. 300dpi 안팎의 흑백 스캔이 무난합니다.",
              credit: "사진: Kampus / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "steps",
          items: [
            "원본 스캔 파일을 복사해 작업용 사본을 만듭니다.",
            "사용할 OCR 도구에서 언어를 한국어(+영어)로 지정합니다.",
            "페이지 방향과 기울기를 자동 보정합니다.",
            "OCR을 실행하고 텍스트 레이어가 추가된 PDF를 저장합니다.",
            "검색으로 문서 중간의 단어를 찾아 실제로 걸리는지 확인합니다.",
            "숫자와 이름이 많은 페이지는 원본과 나란히 놓고 대조합니다."
          ]
        },
        {
          type: "note",
          title: "도구 선택 기준",
          text: "브라우저에서 파일을 서버로 올리는 도구는 편하지만 민감한 문서에는 맞지 않습니다. 오프라인 프로그램이나 기기 안에서 처리하는 도구를 먼저 검토하세요."
        }
      ]
    },
    {
      id: "limits",
      heading: "OCR이 잘하는 것과 못하는 것",
      blocks: [
        {
          type: "p",
          text: "OCR은 깨끗한 활자 본문에 강합니다. 반면 손글씨, 도장, 표의 세로 병합 셀, 작은 각주, 배경 무늬 위 글자는 자주 틀립니다. 한글은 받침과 유사 글자(예: ‘ㅇ’과 ‘ㅎ’)를 혼동하기도 합니다."
        },
        {
          type: "checklist",
          title: "OCR 결과 확인표",
          items: [
            "문서 첫 페이지와 마지막 페이지의 텍스트가 검색된다.",
            "숫자(금액, 날짜, 계좌번호)를 원본과 대조했다.",
            "표 안의 셀 순서가 뒤섞이지 않았다.",
            "OCR 후에도 페이지 이미지가 깨지지 않았다.",
            "원본 스캔 파일을 별도로 보관했다."
          ]
        }
      ]
    },
    {
      id: "privacy",
      heading: "민감한 문서를 다룰 때",
      blocks: [
          {
            type: "figure",
            image: {
              src: "/blog/scan-pdf-korean-ocr-photo-3.webp",
              alt: "서류를 검토하며 스캔하면 어느 부분이 잘못 읽혔는지 바로 확인할 수 있습니다.",
              caption: "서류를 검토하며 스캔하면 어느 부분이 잘못 읽혔는지 바로 확인할 수 있습니다.",
              credit: "사진: Pavel Danilyuk / Pexels",
              width: 1280,
              height: 800
            }
          },
        {
          type: "p",
          text: "OCR은 문서 내용을 읽는 작업이라 개인정보가 그대로 드러납니다. 무료 온라인 도구는 업로드한 파일을 서버에서 처리하는 경우가 많으므로, 계약서·신분증·의료 서류는 기기 안에서 처리되는 도구를 쓰는 편이 안전합니다."
        },
        {
          type: "warning",
          text: "OCR 결과를 메일이나 메신저로 보낼 때는 텍스트 레이어에 원본에 없던 정보가 들어가지 않았는지 확인하세요. 스캔 배경의 메모나 도장까지 인식되는 경우가 있습니다."
        }
      ]
    }
  ],
  howTo: {
    name: "스캔 PDF를 검색 가능한 문서로 만들기",
    steps: [
      "원본 스캔 PDF의 사본을 만듭니다.",
      "300dpi·흑백으로 스캔했는지 확인합니다.",
      "OCR 도구에서 한국어를 선택합니다.",
      "기울기 보정과 OCR을 실행합니다.",
      "검색으로 본문 단어가 찾아지는지 확인합니다.",
      "숫자와 고유명사를 원본과 대조합니다."
    ]
  },
  faq: [
    {
      q: "OCR을 하면 파일이 많이 커지나요?",
      a: "텍스트 레이어가 추가되지만 이미지에 비하면 작은 편입니다. 다만 도구가 이미지를 다시 압축하면 품질이 달라질 수 있으니 원본과 비교해 보세요."
    },
    {
      q: "한글이 영어로 인식됩니다.",
      a: "OCR 언어 설정이 영어로 되어 있을 수 있습니다. 한국어 또는 한국어+영어를 선택하고 다시 실행하세요. 한글과 영어가 섞인 문서는 두 언어를 함께 지정하는 편이 좋습니다."
    },
    {
      q: "표 안의 글자가 순서가 뒤바뀝니다.",
      a: "OCR은 표 구조를 완벽하게 이해하지 못합니다. 표는 별도로 확인하고, 필요한 경우 표만 다시 스캔하거나 수작업으로 정리하세요."
    },
    {
      q: "이미 스캔한 PDF를 다시 스캔하지 않고 OCR할 수 있나요?",
      a: "가능합니다. 기존 PDF를 OCR 도구에 넣으면 텍스트 레이어를 추가할 수 있습니다. 다만 원본 해상도가 낮으면 인식률도 낮습니다."
    }
  ],
  sources: [
    { publisher: "Adobe", title: "스캔 문서의 OCR 텍스트 인식", url: "https://helpx.adobe.com/acrobat" },
    { publisher: "Microsoft Support", title: "Windows에서 OCR 사용", url: "https://support.microsoft.com" },
    { publisher: "Epson Support", title: "스캔 시 OCR 설정", url: "https://support.epson.net" }
  ],
  related: ["scan-vertical-lines", "scanner-not-found-network", "mac-printer-ppd-missing"],
  image: { src: "/blog/scan-pdf-korean-ocr.svg", alt: "스캔 이미지 위에 OCR 텍스트 레이어가 추가되는 구조를 나타낸 그림" },
  hashtags: ["#PDFOCR", "#한글OCR", "#스캔문서", "#PDF검색", "#문서디지털화", "#FIXWORLD"]
};
