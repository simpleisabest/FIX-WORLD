import type { Messages } from "@/lib/messages";
import { partners } from "@/lib/partners";
import { RewardBanner } from "./reward-banner";

// Paid services from the same operator, shown after the free content.
// All visible copy comes from the locale dictionary (`partners`), so the
// language gates keep working; only the brand names come from lib/partners.ts.
export function PartnerCta({ t, id = "paid-services" }: { t: Messages; id?: string }) {
  const p = t.partners;
  const copy = {
    bizaito: { tagline: p.bizaitoTagline, cta: p.bizaitoCta },
    dbtalk: { tagline: p.dbtalkTagline, cta: p.dbtalkCta },
    backlink: { tagline: p.backlinkTagline, cta: p.backlinkCta },
  } as const;
  return (
    <>
    <RewardBanner t={t.reward} id={`${id}-reward`} />
    <aside className="partner-cta" aria-labelledby={`${id}-title`}>
      <div className="container partner-cta__inner">
        <p className="section-kicker">{t.partners.eyebrow}</p>
        <h2 className="partner-cta__title" id={`${id}-title`}>{t.partners.title}</h2>
        <p className="partner-cta__body">{t.partners.body}</p>
        <ul className="partner-cta__list">
          {partners.map((partner) => (
            <li className="partner-cta__item" key={partner.id}>
              <span className="partner-cta__name">
                <bdi dir="ltr">{partner.name}</bdi>
              </span>
              <p className="partner-cta__tagline">{copy[partner.id].tagline}</p>
              <a className="partner-cta__link" href={partner.href} target="_blank" rel="noopener noreferrer">
                {copy[partner.id].cta} <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
    </>
  );
}
