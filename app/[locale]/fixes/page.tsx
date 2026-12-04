import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FixesIndex } from "@/components/fixes-index";
import { fixes } from "@/lib/content";
import { isImplementedLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

type PageProps = { params: Promise<{ locale: string }>; searchParams: Promise<{ topic?: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) return {};
  const t = getMessages(locale);
  return {
    title: { absolute: t.content.indexTitle },
    description: t.content.indexIntro,
    alternates: { canonical: `/${locale}/fixes`, languages: { ...Object.fromEntries(locales.map((code) => [code, `/${code}/fixes`])), "x-default": "/en/fixes" } },
    openGraph: { type: "website", url: `/${locale}/fixes`, title: t.content.indexTitle, description: t.content.indexIntro, siteName: "FIX WORLD™" },
  };
}

export default async function FixesPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) notFound();
  const { topic } = await searchParams;
  if (fixes.length === 0) notFound();
  return <FixesIndex locale={locale as unknown as Locale} t={getMessages(locale)} topic={topic} />;
}
