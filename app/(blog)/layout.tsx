import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "../globals.css";
import "./blog.css";
import { blogChrome, blogIndexingEnabled } from "@/lib/content/blog";
import { OperatorLegal } from "@/components/operator-legal";
import { FamilyGrid } from "@/components/family-grid";
import { getMessages } from "@/lib/messages";
import { AdsenseScript } from "@/components/adsense-script";
import { PixelTracker } from "@/components/pixel/pixel-tracker";
import { adsenseAccountMeta } from "@/lib/ad-config";
import { ShareButton } from "@/components/share-button";
import { shareTextFor } from "@/lib/share-copy";
import { GOOGLE_SITE_VERIFICATION } from "@/lib/brand-metadata";

export const metadata: Metadata = {
  metadataBase: new URL("https://fixworld.app"),
  title: { default: blogChrome.titleDefault, template: blogChrome.titleTemplate },
  description: blogChrome.indexLead,
  applicationName: blogChrome.siteName,
  formatDetection: { email: false, address: false, telephone: false },
  other: { google: "notranslate", ...adsenseAccountMeta },
  verification: { google: GOOGLE_SITE_VERIFICATION },
  // The guide section is published for search and answer-engine inflow (owner brief, 2026-12-05).
  // The rest of FIX WORLD keeps its existing preview noindex policy; see lib/content/blog.ts.
  robots: blogIndexingEnabled
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
};

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        {/* 비자이토 통계 허브 — 방문·이탈 집계(stats.bizaito.com). 쿠키·개인정보 없음. */}
        <script async src="https://stats.bizaito.com/t.js" data-site="fix" />
      </head>
      <body>
        <div className="blog-shell">
          <header className="blog-header">
            <div className="container blog-header__inner">
              <Link className="brand brand--compact" href={blogChrome.brandHref} aria-label={blogChrome.brandLabel}>
                <Image src="/brand/fix-world-logo-web.webp" alt={blogChrome.siteName} width={1440} height={480} unoptimized />
              </Link>
              <div className="blog-header__actions">
                <nav className="blog-nav" aria-label={blogChrome.navLabel}>
                  {blogChrome.nav.map((item) => (
                    <Link key={item.href} href={item.href}>
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <ShareButton
                  label={getMessages("ko").share.label}
                  copied={getMessages("ko").share.copied}
                  failed={getMessages("ko").share.failed}
                  title={blogChrome.titleDefault}
                  text={shareTextFor("ko")}
                />
              </div>
            </div>
          </header>
          <main id="top" tabIndex={-1}>
            {children}
          </main>
          <FamilyGrid t={getMessages("ko")} current="fix-world" />
          <footer className="blog-footer">
            <div className="container">
              <p>{blogChrome.siteName}</p>
              <p className="blog-footer__note">{blogChrome.disclosure}</p>
              <OperatorLegal locale="ko" className="blog-footer__operator" />
            </div>
          </footer>
        </div>
        <AdsenseScript />
        <PixelTracker />
      </body>
    </html>
  );
}
