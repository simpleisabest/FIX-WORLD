import type { MetadataRoute } from "next";
import { locales, siteUrl, languageAlternates, localePathAlternates } from "@/lib/i18n";
import { blogPosts, guideCategoryPath, GUIDE_CATEGORIES, postPath } from "@/lib/content/blog";
import { radarGeneratedAt } from "@/lib/radar";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(Object.entries(languageAlternates).map(([locale, path]) => [locale, `${siteUrl}${path}`]));
  const newest = [...blogPosts].sort((a, b) => (a.reviewedAt < b.reviewedAt ? 1 : -1))[0];
  return [
    ...locales.map((locale) => ({ url: `${siteUrl}/${locale}`, alternates: { languages } })),
    // The radar is rebuilt whenever the collector commits a new feed, so the
    // generated timestamp is the honest last-modified value for the page.
    ...locales.map((locale) => ({ url: `${siteUrl}/${locale}/radar`, lastModified: new Date(radarGeneratedAt()), changeFrequency: "daily" as const, priority: 0.8, alternates: { languages: Object.fromEntries(Object.entries(languageAlternates).map(([code, path]) => [code, `${siteUrl}${path}/radar`])) } })),
    // 법적 문서(이용약관·개인정보처리방침)는 로케일마다 자기 주소를 갖는다(2026-12-15).
    ...(["privacy", "terms"] as const).flatMap((path) =>
      locales.map((locale) => ({
        url: `${siteUrl}/${locale}/${path}`,
        changeFrequency: "yearly" as const,
        priority: 0.3,
        alternates: { languages: Object.fromEntries(Object.entries(localePathAlternates(path)).map(([code, value]) => [code, `${siteUrl}${value}`])) },
      })),
    ),
    // The guide section is Korean-only and lives outside the locale registry.
    { url: `${siteUrl}/blog`, lastModified: new Date(`${newest.reviewedAt}T09:00:00+09:00`), changeFrequency: "monthly", priority: 0.7 },
    ...GUIDE_CATEGORIES.map((category) => ({
      url: `${siteUrl}${guideCategoryPath(category.slug)}`,
      lastModified: new Date(`${newest.reviewedAt}T09:00:00+09:00`),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...blogPosts.map((post) => ({
      url: `${siteUrl}${postPath(post.slug)}`,
      lastModified: new Date(`${post.reviewedAt}T09:00:00+09:00`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
