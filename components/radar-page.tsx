import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { radarCategories, radarDate, radarGeneratedAt, radarItems } from "@/lib/radar";
import { ContentFooter, ContentHeader } from "./content-shell";
import { HubTaxonomy } from "./hub-taxonomy";
import { PartnerCta } from "./partner-cta";
import { RadarExplorer } from "./radar-explorer";

export function RadarPage({ locale, t }: { locale: Locale; t: Messages }) {
  const items = radarItems();
  const categoryNames = radarCategories.map((id) => ({ id, name: t.radar.categories[id] }));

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
            {items.length === 0 ? <p className="fixes-hero__notice">{t.radar.empty}</p> : null}
            <RadarExplorer items={items} labels={t.radar} categories={categoryNames} />
            <p className="radar-guides">
              <Link className="topic-chip" href={`/${locale}/fixes`}>
                {t.radar.guide}
              </Link>
            </p>
          </div>
        </section>
        <HubTaxonomy t={t} />
        <PartnerCta t={t} id="paid-services-radar" />
      </main>
      <ContentFooter locale={locale} t={t} />
    </div>
  );
}
