import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  articleJsonLd,
  blogChrome,
  blogPost,
  blogPosts,
  breadcrumbJsonLd,
  faqJsonLd,
  howToJsonLd,
  isoDate,
  postPath,
  relatedPosts,
  type BlogBlock,
} from "@/lib/content/blog";
import { JsonLd } from "@/components/json-ld";
import { PartnerCta } from "@/components/partner-cta";
import { getMessages } from "@/lib/messages";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: postPath(post.slug) },
    openGraph: {
      type: "article",
      url: postPath(post.slug),
      title: post.title,
      description: post.description,
      siteName: blogChrome.siteName,
      locale: "ko_KR",
      publishedTime: isoDate(post.publishedAt),
      modifiedTime: isoDate(post.reviewedAt),
      // 글마다 자기 그림을 공유 카드로 내보낸다(상위 로고 대신 이 글의 주제).
      images: [{ url: post.image.src, width: 1200, height: 630, alt: post.image.alt || post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [post.image.src] },
  };
}

function readableDate(date: string) {
  return date.replaceAll("-", ".");
}

function blockKey(block: BlogBlock) {
  if (block.type === "table") return `table:${block.caption}`;
  if (block.type === "checklist") return `checklist:${block.title}`;
  if (block.type === "figure") return `figure:${block.image.src}`;
  if (block.type === "links") return `links:${block.title}`;
  return `${block.type}:${"text" in block ? block.text.slice(0, 32) : block.items[0].slice(0, 32)}`;
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "list":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "note":
      return (
        <div className="blog-note">
          <strong>{block.title}</strong>
          <p>{block.text}</p>
        </div>
      );
    case "warning":
      return <p className="blog-warning">{block.text}</p>;
    case "table":
      return (
        <div className="blog-table-wrap">
          <table className="blog-table">
            <caption>{block.caption}</caption>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, index) =>
                    index === 0 ? (
                      <th key={cell} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={`${row[0]}-${cell}`}>{cell}</td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "figure":
      return (
        <figure className="blog-figure">
          <img
            src={block.image.src}
            alt={block.image.alt}
            width={block.image.width}
            height={block.image.height}
            loading="lazy"
            decoding="async"
          />
          {block.image.caption || block.image.credit ? (
            <figcaption>
              {block.image.caption}
              {block.image.credit ? <span className="blog-figure__credit">{block.image.credit}</span> : null}
            </figcaption>
          ) : null}
        </figure>
      );
    case "links":
      return (
        <div className="blog-links">
          <strong>{block.title}</strong>
          <ul>
            {block.items.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
                {item.note ? <span className="blog-links__note">{item.note}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      );
    case "checklist":
      return (
        <div className="blog-checklist">
          <strong>{block.title}</strong>
          <ul>
            {block.items.map((item) => (
              <li key={item}>
                <span aria-hidden="true">☑</span> {item}
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPost(slug);
  if (!post) notFound();
  const related = relatedPosts(post);
  const howTo = howToJsonLd(post);
  const faq = faqJsonLd(post);

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <JsonLd data={breadcrumbJsonLd(post)} />
      {howTo ? <JsonLd data={howTo} /> : null}
      {faq ? <JsonLd data={faq} /> : null}

      <article className="container blog-article">
        <div className="blog-article__body">
          <p className="eyebrow">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="blog-article__lead">{post.description}</p>

          <figure className="blog-hero-figure">
            <img src={post.image.src} alt={post.image.alt} width={1200} height={630} />
          </figure>

          <dl className="blog-facts">
            <div>
              <dt>{blogChrome.appliesToLabel}</dt>
              <dd>{post.appliesTo}</dd>
            </div>
            <div>
              <dt>{blogChrome.updatedLabel}</dt>
              <dd>
                <time dateTime={post.reviewedAt}>{readableDate(post.reviewedAt)}</time> · {blogChrome.reviewedBy}
              </dd>
            </div>
          </dl>

          <section className="blog-summary" aria-labelledby="blog-summary-title">
            <h2 id="blog-summary-title">{blogChrome.summaryTitle}</h2>
            <ul>
              {post.summary.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>

          <section className="blog-safety" aria-labelledby="blog-safety-title">
            <h2 id="blog-safety-title">{blogChrome.safetyTitle}</h2>
            <ul>
              {post.safety.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>

          <nav className="blog-toc" aria-labelledby="blog-toc-title">
            <strong id="blog-toc-title">{blogChrome.tocTitle}</strong>
            <ol>
              {post.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="blog-body">
            {post.sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2>{section.heading}</h2>
                {section.blocks.map((block) => (
                  <Block key={blockKey(block)} block={block} />
                ))}
              </section>
            ))}
          </div>

          {post.faq.length > 0 ? (
            <section className="blog-faq" aria-labelledby="blog-faq-title">
              <h2 id="blog-faq-title">{blogChrome.faqTitle}</h2>
              {post.faq.map((entry) => (
                <details key={entry.q}>
                  <summary>{entry.q}</summary>
                  <p>{entry.a}</p>
                </details>
              ))}
            </section>
          ) : null}

          <section className="blog-sources" aria-labelledby="blog-sources-title">
            <h2 id="blog-sources-title">{blogChrome.sourcesTitle}</h2>
            <ul>
              {post.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer">
                    {source.publisher} — {source.title}
                  </a>
                </li>
              ))}
            </ul>
            <p className="blog-disclosure">{blogChrome.disclosure}</p>
          </section>

          <section className="blog-cta" aria-labelledby="blog-cta-title">
            <h2 id="blog-cta-title">{blogChrome.ctaTitle}</h2>
            <p>{blogChrome.ctaBody}</p>
            <div className="blog-cta__links">
              {blogChrome.ctaLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </section>

          {post.recommend ? (
            <section className="blog-cta" aria-labelledby="blog-recommend-title">
              <h2 id="blog-recommend-title">{post.recommend.heading}</h2>
              <p>{post.recommend.body}</p>
              <div className="blog-cta__links">
                <a href={post.recommend.href} target="_blank" rel="noopener noreferrer">
                  {post.recommend.name} — {post.recommend.tagline} {post.recommend.cta}
                </a>
              </div>
            </section>
          ) : null}

          {post.recommends?.length ? (
            <section className="blog-recommend" aria-labelledby="blog-recommend-title">
              <h2 id="blog-recommend-title">{post.recommendsHeading}</h2>
              <div className="blog-recommend__grid">
                {post.recommends.map((card) => (
                  <article key={card.name} className="blog-recommend-card">
                    <figure className="blog-recommend-card__shot">
                      <img src={card.screenshot.src} alt={card.screenshot.alt} loading="lazy" decoding="async" />
                    </figure>
                    <div className="blog-recommend-card__head">
                      <img
                        className="blog-recommend-card__logo"
                        src={card.logo.src}
                        alt={card.logo.alt}
                        width={44}
                        height={44}
                        loading="lazy"
                      />
                      <div>
                        <strong>{card.name}</strong>
                        <span>{card.tagline}</span>
                      </div>
                    </div>
                    <p>{card.body}</p>
                    {card.points?.length ? (
                      <ul className="blog-recommend-card__points">
                        {card.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : null}
                    <a className="blog-recommend-card__cta" href={card.href} target="_blank" rel="noopener noreferrer">
                      {card.cta}
                    </a>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          <PartnerCta t={getMessages("ko")} id="paid-services-post" />

          {related.length > 0 ? (
            <section className="blog-related" aria-labelledby="blog-related-title">
              <h2 id="blog-related-title">{blogChrome.relatedTitle}</h2>
              <ul>
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={postPath(item.slug)}>{item.title} →</Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <ul className="blog-hashtags" aria-label={blogChrome.hashtagsLabel}>
            {post.hashtags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <Link className="blog-back" href="/blog">
            {blogChrome.backToBlog}
          </Link>
        </div>
      </article>
    </>
  );
}
