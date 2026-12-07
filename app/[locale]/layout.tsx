import type { Metadata } from "next";
import { brandMetadata } from "@/lib/brand-metadata";
import { notFound } from "next/navigation";
import { isImplementedLocale, localeInfo } from "@/lib/i18n";
import { AdsenseScript } from "@/components/adsense-script";
import { adsenseAccountMeta } from "@/lib/ad-config";
import { JsonLd } from "@/components/json-ld";
import { PixelTracker } from "@/components/pixel/pixel-tracker";
import { ServiceWorkerRegistration } from "@/components/service-worker";
import operatorData from "@/lib/operator.json";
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
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [operatorData.organization, { ...operatorData.website, inLanguage: locale }],
  };
  return (
    <html lang={locale} dir={localeInfo[locale].direction} translate="no">
      <body>
        <JsonLd data={structuredData} />
        {children}
        <AdsenseScript />
        <PixelTracker />
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
