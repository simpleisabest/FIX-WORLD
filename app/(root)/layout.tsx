import type { Metadata } from "next";
import { brandMetadata } from "@/lib/brand-metadata";
import "../globals.css";
import { defaultLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { AdsenseScript } from "@/components/adsense-script";
import { PixelTracker } from "@/components/pixel/pixel-tracker";
import { ServiceWorkerRegistration } from "@/components/service-worker";
import { adsenseAccountMeta } from "@/lib/ad-config";
import { THEME_SCRIPT } from "@/lib/theme-script";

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
    <html lang="en" translate="no" suppressHydrationWarning>
      <head>
        {/* 비자이토 통계 허브 — 방문·이탈 집계(stats.bizaito.com). 쿠키·개인정보 없음. */}
        <script async src="https://stats.bizaito.com/t.js" data-site="fix" />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: 저장된 테마를 복원하는 고정 문자열이며 외부 입력이 들어가지 않는다. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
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
