import Link from "next/link";
import { BLOG_CATEGORY_COPY as C } from "@/lib/blog-category-copy";
import {
  blogOrigin,
  GUIDE_CATEGORIES,
  guideCategoryPath,
  postPath,
  type BlogPost,
  type GuideCategory,
} from "@/lib/content/blog";

/**
 * 2026-12-24 — FIX WORLD 카테고리(디렉토리) 페이지 GEO·AEO 보강 블록.
 *
 *  · 질문형 H3 제목 + 바로 아래 40자 이상 직답 3개 — 카테고리 안 대표 글의 실제 FAQ 에서 고른다(새 문장 지어내지 않음).
 *  · 글 목록 비교표 1개 · 안쪽 링크 5개 이상 · FAQPage · HowTo · Organization · Service 구조화 데이터.
 *  · 기존 히어로·글 목록·다른 주제 칩·디자인은 그대로 두고 맨 아래에만 덧붙인다.
 */
function isQuestionHeading(text: string): boolean {
  const value = text.trim();
  if (!value) return false;
  if (/[?？]\s*$/.test(value)) return true;
  return /(?:인가요|일까요|할까요|되나요|있나요|없나요|건가요|나요|가요|까요)\s*$/.test(value);
}

function compactLength(text: string): number {
  return text.replace(/\s+/g, "").length;
}

function pickFaqs(posts: BlogPost[]): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = [];
  const seen = new Set<string>();
  for (const post of posts) {
    for (const entry of post.faq ?? []) {
      if (out.length >= 3) break;
      if (!entry.q || !entry.a) continue;
      if (!isQuestionHeading(entry.q) || compactLength(entry.a) < 40) continue;
      if (seen.has(entry.q)) continue;
      seen.add(entry.q);
      out.push({ q: entry.q, a: entry.a });
    }
    if (out.length >= 3) break;
  }
  return out;
}

/** 글 FAQ 가 3개 미만인 카테고리는 카테고리 자체 소개 말(실제 데이터)로 질문·답을 채운다. */
function withFallbackFaqs(category: GuideCategory, posts: BlogPost[], faqs: { q: string; a: string }[]) {
  const out = [...faqs];
  const first = posts[0];
  if (out.length >= 3 || !first) return out;
  const candidates = [
    {
      q: C.fallback.q1(category.name),
      a: C.fallback.a1(category.description, category.intro[0] ?? "", category.lead),
    },
    { q: C.fallback.q2(category.name), a: C.fallback.a2(category.intro[1] ?? "", category.lead, first.title) },
    { q: C.fallback.q3(category.name), a: C.fallback.a3(first.title, first.description) },
  ];
  for (const candidate of candidates) {
    if (out.length >= 3) break;
    if (out.some((faq) => faq.q === candidate.q)) continue;
    if (compactLength(candidate.a) < 40) continue;
    out.push(candidate);
  }
  return out;
}

export function BlogCategoryGuide({ category, posts }: { category: GuideCategory; posts: BlogPost[] }) {
  const faqs = withFallbackFaqs(category, posts, pickFaqs(posts));
  const featured = posts.find((post) => (post.faq ?? []).some((entry) => faqs.some((faq) => faq.q === entry.q))) ?? posts[0];
  if (!featured || faqs.length < 3) return null;

  const pageUrl = `${blogOrigin}${guideCategoryPath(category.slug)}`;
  const howToPost = posts.find((post) => post.howTo && post.howTo.steps.length >= 2);
  const howToName = howToPost?.howTo?.name ?? C.howToFallbackName(category.name);
  const howToSteps = howToPost?.howTo
    ? howToPost.howTo.steps.slice(0, 4).map((step) => ({ "@type": "HowToStep", text: step }))
    : C.howToFallbackSteps.map((step) => ({ "@type": "HowToStep", name: step.name, text: step.text }));

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: C.orgName,
      url: blogOrigin,
      logo: { "@type": "ImageObject", url: `${blogOrigin}/brand/fix-world-logo-web.webp` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: C.serviceName,
      serviceType: C.serviceType,
      description: C.serviceDescription,
      url: pageUrl,
      provider: { "@type": "Organization", name: C.orgName, url: blogOrigin },
      areaServed: "KR",
      offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: howToName,
      description: C.howToDescription(category.name),
      step: howToSteps,
    },
  ];

  const otherCategories = GUIDE_CATEGORIES.filter((item) => item.slug !== category.slug).slice(0, 4);

  return (
    <section className="blog-cat-guide" aria-label={C.sectionLabel(category.name)}>
      <h2>
        {category.name} {C.titleSuffix}
      </h2>
      <p className="blog-cat-guide__lead">{C.lead(category.name, featured.title)}</p>

      <div className="blog-cat-guide__faq">
        {faqs.map((faq) => (
          <div key={faq.q}>
            <h3>{faq.q}</h3>
            <p>{faq.a}</p>
          </div>
        ))}
      </div>

      <div className="blog-table-wrap blog-cat-guide__table">
        <table className="blog-table">
          <caption>{C.tableCaption(category.name)}</caption>
          <thead>
            <tr>
              <th scope="col">{C.colTitle}</th>
              <th scope="col">{C.colMinutes}</th>
              <th scope="col">{C.colReviewed}</th>
            </tr>
          </thead>
          <tbody>
            {posts.slice(0, 4).map((post) => (
              <tr key={post.slug}>
                <td>
                  <Link href={postPath(post.slug)}>{post.title}</Link>
                </td>
                <td>
                  {post.readingMinutes}
                  {C.minuteUnit}
                </td>
                <td>{post.reviewedAt.replaceAll("-", ".")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="blog-cat-guide__links">
        <li>
          <Link href="/blog">{C.allGuides}</Link>
        </li>
        {otherCategories.map((item) => (
          <li key={item.slug}>
            <Link href={guideCategoryPath(item.slug)}>{C.categoryLink(item.name)}</Link>
          </li>
        ))}
      </ul>

      <p className="blog-cat-guide__copy">{C.copyright}</p>

      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: 정적 데이터(카테고리 글 FAQ)만 직렬화한다.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </section>
  );
}
