import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isImplementedLocale } from "@/lib/i18n";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fixworld.app"),
  title: {
    default: "FIX WORLD™ — Evidence-based troubleshooting",
    template: "%s | FIX WORLD™",
  },
  applicationName: "FIX WORLD™",
  formatDetection: { email: false, address: false, telephone: false },
  robots: { index: false, follow: false },
};

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isImplementedLocale(locale)) notFound();
  return <html lang={locale}><head><link rel="icon" href="data:," /></head><body>{children}</body></html>;
}
