import type { Locale } from "@/lib/i18n";
import { brandConfig } from "@/lib/brand-config";
import type { Messages } from "@/lib/messages";
import { Brand } from "./brand";
import { ShareButton } from "./share-button";
import { shareTextFor } from "@/lib/share-copy";
import { FamilyGrid } from "./family-grid";
import { LanguageSelector } from "./language-selector";
import { OperatorLegal } from "./operator-legal";

export function ContentHeader({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <Brand />
        <div className="header__actions">
          <LanguageSelector locale={locale} label={t.language} universal={t.universal} sourceTitle={t.title} />
          <ShareButton label={t.share.label} copied={t.share.copied} failed={t.share.failed} title={t.title} text={shareTextFor(locale)} />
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
          <p className="footer__contact">
            {t.contactLabel}:{" "}
            <a className="footer__contact-link" href={`mailto:${brandConfig.contactEmail}`} aria-label={`${t.contactLabel}: ${brandConfig.contactEmail}`}>
              <bdi dir="ltr">{brandConfig.contactEmail}</bdi>
            </a>
          </p>
        </div>
        <nav className="footer-navigation" aria-label={t.footerNavigation}>
          <details id="privacy">
            <summary>{t.footer[4]}</summary>
            <p>{t.privacy}</p>
          </details>
          <details id="terms">
            <summary>{t.footer[5]}</summary>
            <p>{t.terms}</p>
          </details>
        </nav>
      </div>
      <div className="container footer__bottom">
        <OperatorLegal locale={locale} />
        <p className="footer__legal">© {new Date().getFullYear()} {t.copyright}</p>
      </div>
    </footer>
    </>
  );
}
