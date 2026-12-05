import type { Messages } from "@/lib/messages";
import { familyBrand, familyIcons, familySites } from "@/lib/family";

/**
 * BIZAITO family card grid, rendered just above the footer of every page.
 * Copy comes from the locale dictionary (t.family, t.inquiryNote, t.kakaoChannel);
 * the current site is highlighted instead of linked.
 */
export function FamilyGrid({ t, current }: { t: Messages; current: string }) {
  return (
    <section className="family" aria-labelledby="family-heading">
      <div className="container">
        <div className="family__head">
          <p className="family__eyebrow">{t.familyEyebrow}</p>
          <h2 id="family-heading">{t.family.title}</h2>
          <p className="family__body">{t.family.body}</p>
        </div>
        <div className="family__grid">
          {familySites.map((site, index) => (
            <article key={site.key} className={site.key === current ? "family-card family-card--current" : "family-card"} data-accent={index % 9}>
              <span className="family-card__badge" aria-hidden="true">
                <svg className="family-card__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {familyIcons[site.icon].map((shape) => <path key={shape} d={shape} />)}
                </svg>
              </span>
              <h3 className="family-card__name">{t.family.names[index]}</h3>
              <p className="family-card__tag">{t.family.tags[index]}</p>
              <p className="family-card__desc">{t.family.descriptions[index]}</p>
              {site.key === current ? (
                <p className="family-card__state">{t.family.current}</p>
              ) : (
                <a className="family-card__link" href={site.url} target="_blank" rel="noopener noreferrer">
                  {t.family.visit}
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
        <p className="family__inquiry">
          {t.inquiryNote}
          <a className="family-inquiry-link" href={`mailto:${familyBrand.contactEmail}`}>{familyBrand.contactEmail}</a>
          <a className="family-inquiry-link" href={familyBrand.kakaoChannel} target="_blank" rel="noopener noreferrer">{t.kakaoChannel}</a>
        </p>
      </div>
    </section>
  );
}
