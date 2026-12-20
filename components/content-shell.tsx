import type { Locale } from "@/lib/i18n";
import Link from "next/link";
import { brandConfig } from "@/lib/brand-config";
import type { Messages } from "@/lib/messages";
import { Brand } from "./brand";
import { ShareButton } from "./share-button";
import { ThemeToggle } from "./theme-toggle";
import { shareTextFor } from "@/lib/share-copy";
import { FamilyGrid } from "./family-grid";
import { LanguageSelector } from "./language-selector";
import { OperatorLegal } from "./operator-legal";
import { B2bPromo } from "./b2b-promo";
import { SupportMail } from "./support-mail";

export function ContentHeader({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <Brand />
        <div className="header__actions">
          <LanguageSelector locale={locale} label={t.language} universal={t.universal} sourceTitle={t.title} />
          <ShareButton label={t.share.label} copied={t.share.copied} failed={t.share.failed} title={t.title} text={shareTextFor(locale)} />
          <ThemeToggle label={t.theme.label} />
        </div>
      </div>
    </header>
  );
}

export function ContentFooter({ t, locale }: { t: Messages; locale: string }) {
  return (
    <>
    <FamilyGrid t={t} current="fix-world" />
    <footer className="footer">
      <div className="container footer__top">
        <div>
          <Brand compact />
          <p className="footer__intro">{t.footerIntro}</p>
        </div>
        <nav className="footer-navigation" aria-label={t.footerNavigation}>
          <Link href={`/${locale}/privacy`}>{t.footer[4]}</Link>
          <Link href={`/${locale}/terms`}>{t.footer[5]}</Link>
        </nav>
      </div>
      {/* 2026-12-20 대표님 최종 확정(`[#133112]`) — 푸터 법적 고지 바로 위, 운영사 안내 박스 1장. */}
      {locale === "ko" ? (
        <div className="container footer__b2b">
          <B2bPromo />
        </div>
      ) : null}
      <div className="container footer__bottom">
        <OperatorLegal locale={locale} />
        <p className="footer__legal">© {new Date().getFullYear()} {t.copyright}</p>
        <p className="footer__contact footer__support">
          <SupportMail email={brandConfig.contactEmail} label={t.contactLabel} />
        </p>
      </div>
    </footer>
    </>
  );
}
