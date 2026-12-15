import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal-document";
import { legalDocFor } from "@/lib/legal-docs";
import { locales, isImplementedLocale, localeInfo, localePathAlternates } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) return {};
  const doc = legalDocFor("privacy", locale);
  // 레이아웃 제목 템플릿("%s | FIX WORLD™")이 한 번만 붙도록 여기서는 문서 제목만 넘긴다.
  const socialTitle = `${doc.title} | FIX WORLD™`;
  return {
    title: doc.title,
    description: doc.metaDescription,
    alternates: { canonical: `/${locale}/privacy`, languages: localePathAlternates("privacy") },
    openGraph: {
      type: "website",
      locale: localeInfo[locale].og,
      url: `/${locale}/privacy`,
      title: socialTitle,
      description: doc.metaDescription,
      siteName: "FIX WORLD™",
      images: [{ url: "/brand/og-fixworld.png", width: 1200, height: 630, alt: socialTitle }],
    },
  };
}

export default async function LocalePrivacyPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) notFound();
  return <LegalPage kind="privacy" locale={locale} />;
}
