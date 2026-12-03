import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FixArticle } from "@/components/fix-article";
import { contentLocales, fixText, fixes, getFix, hasContent } from "@/lib/content";
import { isImplementedLocale, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return contentLocales.flatMap((locale) => fixes.map((fix) => ({ locale, slug: fix.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isImplementedLocale(locale) || !hasContent(locale)) return {};
  const fix = getFix(slug);
  if (!fix) return {};
  const text = fixText(fix, locale);
  return {
    title: text.title,
    description: text.symptom,
    alternates: { canonical: `/${locale}/fixes/${slug}`, languages: { ...Object.fromEntries(contentLocales.map((code) => [code, `/${code}/fixes/${slug}`])), "x-default": `/en/fixes/${slug}` } },
    openGraph: { type: "article", url: `/${locale}/fixes/${slug}`, title: text.title, description: text.symptom, siteName: "FIX WORLD™" },
  };
}

export default async function FixPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isImplementedLocale(locale) || !hasContent(locale)) notFound();
  const fix = getFix(slug);
  if (!fix) notFound();
  return <FixArticle fix={fix} locale={locale as Locale} t={getMessages(locale)} />;
}
