import type { Metadata } from "next";
import { brandMetadata } from "@/lib/brand-metadata";
import { notFound } from "next/navigation";
import { isImplementedLocale, localeInfo } from "@/lib/i18n";
import { AdsenseScript } from "@/components/adsense-script";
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
  other: { google: "notranslate" },
  robots: { index: false, follow: false },
};

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) notFound();
  return <html lang={locale} dir={localeInfo[locale].direction} translate="no"><body>{children}<AdsenseScript /></body></html>;
}
