import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import {
  brandOf,
  confidenceLabelKey,
  contentLocales,
  fixText,
  hasContent,
  relatedFixes,
  riskLabelKey,
  topicLabelKey,
  type Fix,
} from "@/lib/content";
import { ContentFooter, ContentHeader } from "./content-shell";
import { PartnerCta } from "./partner-cta";

export function FixArticle({ fix, locale, t }: { fix: Fix; locale: Locale; t: Messages }) {
  const readable = hasContent(locale);
  const textLocale = readable ? locale : contentLocales[0];
  const text = fixText(fix, textLocale);
  const risk = riskLabelKey(fix.risk);
  const confidence = confidenceLabelKey(fix.confidence);
  const related = relatedFixes(fix);

  return (
    <div className="site-shell">
      <ContentHeader locale={locale} t={t} />
      <main id="top" tabIndex={-1}>
        <article className="section fix-article">
          <div className="container fix-article__body">
            <Link className="back-link" href={`/${locale}/fixes`}>
              {t.content.backToIndex}
            </Link>

            <p className="section-kicker">
              {brandOf(fix)} · {t.content.topics[topicLabelKey(fix.topic)]}
            </p>
            <h1 className="fix-article__title" lang={textLocale}>
              {text.title}
            </h1>
            <p className="fix-article__symptom" lang={textLocale}>
              {text.symptom}
            </p>

            <dl className="fix-facts">
              <div>
                <dt>{t.content.risk}</dt>
                <dd className={`risk risk--${fix.risk}`}>{t.content[risk]}</dd>
              </div>
              <div>
                <dt>{t.content.confidence}</dt>
                <dd>{t.content[confidence]}</dd>
              </div>
              <div>
                <dt>{t.content.retrievedLabel}</dt>
                <dd>{fix.retrieved}</dd>
              </div>
            </dl>

            <section className="fix-section" aria-labelledby="before-heading">
              <h2 id="before-heading">{t.safetyEyebrow}</h2>
              <ul className="fix-list-bullets">{text.before.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>

            <section className="fix-section" aria-labelledby="scope-heading">
              <h2 id="scope-heading">{t.content.appliesTo}</h2>
              <p>{text.appliesTo}</p>
            </section>

            <section className="fix-section" aria-labelledby="causes-heading">
              <h2 id="causes-heading">{t.content.causes}</h2>
              <ul className="fix-list-bullets">{text.causes.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>

            <section className="fix-section" aria-labelledby="checks-heading">
              <h2 id="checks-heading">{t.content.checks}</h2>
              <ol className="fix-list-steps">{text.checks.map((item) => <li key={item}>{item}</li>)}</ol>
            </section>

            <section className="fix-section" aria-labelledby="steps-heading">
              <h2 id="steps-heading">{t.content.steps}</h2>
              <ol className="fix-list-steps">{text.steps.map((item) => <li key={item}>{item}</li>)}</ol>
            </section>

            <section className="fix-section" aria-labelledby="rollback-heading">
              <h2 id="rollback-heading">{t.content.rollback}</h2>
              <p>{text.rollback}</p>
            </section>

            <section className="fix-section fix-section--alert" aria-labelledby="escalate-heading">
              <h2 id="escalate-heading">{t.content.escalate}</h2>
              <p>{text.escalate}</p>
            </section>

            <section className="fix-section" aria-labelledby="sources-heading">
              <h2 id="sources-heading">{t.content.sources}</h2>
              <ul className="fix-sources">
                {fix.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} rel="noreferrer noopener" target="_blank">
                      {source.title}
                    </a>
                    <span className="fix-source__meta">
                      {source.publisher} · {t.content.retrievedLabel} {source.retrieved}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {related.length > 0 ? (
              <section className="fix-section" aria-labelledby="related-heading">
                <h2 id="related-heading">{t.content.related}</h2>
                <ul className="fix-related">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/${textLocale}/fixes/${item.slug}`}>
                        {fixText(item, textLocale).title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            <PartnerCta t={t.partners} />
          </div>
        </article>
      </main>
      <ContentFooter t={t} locale={locale} />
    </div>
  );
}
