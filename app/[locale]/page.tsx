import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { implementedLocales, isImplementedLocale } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return implementedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) return {};

  const isKorean = locale === "ko";
  return {
    title: isKorean ? "무엇이 고장났나요? | FIX WORLD™" : "What’s wrong? | FIX WORLD™",
    description: isKorean
      ? "기기, 소프트웨어, 시스템 문제를 식별하고 근거 기반의 안전한 해결 경로를 확인하세요."
      : "Identify device, software, and system problems with safer, evidence-based troubleshooting paths.",
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ko: "/ko", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      locale: isKorean ? "ko_KR" : "en_US",
      url: `/${locale}`,
      title: isKorean ? "무엇이 고장났나요? | FIX WORLD™" : "What’s wrong? | FIX WORLD™",
      description: isKorean
        ? "근거 기반의 안전한 문제 해결"
        : "Safer, evidence-based troubleshooting",
      siteName: "FIX WORLD™",
    },
  };
}

export default async function LocalePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) notFound();
  return <HomePage locale={locale} />;
}
