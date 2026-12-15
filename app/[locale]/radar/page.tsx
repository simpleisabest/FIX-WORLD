import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RadarPage } from "@/components/radar-page";
import { isImplementedLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * 검색 결과·공유 카드에 쓰는 소개 문장을 170자 안으로 줄인다.
 * 레이더 소개문은 로케일마다 길이가 달라(83~384자) 그대로 쓰면 검색 결과에서 잘리고
 * 자체 SEO 진단에서도 감점된다. 단어 경계에서 끊어 첫 문장의 뜻을 유지한다.
 */
function metaDescription(text: string, max = 165): string {
  const value = text.trim();
  if (value.length <= max) return value;
  const slice = value.slice(0, max);
  const lastSpace = slice.lastIndexOf(" ");
  const base = lastSpace > max * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${base.replace(/[\s.,;:，、·-]+$/u, "")}…`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) return {};
  const t = getMessages(locale);
  const description = metaDescription(t.radar.intro);
  return {
    title: { absolute: `${t.radar.title} | FIX WORLD™` },
    description,
    alternates: { canonical: `/${locale}/radar`, languages: { ...Object.fromEntries(locales.map((code) => [code, `/${code}/radar`])), "x-default": "/en/radar" } },
    openGraph: {
      type: "website",
      url: `/${locale}/radar`,
      title: `${t.radar.title} | FIX WORLD™`,
      description,
      siteName: "FIX WORLD™",
      images: [{ url: "/brand/og-fixworld.png", width: 1200, height: 630, alt: `${t.radar.title} | FIX WORLD™` }],
    },
    twitter: { card: "summary_large_image", title: `${t.radar.title} | FIX WORLD™`, description, images: ["/brand/og-fixworld.png"] },
  };
}

export default async function RadarRoute({ params }: PageProps) {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) notFound();
  // An empty feed is a valid state: the page explains that no approved source
  // has published in the window instead of pretending the radar is broken.
  return <RadarPage locale={locale as Locale} t={getMessages(locale)} />;
}
