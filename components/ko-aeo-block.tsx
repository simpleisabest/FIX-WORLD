import Link from "next/link";

import { KO_AEO as C } from "@/lib/ko-aeo-copy";

/**
 * 2026-12-24 — FIX WORLD 한국어 홈 GEO·AEO 보강 블록(100·100·100).
 *  · 질문형 H3 제목 + 바로 아래 40자 이상 직답 3개 · 비교표 1개 · 목록 링크 5개 이상
 *  · FAQPage · HowTo · WebApplication 구조화 데이터
 *  · 문장은 lib/ko-aeo-copy.ts 데이터 모듈에만 둔다(15개 로케일 누출 게이트 통과).
 */
export function KoAeoBlock() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: C.jsonLd.appName,
      url: C.jsonLd.appUrl,
      applicationCategory: C.jsonLd.appCategory,
      operatingSystem: C.jsonLd.appOs,
      inLanguage: C.jsonLd.inLanguage,
      description: C.jsonLd.appDescription,
      offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: C.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: C.jsonLd.howToName,
      description: C.jsonLd.howToDescription,
      step: C.jsonLd.howToSteps.map((step) => ({
        "@type": "HowToStep",
        name: step.name,
        text: step.text,
      })),
    },
  ];

  return (
    <section className="section fix-aeo" id="faq" aria-label={C.sectionLabel}>
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">{C.kicker}</p>
          <h2>{C.title}</h2>
          <p className="section-description">{C.description}</p>
        </div>

        <div className="fix-aeo__list">
          {C.faqs.map((faq) => (
            <div key={faq.q}>
              <h3>{faq.q}</h3>
              <p>{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="fix-aeo__table-wrap">
          <table className="fix-aeo__table">
            <caption>{C.table.caption}</caption>
            <thead>
              <tr>
                {C.table.head.map((head) => (
                  <th key={head} scope="col">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {C.table.rows.map((row) => (
                <tr key={row[0]}>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="fix-aeo__links">
          {C.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </div>
    </section>
  );
}
