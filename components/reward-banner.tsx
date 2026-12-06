import type { Messages } from "@/lib/messages";

/**
 * First-paid-use reward notice for the advertising / affiliate area.
 *
 * Policy fixed by the representative (2026-12-06): the first paid use returns
 * free platform points equal to 100% of the amount paid (1+1), and a payment of
 * ₩100,000 ($70) or more adds 300,000 bonus points. Points are free credit — no
 * cash refund, platform use only, once per business, 90 days from issue.
 * Every visible string comes from the locale dictionary, so the language gates
 * keep working in all 15 locales.
 */
export function RewardBanner({ t, id = "first-use-reward" }: { t: Messages["reward"]; id?: string }) {
  return (
    <aside className="reward-banner" aria-labelledby={`${id}-title`} data-reward="first-use">
      <div className="container reward-banner__inner">
        <p className="section-kicker">{t.eyebrow}</p>
        <h2 className="reward-banner__title" id={`${id}-title`}>{t.title}</h2>
        <p className="reward-banner__body">{t.body}</p>
        <ul className="reward-banner__cases">
          <li>{t.case1}</li>
          <li>{t.case2}</li>
        </ul>
        <p className="reward-banner__terms">{t.terms}</p>
      </div>
    </aside>
  );
}
