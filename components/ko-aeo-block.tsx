import Link from "next/link";

/**
 * 2026-12-24 — FIX WORLD 한국어 홈 GEO·AEO 보강 블록(100·100·100).
 *  · 질문형 H3 제목 + 바로 아래 40자 이상 직답 3개 · 비교표 1개 · 목록 링크 5개 이상
 *  · FAQPage · HowTo · WebApplication 구조화 데이터
 */
export function KoAeoBlock() {
  return (
    <section className="section fix-aeo" id="faq" aria-label="자주 묻는 질문과 이용 안내">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">HELP &amp; GUIDE</p>
          <h2>프린터·스캐너 고장, 자주 묻는 질문</h2>
          <p className="section-description">
            증상을 고르면 원인과 해결 순서를 안내하는 무료 가이드입니다. 아래 질문과 답을 그대로 읽어도 바로 점검을 시작할 수 있습니다.
          </p>
        </div>

        <div className="fix-aeo__list">
          <div>
            <h3>프린터가 인쇄를 못 할 때는 무엇부터 확인하나요?</h3>
            <p>
              전원과 케이블 연결, 용지 걸림, 잉크·토너 잔량을 차례로 확인한 뒤 대기열(스풀러)을 비워 주십시오. 대부분의 인쇄 멈춤은 이 세 가지 점검으로 5분 안에 원인을 찾을 수 있습니다.
            </p>
          </div>
          <div>
            <h3>무선 프린터가 와이파이에 연결되지 않으면 어떻게 하나요?</h3>
            <p>
              공유기와 프린터의 거리를 3미터 이내로 줄이고 2.4GHz 대역에 연결해 보십시오. 프린터 주소를 다시 받아 등록하면 같은 증상의 대부분이 해결됩니다.
            </p>
          </div>
          <div>
            <h3>스캔한 문서를 검색 가능한 PDF로 만들 수 있나요?</h3>
            <p>
              스캔할 때 OCR 옵션을 켜면 글자를 인식해 검색되고 복사되는 PDF로 저장됩니다. 인식률을 높이려면 300dpi 이상으로 스캔하고 문서를 평평하게 놓으십시오.
            </p>
          </div>
        </div>

        <div className="fix-aeo__table-wrap">
          <table className="fix-aeo__table">
            <caption>2026년 12월 기준 · FIX WORLD 무료 가이드 한눈에 보기</caption>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">제공 내용</th>
                <th scope="col">이런 분께</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>프린터 문제 해결</td>
                <td>브랜드별 증상 · 원인 · 단계별 점검</td>
                <td>인쇄가 멈추거나 종이가 걸린 분</td>
              </tr>
              <tr>
                <td>스캐너 · OCR</td>
                <td>스캔 설정 · 한글 OCR · 저장 형식</td>
                <td>종이 문서를 검색 가능한 파일로 만들 분</td>
              </tr>
              <tr>
                <td>네트워크 · 공유기</td>
                <td>와이파이 연결 · 속도 · 스풀러 점검</td>
                <td>무선 연결이 끊기거나 느린 분</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ul className="fix-aeo__links">
          <li><Link href="/ko/fixes">증상별 해결 가이드 전체 보기</Link></li>
          <li><Link href="/ko/fixes/brother-print-unable-xx">브라더 인쇄 불가 해결 방법</Link></li>
          <li><Link href="/ko/fixes/canon-pixma-5b00-ink-absorber">캐논 5B00 잉크 흡수체 오류 해결</Link></li>
          <li><Link href="/ko/privacy">개인정보처리방침</Link></li>
          <li><Link href="/ko/terms">이용약관</Link></li>
        </ul>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebApplication",
                name: "FIX WORLD™",
                url: "https://fixworld.app/",
                applicationCategory: "UtilitiesApplication",
                operatingSystem: "Web",
                inLanguage: "ko-KR",
                description: "프린터·스캐너·공유기 고장 증상을 고르면 원인과 해결 순서를 안내하는 무료 가이드입니다.",
                offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "프린터가 인쇄를 못 할 때는 무엇부터 확인하나요?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "전원과 케이블 연결, 용지 걸림, 잉크·토너 잔량을 차례로 확인한 뒤 대기열(스풀러)을 비워 주십시오. 대부분의 인쇄 멈춤은 이 세 가지 점검으로 5분 안에 원인을 찾을 수 있습니다.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "무선 프린터가 와이파이에 연결되지 않으면 어떻게 하나요?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "공유기와 프린터의 거리를 3미터 이내로 줄이고 2.4GHz 대역에 연결해 보십시오. 프린터 주소를 다시 받아 등록하면 같은 증상의 대부분이 해결됩니다.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "스캔한 문서를 검색 가능한 PDF로 만들 수 있나요?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "스캔할 때 OCR 옵션을 켜면 글자를 인식해 검색되고 복사되는 PDF로 저장됩니다. 인식률을 높이려면 300dpi 이상으로 스캔하고 문서를 평평하게 놓으십시오.",
                    },
                  },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: "FIX WORLD로 프린터 고장 해결하는 방법",
                description: "증상을 고르고 해결 순서를 따라 점검하는 3단계입니다.",
                step: [
                  { "@type": "HowToStep", name: "증상 선택", text: "인쇄 불가, 용지 걸림, 무선 연결 등 증상을 고릅니다." },
                  { "@type": "HowToStep", name: "원인 확인", text: "브랜드별 원인과 확인 순서를 단계별로 따라갑니다." },
                  { "@type": "HowToStep", name: "해결·확인", text: "안내대로 점검한 뒤 시험 인쇄로 해결 여부를 확인합니다." },
                ],
              },
            ]),
          }}
        />
      </div>
    </section>
  );
}
