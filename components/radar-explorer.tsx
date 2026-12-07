"use client";

import { useMemo, useState } from "react";
import type { Messages } from "@/lib/messages";
import { radarDate, radarStatusKey, type RadarCategory, type RadarItem } from "@/lib/radar";

function fold(value: string) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
}

/**
 * RadarExplorer — 대분류 필터와 다국어 통합 검색.
 *
 * 한 입력창에서 게시자(제조사), 모델명, 오류 코드, 식별자(CVE·지역), 키워드를 같이 찾는다.
 * 라틴 문자·한글·한자·키릴·아랍 문자 모두 NFKD로 발음기호를 지운 뒤 비교하므로
 * "펌웨어"와 "firmware", "오류"와 "error"처럼 언어가 섞인 검색도 같은 목록에서 동작한다.
 */
export function RadarExplorer({
  items,
  labels,
  categories,
}: {
  items: readonly RadarItem[];
  labels: Messages["radar"];
  categories: { id: RadarCategory; name: string }[];
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<RadarCategory | "all">("all");

  const needle = fold(query.trim());
  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (active !== "all" && item.category !== active) return false;
      if (!needle) return true;
      const haystack = [item.title, item.publisher, item.identifier ?? "", item.region ?? "", item.source, labels.categories[item.category] ?? ""]
        .map(fold)
        .join(" ");
      return needle.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [items, active, needle, labels]);

  const groups = categories
    .map((category) => ({ category: category.id, name: category.name, items: filtered.filter((item) => item.category === category.id) }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="radar-explorer">
      <div className="radar-search">
        <label className="radar-search__field">
          <span className="sr-only">{labels.searchLabel}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.searchLabel}
            maxLength={80}
            dir="auto"
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <p className="radar-search__count" role="status" aria-live="polite">
          {labels.searchCount.replace("{count}", String(filtered.length))}
        </p>
      </div>

      <nav className="radar-filters" aria-label={labels.searchLabel}>
        <button type="button" className={active === "all" ? "topic-chip is-active" : "topic-chip"} aria-pressed={active === "all"} onClick={() => setActive("all")}>
          {labels.allCategories}
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={active === category.id ? "topic-chip is-active" : "topic-chip"}
            aria-pressed={active === category.id}
            onClick={() => setActive(category.id)}
          >
            {category.name}
            <span className="radar-filters__count">{items.filter((item) => item.category === category.id).length}</span>
          </button>
        ))}
      </nav>

      {filtered.length === 0 ? <p className="fixes-hero__notice">{labels.searchEmpty}</p> : null}

      {groups.map((group) => (
        <section className="radar-group" key={group.category}>
          <h2 className="radar-group__title">{group.name}</h2>
          <ul className="fix-list">
            {group.items.map((item) => {
              const status = radarStatusKey(item.status);
              return (
                <li key={item.id}>
                  <article className="fix-card radar-card">
                    <p className="fix-card__brand">
                      {item.publisher}
                      {item.region ? <span> · {item.region}</span> : null}
                    </p>
                    <h3 className="fix-card__title" lang={item.lang}>
                      {item.title}
                    </h3>
                    <p className="fix-card__meta">
                      {status ? <span className={`fix-chip radar-chip radar-chip--${status}`}>{labels.status[status]}</span> : null}
                      <time className="fix-chip" dateTime={item.publishedAt} dir="ltr">
                        {radarDate(item.publishedAt)}
                      </time>
                      {item.identifier ? <span className="fix-chip">{item.identifier}</span> : null}
                    </p>
                    <p className="fix-card__symptom">
                      <a className="radar-link" href={item.url} rel="noopener noreferrer" target="_blank">
                        {labels.source} ↗
                      </a>
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
