import type { MetadataRoute } from "next";
import { locales, siteUrl, languageAlternates } from "@/lib/i18n";
import { blogPosts, postPath } from "@/lib/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(Object.entries(languageAlternates).map(([locale, path]) => [locale, `${siteUrl}${path}`]));
  const newest = [...blogPosts].sort((a, b) => (a.reviewedAt < b.reviewedAt ? 1 : -1))[0];
  return [
    ...locales.map((locale) => ({ url: `${siteUrl}/${locale}`, alternates: { languages } })),
    // The guide section is Korean-only and lives outside the locale registry.
    { url: `${siteUrl}/blog`, lastModified: new Date(`${newest.reviewedAt}T09:00:00+09:00`), changeFrequency: "monthly", priority: 0.7 },
    ...blogPosts.map((post) => ({
      url: `${siteUrl}${postPath(post.slug)}`,
      lastModified: new Date(`${post.reviewedAt}T09:00:00+09:00`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
