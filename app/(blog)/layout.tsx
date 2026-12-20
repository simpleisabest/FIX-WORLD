import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "../globals.css";
import "./blog.css";
import { blogChrome, blogIndexingEnabled } from "@/lib/content/blog";
import { OperatorLegal } from "@/components/operator-legal";
import { B2bPromo } from "@/components/b2b-promo";
import { SupportMail } from "@/components/support-mail";
import { brandConfig } from "@/lib/brand-config";
import { FamilyGrid } from "@/components/family-grid";
import { getMessages } from "@/lib/messages";
import { AdsenseScript } from "@/components/adsense-script";
import { PixelTracker } from "@/components/pixel/pixel-tracker";
import { adsenseAccountMeta } from "@/lib/ad-config";
import { ShareButton } from "@/components/share-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { shareTextFor } from "@/lib/share-copy";
import { brandMetadata, GOOGLE_SITE_VERIFICATION } from "@/lib/brand-metadata";
import { THEME_SCRIPT } from "@/lib/theme-script";

export const metadata: Metadata = {
  ...brandMetadata,
  metadataBase: new URL("https://fixworld.app"),
  title: { default: blogChrome.titleDefault, template: blogChrome.titleTemplate },
  description: blogChrome.indexLead,
  applicationName: blogChrome.siteName,
  formatDetection: { email: false, address: false, telephone: false },
  other: { google: "notranslate", ...adsenseAccountMeta },
  // 가이드도 카톡·문자로 공유되고 홈 화면에 설치될 수 있어야 한다(로케일 화면과 같은 규격).
  openGraph: {
    type: "website",
    siteName: blogChrome.siteName,
    locale: "ko_KR",
    url: "/blog",
    title: blogChrome.indexTitle,
    description: blogChrome.indexLead,
    images: [{ url: "/brand/og-fixworld.png", width: 1200, height: 630, alt: blogChrome.siteName }],
  },
  twitter: { card: "summary_large_image", title: blogChrome.indexTitle, description: blogChrome.indexLead, images: ["/brand/og-fixworld.png"] },
  verification: { google: GOOGLE_SITE_VERIFICATION },
  // The guide section is published for search and answer-engine inflow (owner brief, 2026-12-05).
  // The rest of FIX WORLD keeps its existing preview noindex policy; see lib/content/blog.ts.
  robots: blogIndexingEnabled
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
};

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        {/* 비자이토 통계 허브 — 방문·이탈 집계(stats.bizaito.com). 쿠키·개인정보 없음. */}
        <script async src="https://stats.bizaito.com/t.js" data-site="fix" />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: 저장된 테마를 복원하는 고정 문자열이며 외부 입력이 들어가지 않는다. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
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
                <ThemeToggle label={getMessages("ko").theme.label} />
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
              <nav className="blog-footer__legal" aria-label={blogChrome.legalLabel}>
                <Link href="/ko/privacy">{getMessages("ko").footer[4]}</Link>
                <Link href="/ko/terms">{getMessages("ko").footer[5]}</Link>
              </nav>
              {/* 2026-12-20 대표님 최종 확정(`[#133112]`) — 푸터 법적 고지 바로 위, 운영사 안내 박스 1장. */}
              <div className="footer__b2b"><B2bPromo /></div>
              <OperatorLegal locale="ko" className="blog-footer__operator" />
              <p className="footer__contact footer__support"><SupportMail email={brandConfig.contactEmail} label={getMessages("ko").contactLabel} /></p>
            </div>
          </footer>
        </div>
        <AdsenseScript />
        <PixelTracker />
      <script src="https://autoaction.site/dolphiny.js" data-site="fixworld.app" data-theme="auto" defer /></body>
    </html>
  );
}
