import type { Metadata } from "next";
import { brandMetadata } from "@/lib/brand-metadata";
import { notFound } from "next/navigation";
import { isImplementedLocale, localeInfo } from "@/lib/i18n";
import { AdsenseScript } from "@/components/adsense-script";
import { adsenseAccountMeta } from "@/lib/ad-config";
import { JsonLd } from "@/components/json-ld";
import { PixelTracker } from "@/components/pixel/pixel-tracker";
import { ServiceWorkerRegistration } from "@/components/service-worker";
import { TopBanner } from "@/components/top-banner";
import { bannerLocaleFor } from "@/lib/top-banner-locale";
import operatorData from "@/lib/operator.json";
import { THEME_SCRIPT } from "@/lib/theme-script";
import "../globals.css";

export const metadata: Metadata = {
  ...brandMetadata,
  metadataBase: new URL("https://fixworld.app"),
  title: {
    default: "FIX WORLD™",
    template: "%s | FIX WORLD™",
  },
  applicationName: "FIX WORLD™",
  formatDetection: { email: false, address: false, telephone: false },
  other: { google: "notranslate", ...adsenseAccountMeta },
  // Indexing opened by owner instruction (#9554, 2026-12-05): every published page is
  // meant to be found in search and answer engines.
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) notFound();
  const bannerLocale = bannerLocaleFor(locale);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [operatorData.organization, { ...operatorData.website, inLanguage: locale }],
  };
  return (
    <html lang={locale} dir={localeInfo[locale].direction} translate="no" suppressHydrationWarning>
      <head>
        {/* 비자이토 통계 허브 — 방문·이탈 집계(stats.bizaito.com). 쿠키·개인정보 없음. */}
        <script async src="https://stats.bizaito.com/t.js" data-site="fix" />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: 저장된 테마를 복원하는 고정 문자열이며 외부 입력이 들어가지 않는다. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        {bannerLocale ? <TopBanner lang={bannerLocale} /> : null}
        <JsonLd data={structuredData} />
        {children}
        <AdsenseScript />
        <PixelTracker />
        <ServiceWorkerRegistration />
        {/* 2026-12-24 — 우측 하단 엠바고 배지(원형 고래 로고 + 2027.01.01 공개 · 이름 숨김). 2027-01-01 00:00 KST 자동 해제 */}
        <script src="/embargo-badge.js" data-embargo="2027-01-01" defer />
      <script src="https://autoaction.site/dolphiny.js" data-site="fixworld.app" data-theme="auto" defer /></body>
    </html>
  );
}
