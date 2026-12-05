import type { Metadata } from "next";
import { brandMetadata } from "@/lib/brand-metadata";
import "../globals.css";
import { defaultLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

export const metadata: Metadata = {
  ...brandMetadata,
  metadataBase: new URL("https://fixworld.app"),
  title: "FIX WORLD™",
  description: getMessages(defaultLocale).seoDescription,
  other: { google: "notranslate" },
  // Root entry redirects to the default locale; indexing follows the locale pages.
  robots: { index: true, follow: true },
};

export default function RedirectLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" translate="no"><body>{children}</body></html>;
}
