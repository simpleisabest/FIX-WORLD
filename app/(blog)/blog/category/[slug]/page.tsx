import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { BlogCategoryGuide } from "@/components/blog-category-guide";
import { blogChrome, blogOrigin, guideCategory, guideCategoryPath, guideCategorySocialTitle, guideCategoryTitle, GUIDE_CATEGORIES, postPath, postsInCategory } from "@/lib/content/blog";

export function generateStaticParams() {
  return GUIDE_CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = guideCategory(slug);
  if (!category) return {};
  return {
    title: guideCategoryTitle(category.name),
    description: category.description,
    alternates: { canonical: guideCategoryPath(category.slug) },
    openGraph: {
      type: "website",
      url: `${blogOrigin}${guideCategoryPath(category.slug)}`,
      title: guideCategorySocialTitle(category.name),
      description: category.description,
      siteName: blogChrome.siteName,
      locale: "ko_KR",
      images: [{ url: "/brand/og-fixworld.png", width: 1200, height: 630, alt: blogChrome.siteName }],
    },
    twitter: { card: "summary_large_image", title: guideCategorySocialTitle(category.name), description: category.description, images: ["/brand/og-fixworld.png"] },
  };
}

function readableDate(date: string) {
  return date.replaceAll("-", ".");
}

export default async function GuideCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = guideCategory(slug);
  if (!category) notFound();
  const posts = postsInCategory(category.slug);
  if (!posts.length) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: guideCategoryTitle(category.name),
          description: category.description,
          url: `${blogOrigin}${guideCategoryPath(category.slug)}`,
          inLanguage: "ko-KR",
          hasPart: posts.map((post) => ({
            "@type": "Article",
            headline: post.title,
            url: `${blogOrigin}${postPath(post.slug)}`,
            datePublished: `${post.publishedAt}T09:00:00+09:00`,
            dateModified: `${post.reviewedAt}T09:00:00+09:00`,
          })),
        }}
      />
      <div className="container blog-index">
        <nav className="blog-crumb" aria-label={blogChrome.crumbLabel}>
          <Link href="/blog">{blogChrome.guideLabel}</Link>
          <span aria-hidden="true">/</span>
          <span>{category.name}</span>
        </nav>

        <header className="blog-hero">
          <p className="eyebrow">{category.group}</p>
          <h1>{category.name}</h1>
          <p>{category.lead}</p>
          <div className="blog-meta">
            <span>{posts.length}{blogChrome.indexCountLabel}</span>
            <span>{category.keywords.join(" · ")}</span>
          </div>
        </header>

        <div className="blog-cat-intro">
          {category.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 20)}>{paragraph}</p>
          ))}
        </div>

        <ul className="blog-grid">
          {posts.map((post) => (
            <li key={post.slug} className="blog-card">
              <img className="blog-card__thumb" src={post.image.src} alt="" width={1200} height={630} loading="lazy" />
              <span className="blog-card__cat">{category.name}</span>
              <h2>
                <Link href={postPath(post.slug)}>{post.title}</Link>
              </h2>
              <p>{post.description}</p>
              <div className="blog-card__meta">
                <span>{readableDate(post.reviewedAt)}</span>
                <span>{post.readingMinutes}{blogChrome.minutesLabel}</span>
              </div>
              <Link className="blog-card__more" href={postPath(post.slug)}>{blogChrome.readMore}</Link>
            </li>
          ))}
        </ul>

        <nav className="blog-cat-strip" aria-label={blogChrome.otherTopicsLabel}>
          {GUIDE_CATEGORIES.filter((item) => item.slug !== category.slug).map((item) => (
            <Link key={item.slug} className="blog-cat-chip" href={guideCategoryPath(item.slug)}>{item.name}</Link>
          ))}
        </nav>

        <BlogCategoryGuide category={category} posts={posts} />

        <p className="blog-note">{blogChrome.disclosure}</p>
      </div>
    </>
  );
}
