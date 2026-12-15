import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { locales, localeInfo, isImplementedLocale, languageAlternates } from "@/lib/i18n";
import { contentLocales, hasContent, homeCategoryRoutes, searchIndex } from "@/lib/content";
import { getMessages } from "@/lib/messages";

type PageProps = { params: Promise<{ locale: string }> };
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) return {};
  const t = getMessages(locale);
  return {
    title: { absolute: `${t.question} | FIX WORLD™` },
    description: t.seoDescription,
    alternates: { canonical: `/${locale}`, languages: languageAlternates },
    openGraph: { type: "website", locale: localeInfo[locale].og, alternateLocale: locales.filter((value) => value !== locale).map((value) => localeInfo[value].og), url: `/${locale}`, title: `${t.question} | FIX WORLD™`, description: t.seoDescription, siteName: "FIX WORLD™", images: [{ url: "/brand/og-fixworld.png", width: 1200, height: 630, alt: `${t.question} | FIX WORLD™` }] },
    twitter: { card: "summary_large_image", title: `${t.question} | FIX WORLD™`, description: t.seoDescription, images: ["/brand/og-fixworld.png"] },
  };
}
export default async function LocalePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) notFound();
  const guidesLocale = hasContent(locale) ? locale : contentLocales[0];
  const categoryHrefs = Object.fromEntries(
    Object.entries(homeCategoryRoutes).map(([index, path]) => [Number(index), `/${locale}/${path}`]),
  );
  return (
    <HomePage
      locale={locale}
      messages={getMessages(locale)}
      searchEntries={searchIndex(guidesLocale)}
      guidesLocale={guidesLocale}
      categoryHrefs={categoryHrefs}
    />
  );
}
