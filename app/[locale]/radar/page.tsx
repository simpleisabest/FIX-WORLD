import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RadarPage } from "@/components/radar-page";
import { isImplementedLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) return {};
  const t = getMessages(locale);
  return {
    title: { absolute: `${t.radar.title} | FIX WORLD™` },
    description: t.radar.intro,
    alternates: { canonical: `/${locale}/radar`, languages: { ...Object.fromEntries(locales.map((code) => [code, `/${code}/radar`])), "x-default": "/en/radar" } },
    openGraph: { type: "website", url: `/${locale}/radar`, title: t.radar.title, description: t.radar.intro, siteName: "FIX WORLD™" },
  };
}

export default async function RadarRoute({ params }: PageProps) {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) notFound();
  // An empty feed is a valid state: the page explains that no approved source
  // has published in the window instead of pretending the radar is broken.
  return <RadarPage locale={locale as Locale} t={getMessages(locale)} />;
}
