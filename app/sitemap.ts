import type { MetadataRoute } from "next";
import { locales, siteUrl, languageAlternates } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(Object.entries(languageAlternates).map(([locale, path]) => [locale, `${siteUrl}${path}`]));
  return locales.map((locale) => ({ url: `${siteUrl}/${locale}`, alternates: { languages } }));
}
