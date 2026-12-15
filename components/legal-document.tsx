import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { legalDocFor, type LegalKind } from "@/lib/legal-docs";
import { ContentFooter, ContentHeader } from "./content-shell";

/**
 * 약관·개인정보 문서 화면.
 *
 * 본문 문장은 전부 lib/legal-docs.ts 에서 온다(화면에 하드코딩된 문구 없음).
 * 머리말·꼬리말은 사이트 공통 셸을 그대로 써서 어느 문서에서든 홈·언어·테마·공유로 돌아갈 수 있게 한다.
 */
export function LegalPage({ kind, locale }: { kind: LegalKind; locale: Locale }) {
  const t = getMessages(locale);
  const doc = legalDocFor(kind, locale);
  const home = `/${locale}`;
  return (
    <>
      <ContentHeader locale={locale} t={t} />
      <main className="legal-doc">
        <div className="container legal-doc__inner">
          <nav className="legal-doc__crumb" aria-label={doc.labels.contents}>
            <Link href={home}>{doc.labels.home}</Link>
            <span aria-hidden="true">/</span>
            <span>{doc.title}</span>
          </nav>

          <h1 className="legal-doc__title">{doc.title}</h1>
          <p className="legal-doc__updated">
            {doc.labels.effective} {doc.updated}
          </p>
          <p className="legal-doc__intro">{doc.intro}</p>

          <nav className="legal-doc__tabs" aria-label={doc.labels.contents}>
            <Link
              className={kind === "privacy" ? "legal-doc__tab is-current" : "legal-doc__tab"}
              href={`${home}/privacy`}
              aria-current={kind === "privacy" ? "page" : undefined}
            >
              {doc.labels.privacy}
            </Link>
            <Link
              className={kind === "terms" ? "legal-doc__tab is-current" : "legal-doc__tab"}
              href={`${home}/terms`}
              aria-current={kind === "terms" ? "page" : undefined}
            >
              {doc.labels.terms}
            </Link>
          </nav>

          <ol className="legal-doc__contents">
            {doc.sections.map((section, index) => (
              <li key={section.heading}>
                <a href={`#section-${index + 1}`}>{section.heading}</a>
              </li>
            ))}
          </ol>

          <div className="legal-doc__body">
            {doc.sections.map((section, index) => (
              <section id={`section-${index + 1}`} key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 60)}>{paragraph}</p>
                ))}
              </section>
            ))}

            <section className="legal-doc__operator">
              <h2>{doc.contactHeading}</h2>
              {doc.contactLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </section>
          </div>
        </div>
      </main>
      <ContentFooter t={t} locale={locale} />
    </>
  );
}
