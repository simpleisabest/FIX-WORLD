import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { radarDate, radarGeneratedAt, radarGroups, radarStatusKey, type RadarItem } from "@/lib/radar";
import { ContentFooter, ContentHeader } from "./content-shell";

function RadarCard({ item, t }: { item: RadarItem; t: Messages }) {
  const status = radarStatusKey(item.status);
  return (
    <li>
      <article className="fix-card radar-card">
        <p className="fix-card__brand">
          {item.publisher}
          {item.region ? <span> · {item.region}</span> : null}
        </p>
        <h3 className="fix-card__title" lang={item.lang}>
          {item.title}
        </h3>
        <p className="fix-card__meta">
          {status ? <span className={`fix-chip radar-chip radar-chip--${status}`}>{t.radar.status[status]}</span> : null}
          <time className="fix-chip" dateTime={item.publishedAt} dir="ltr">
            {radarDate(item.publishedAt)}
          </time>
          {item.identifier ? <span className="fix-chip">{item.identifier}</span> : null}
        </p>
        <p className="fix-card__symptom">
          <a className="radar-link" href={item.url} rel="noopener noreferrer" target="_blank">
            {t.radar.source} ↗
          </a>
        </p>
      </article>
    </li>
  );
}

export function RadarPage({ locale, t }: { locale: Locale; t: Messages }) {
  const groups = radarGroups();
  return (
    <div className="site-shell">
      <ContentHeader locale={locale} t={t} />
      <main id="top" tabIndex={-1}>
        <section className="section fixes-hero">
          <div className="container">
            <p className="section-kicker">
              <bdi dir="ltr">24/7 RADAR</bdi>
            </p>
            <h1 className="fixes-hero__title">{t.radar.title}</h1>
            <p className="fixes-hero__intro">{t.radar.intro}</p>
            <p className="fixes-hero__count">
              {t.radar.updated}{" "}
              <time dateTime={radarGeneratedAt()} dir="ltr">
                {radarDate(radarGeneratedAt())}
              </time>
            </p>
            <p className="fixes-hero__notice">{t.radar.notice}</p>
          </div>
        </section>

        <section className="section section--tight">
          <div className="container">
            {groups.length === 0 ? <p className="fixes-hero__notice">{t.radar.empty}</p> : null}
            {groups.map((group) => (
              <section className="radar-group" key={group.category}>
                <h2 className="radar-group__title">{t.radar.categories[group.category]}</h2>
                <ul className="fix-list">
                  {group.items.map((item) => (
                    <RadarCard item={item} key={item.id} t={t} />
                  ))}
                </ul>
              </section>
            ))}
            <p className="radar-guides">
              <Link className="topic-chip" href={`/${locale}/fixes`}>
                {t.radar.guide}
              </Link>
            </p>
          </div>
        </section>
      </main>
      <ContentFooter locale={locale} t={t} />
    </div>
  );
}
