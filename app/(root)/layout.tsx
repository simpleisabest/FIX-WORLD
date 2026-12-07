import type { Metadata } from "next";
import { brandMetadata } from "@/lib/brand-metadata";
import "../globals.css";
import { defaultLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { AdsenseScript } from "@/components/adsense-script";
import { PixelTracker } from "@/components/pixel/pixel-tracker";
import { ServiceWorkerRegistration } from "@/components/service-worker";
import { adsenseAccountMeta } from "@/lib/ad-config";

export const metadata: Metadata = {
  ...brandMetadata,
  metadataBase: new URL("https://fixworld.app"),
  title: "FIX WORLD™",
  description: getMessages(defaultLocale).seoDescription,
  other: { google: "notranslate", ...adsenseAccountMeta },
  // Root entry redirects to the default locale; indexing follows the locale pages.
  robots: { index: true, follow: true },
};

export default function RedirectLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" translate="no">
      <body>
        {children}
        <AdsenseScript />
        <PixelTracker />
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
