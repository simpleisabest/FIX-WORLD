import type { Metadata } from "next";
import Link from "next/link";
import { blogChrome, blogIndexJsonLd, guideCategoryOfPost, guideCategoryPath, GUIDE_CATEGORIES, postPath, postsInCategory, sortedPosts } from "@/lib/content/blog";
import { JsonLd } from "@/components/json-ld";
import { PartnerCta } from "@/components/partner-cta";
import { getMessages } from "@/lib/messages";

export const metadata: Metadata = {
  title: { absolute: blogChrome.titleDefault },
  description: blogChrome.indexLead,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: blogChrome.titleDefault,
    description: blogChrome.indexLead,
    siteName: blogChrome.siteName,
    locale: "ko_KR",
    images: [{ url: "/brand/og-fixworld.png", width: 1200, height: 630, alt: blogChrome.siteName }],
  },
  twitter: { card: "summary_large_image", title: blogChrome.titleDefault, description: blogChrome.indexLead, images: ["/brand/og-fixworld.png"] },
};

function readableDate(date: string) {
  return date.replaceAll("-", ".");
}

export default function BlogIndexPage() {
  const posts = sortedPosts();
  return (
    <>
      <JsonLd data={blogIndexJsonLd()} />
      <div className="container blog-index">
        <header className="blog-hero">
          <p className="eyebrow">{blogChrome.indexEyebrow}</p>
          <h1>{blogChrome.indexTitle}</h1>
          <p>{blogChrome.indexLead}</p>
          <div className="blog-meta">
            <span>
              {posts.length}
              {blogChrome.indexCountLabel}
            </span>
            <span>{blogChrome.indexUpdatedLabel} {readableDate(posts[0]?.reviewedAt ?? "2026-12-06")}</span>
          </div>
        </header>

        <nav className="blog-cat-strip" aria-label={blogChrome.topicsLabel}>
          {GUIDE_CATEGORIES.map((category) => (
            <Link key={category.slug} className="blog-cat-chip" href={guideCategoryPath(category.slug)}>
              {category.name}
              <span>{postsInCategory(category.slug).length}</span>
            </Link>
          ))}
        </nav>

        <ul className="blog-grid">
          {posts.map((post) => (
            <li key={post.slug} className="blog-card">
              <img className="blog-card__thumb" src={post.image.src} alt="" width={1200} height={630} loading="lazy" />
              <span className="blog-card__cat">{guideCategoryOfPost(post.slug)?.name ?? post.category}</span>
              <h2>
                <Link href={postPath(post.slug)}>{post.title}</Link>
              </h2>
              <p>{post.description}</p>
              <div className="blog-card__meta">
                <span>{readableDate(post.publishedAt)}</span>
                <span>
                  {post.readingMinutes}
                  {blogChrome.minutesLabel} {blogChrome.readLabel}
                </span>
              </div>
              <Link className="blog-card__more" href={postPath(post.slug)}>
                {blogChrome.readMore}
              </Link>
            </li>
          ))}
        </ul>

        <p className="blog-notice">{blogChrome.disclosure}</p>
        <PartnerCta t={getMessages("ko")} id="paid-services-blog" />
      </div>
    </>
  );
}
