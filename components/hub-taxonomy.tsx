import type { Messages } from "@/lib/messages";
import { HUB_DOMAINS } from "@/lib/hub/taxonomy";
import { radarItems, type RadarCategory } from "@/lib/radar";

/**
 * 백과 범위(9개 분야) 허브 — 레이더 페이지와 가이드 허브(`/[locale]/fixes`)에 함께 표시한다.
 *
 * 각 분야 카드에는 분야 이름과 하위 주제, 그리고 그 분야에 연결된 실시간 레이더 피드
 * 분류와 현재 수집 건수를 보여 준다. 문구는 모두 15개 로케일 사전(`radar.hub.*`)에서 온다.
 */
export function HubTaxonomy({ t }: { t: Messages }) {
  const items = radarItems();
  const hub = t.radar.hub;
  const countOf = (category: RadarCategory) => items.filter((item) => item.category === category).length;

  return (
    <section className="section section--tight hub-scope" aria-labelledby="hub-scope-heading">
      <div className="container">
        <h2 id="hub-scope-heading" className="hub-scope__title">
          {hub.title}
        </h2>
        <p className="hub-scope__lede">{hub.lede}</p>
        <ul className="hub-grid">
          {HUB_DOMAINS.map((domain) => (
            <li key={domain.id} className="hub-card">
              <h3 className="hub-card__title">{hub.categories[domain.id]}</h3>
              <p className="hub-card__sub">{hub.sub[domain.id]}</p>
              {domain.radarCategories.length > 0 ? (
                <p className="hub-card__feeds">
                  <span className="hub-card__label">{hub.connected}</span>
                  <span className="hub-feed-chips">
                    {domain.radarCategories.map((category) => (
                      <span key={category} className="hub-feed-chip">
                        <span>{t.radar.categories[category]}</span>
                        <b>{countOf(category)}</b>
                      </span>
                    ))}
                  </span>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="hub-scope__notice">{hub.exclude}</p>
      </div>
    </section>
  );
}
