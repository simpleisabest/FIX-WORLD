import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { brandOf, contentLocales, fixText, fixes, hasContent, riskLabelKey, topicLabelKey, topics, type Topic } from "@/lib/content";
import { ContentFooter, ContentHeader } from "./content-shell";
import { HubTaxonomy } from "./hub-taxonomy";
import { PartnerCta } from "./partner-cta";

function isTopic(value: string | undefined): value is Topic {
  return topics.includes(value as Topic);
}

export function FixesIndex({ locale, t, topic }: { locale: Locale; t: Messages; topic?: string }) {
  const active = isTopic(topic) ? topic : null;
  const list = active ? fixes.filter((fix) => fix.topic === active) : fixes;
  const readable = hasContent(locale);
  const published = readable ? locale : contentLocales[0];

  return (
    <div className="site-shell">
      <ContentHeader locale={locale} t={t} />
      <main id="top" tabIndex={-1}>
        <section className="section fixes-hero">
          <div className="container">
            <p className="section-kicker">{t.content.eyebrow}</p>
            <h1 className="fixes-hero__title">{t.content.indexTitle}</h1>
            <p className="fixes-hero__intro">{t.content.indexIntro}</p>
            <p className="fixes-hero__count">
              {list.length} {t.content.guidesLabel}
            </p>
            <p className="fixes-hero__notice">{readable ? t.content.availableNotice : t.content.languageNotice}</p>
            <p className="fixes-hero__radar">
              <Link href={`/${locale}/radar`}>{t.radar.title} →</Link>
            </p>
          </div>
        </section>

        <section className="section section--tight">
          <div className="container">
            <nav className="topic-filter" aria-label={t.content.allTopics}>
              <Link className={active === null ? "topic-chip is-active" : "topic-chip"} href={`/${locale}/fixes`}>
                {t.content.allTopics}
              </Link>
              {topics.map((item) => (
                <Link
                  className={active === item ? "topic-chip is-active" : "topic-chip"}
                  key={item}
                  href={`/${locale}/fixes?topic=${item}`}
                >
                  {t.content.topics[topicLabelKey(item)]}
                </Link>
              ))}
            </nav>

            <ul className="fix-list">
              {list.map((fix) => {
                const text = fixText(fix, published);
                const risk = riskLabelKey(fix.risk);
                return (
                  <li key={fix.slug}>
                    <Link className="fix-card" href={`/${published}/fixes/${fix.slug}`} lang={published}>
                      <span className="fix-card__brand">{brandOf(fix)}</span>
                      <h2 className="fix-card__title">{text.title}</h2>
                      <p className="fix-card__symptom">{text.symptom}</p>
                      <span className="fix-card__meta">
                        <span className="fix-chip">{t.content.topics[topicLabelKey(fix.topic)]}</span>
                        <span className="fix-chip fix-chip--risk">{t.content.risk}: {t.content[risk]}</span>
                        {fix.sources[0]?.retrieved ? <span className="fix-chip">{t.content.retrievedLabel} {fix.sources[0].retrieved}</span> : null}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
        <HubTaxonomy t={t} />
        <PartnerCta t={t} />
      </main>
      <ContentFooter t={t} locale={locale} />
    </div>
  );
}
