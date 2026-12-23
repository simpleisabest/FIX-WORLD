"use client";

import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CarFront,
  Check,
  ChevronRight,
  CircleCheck,
  ClipboardPaste,
  Code2,
  Factory,
  FileSearch,
  Headphones,
  Home,
  Menu,
  Monitor,
  MoreHorizontal,
  PackageSearch,
  Printer,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tractor,
  WashingMachine,
  X,
} from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { Brand } from "./brand";
import { ShareButton } from "./share-button";
import { ThemeToggle } from "./theme-toggle";
import { shareTextFor } from "@/lib/share-copy";
import { LanguageSelector } from "./language-selector";
import type { ImplementedLocale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import type { SearchEntry } from "@/lib/content";
import { AdSlot } from "./ad-slot";
import { PartnerCta } from "./partner-cta";
import { KoAeoBlock } from "./ko-aeo-block";
import { brandConfig } from "@/lib/brand-config";
import { OperatorLegal } from "./operator-legal";
import { FamilyGrid } from "@/components/family-grid";
import { B2bPromo } from "./b2b-promo";
import { SupportMail } from "./support-mail";


const quickIcons = [Camera, Monitor, FileSearch, ClipboardPaste, Headphones, PackageSearch];
const categoryIcons = [WashingMachine, Monitor, Smartphone, CarFront, Factory, Tractor, Printer, Home, Code2, MoreHorizontal];
const trustIcons = [CircleCheck, FileSearch, Sparkles, ShieldCheck];

function BrandText({ text }: { text: string }) {
  return text.split(/(FIX WORLD™?)/u).map((part) => part.startsWith("FIX WORLD") ? <bdi dir="ltr" key={part}>{part}</bdi> : part);
}

export function HomePage({ locale, messages: t, searchEntries, guidesLocale, categoryHrefs }: { locale: ImplementedLocale; messages: Messages; searchEntries: SearchEntry[]; guidesLocale: "en" | "ko"; categoryHrefs: Record<number, string> }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [problem, setProblem] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [results, setResults] = useState<SearchEntry[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const empty = !problem.trim();
    setInvalid(empty);
    if (empty) {
      setResults([]);
      setNotice(t.emptyInput);
      inputRef.current?.focus();
      return;
    }
    const needle = problem.trim().toLowerCase();
    const matches = searchEntries.filter((entry) => {
      const haystack = [entry.title, entry.symptom, ...entry.terms].join(" ").toLowerCase();
      return needle.split(/\s+/u).every((part) => haystack.includes(part));
    });
    setResults(matches);
    setNotice(matches.length > 0 ? "" : t.searchPending);
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#top">{t.skip}</a>
      <header className="header">
        <div className="container header__inner">
          <Brand />
          <nav className="desktop-nav" aria-label={t.navigation}>
            {t.nav.map((item, index) => <a href={index === 0 ? "#top" : `#${["", "diagnose", "solutions", "categories", "safety", "community"][index]}`} key={item}>{item}</a>)}
          </nav>
          <div className="header__actions">
            <LanguageSelector locale={locale} label={t.language} universal={t.universal} sourceTitle={t.title} />
            <ShareButton label={t.share.label} copied={t.share.copied} failed={t.share.failed} title={t.title} text={shareTextFor(locale)} />
            <ThemeToggle label={t.theme.label} />
            <button ref={menuRef} className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? t.closeMenu : t.openMenu} onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label={t.mobileNavigation} onKeyDown={(event) => { if (event.key === "Escape") { setMenuOpen(false); menuRef.current?.focus(); } }}>
            {t.nav.map((item, index) => <a onClick={() => setMenuOpen(false)} href={index === 0 ? "#top" : `#${["", "diagnose", "solutions", "categories", "safety", "community"][index]}`} key={item}>{item}</a>)}
          </nav>
        )}
      </header>

      <main id="top" tabIndex={-1}>
        <section className="hero" id="diagnose">
          <div className="container hero__content">
            <p className="eyebrow"><span className="status-dot" />{t.eyebrow}</p>
            <h1><BrandText text={t.title} /></h1>
            <p className="hero__subtitle">{t.subtitle}</p>
            <h2 className="hero__question">{t.question}</h2>
            <p className="search-helper">{t.searchHelper}</p>
            <search>
              <form className="search-box" onSubmit={onSearch}>
                <Search className="search-box__icon" aria-hidden="true" />
                <label className="sr-only" htmlFor="problem-search">{t.placeholder}</label>
                <input ref={inputRef} value={problem} onChange={(event) => { setProblem(event.target.value); setInvalid(false); setNotice(""); setResults([]); }} aria-invalid={invalid} aria-describedby="input-notice" dir="auto" id="problem-search" name="problem" type="search" maxLength={500} autoComplete="off" placeholder={t.placeholder} />
                <button type="submit">{t.search}<ArrowRight aria-hidden="true" size={18} /></button>
              </form>
            </search>
            <fieldset className="quick-inputs">
              <legend id="quick-label">{t.quickLabel}</legend>
              <div className="quick-inputs__grid">
                {t.quick.map((label, index) => {
                  const Icon = quickIcons[index];
                  return <button type="button" key={label} onClick={() => { if (index === 2 || index === 3) inputRef.current?.focus(); setNotice(t.quickPending); }}><Icon aria-hidden="true" size={19} />{label}</button>;
                })}
              </div>
            </fieldset>
            <p id="input-notice" className={notice ? "form-notice is-visible" : "form-notice"} aria-live="polite">{notice}</p>
            {results.length > 0 && (
              <div className="search-results">
                <p className="search-results__title">{t.content.searchResults}</p>
                <ul className="search-results__list">
                  {results.map((entry) => (
                    <li key={entry.slug}>
                      <Link href={`/${guidesLocale}/fixes/${entry.slug}`} lang={guidesLocale}>{entry.title}</Link>
                      <span className="search-results__symptom" lang={guidesLocale}>{entry.symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        <section className="trust-strip" aria-label={t.trustLabel}>
          <div className="container trust-grid">
            {t.trust.map(([title, description], index) => {
              const Icon = trustIcons[index];
              return <article className="trust-item" key={title}><span className="icon-box"><Icon aria-hidden="true" /></span><div><h2>{title}</h2><p>{description}</p></div></article>;
            })}
          </div>
        </section>

        <section className="section section--soft" id="solutions">
          <div className="container split-heading">
            <div><p className="section-kicker"><bdi dir="ltr">24/7 RADAR</bdi></p><h2>{t.trending}</h2><p className="section-description">{t.trendingBody}</p></div>
            <div className="empty-pill"><span className="status-dot status-dot--muted" />{t.trendingTag}</div>
          </div>
        </section>

        <section className="section" id="categories">
          <div className="container">
            <div className="section-heading"><p className="section-kicker"><bdi dir="ltr">MACHINE PASSPORT™</bdi></p><h2>{t.categories}</h2><p className="section-description">{t.categoriesBody}</p></div>
            <div className="category-grid">
              {t.categoryNames.map((name, index) => {
                const Icon = categoryIcons[index];
                const href = categoryHrefs[index];
                const inner = <><span className="category-card__icon"><Icon aria-hidden="true" /></span><span>{name}</span><ChevronRight aria-hidden="true" className="category-card__arrow" /></>;
                return href
                  ? <Link className="category-card" key={name} href={href}>{inner}</Link>
                  : <button type="button" className="category-card" key={name} onClick={() => { setProblem(`${name}: `); setInvalid(false); setNotice(t.categoryPending); inputRef.current?.focus(); }}>{inner}</button>;
              })}
            </div>
          </div>
        </section>

        <section className="section safety-section" id="safety">
          <div className="container safety-card">
            <div className="safety-card__icon"><ShieldCheck aria-hidden="true" /></div>
            <div className="safety-card__content"><p className="section-kicker section-kicker--orange"><bdi dir="ltr">{t.safetyEyebrow}</bdi></p><h2>{t.safetyTitle}</h2><p className="section-description">{t.safetyBody}</p></div>
            <ul>{t.safetyPoints.map((point) => <li key={point}><Check className="safety-point__icon" aria-hidden="true" />{point}</li>)}</ul>
          </div>
        </section>

        <section className="section method-section" id="method">
          <div className="container">
            <div className="section-heading section-heading--center"><p className="section-kicker">{t.methodEyebrow}</p><h2>{t.methodTitle}</h2></div>
            <ol className="steps">
              {t.steps.map((step, index) => <li key={step}><span className="steps__number">{index + 1}</span><div><h3>{step}</h3><p>{t.stepDescriptions[index]}</p></div>{index < t.steps.length - 1 && <ArrowRight className="steps__arrow" aria-hidden="true" />}</li>)}
            </ol>
          </div>
        </section>

        <section className="section success-section">
          <div className="container success-card">
            <div><p className="section-kicker">{t.successEyebrow}</p><h2>{t.successTitle}</h2><p className="section-description">{t.successBody}</p></div>
            <div className="success-empty"><AlertTriangle className="success-empty__icon" aria-hidden="true" /><span>{t.successBadge}</span></div>
          </div>
        </section>

        <section className="section partner-section">
          <PartnerCta t={t} />
        </section>

        {locale === "ko" ? <KoAeoBlock /> : null}
      </main>

      <AdSlot placement="after-content" label={t.advertisement} />
      <FamilyGrid t={t} current="fix-world" />
      <footer className="footer" id="community">
        <div className="container footer__top">
          <div><Brand compact /><p className="footer__intro">{t.footerIntro}</p></div>
          <nav className="footer-navigation" aria-label={t.footerNavigation}>
            <a href="#diagnose">{t.footer[0]}</a><a href="#safety">{t.footer[1]}</a><a href="#method">{t.footer[2]}</a><details id="community-info"><summary>{t.footer[3]}</summary><p>{t.community}</p></details><Link href={`/${locale}/privacy`}>{t.footer[4]}</Link><Link href={`/${locale}/terms`}>{t.footer[5]}</Link><LanguageSelector locale={locale} label={t.language} universal={t.universal} sourceTitle={t.title} />
          </nav>
        </div>
        {/* 2026-12-20 대표님 최종 확정(`[#133112]`) — 푸터 법적 고지 바로 위, 운영사 안내 박스 1장. */}
        {locale === "ko" ? <div className="container footer__b2b"><B2bPromo /></div> : null}
        <div className="container footer__bottom"><OperatorLegal locale={locale} /><p className="footer__legal">© {new Date().getFullYear()} <BrandText text={t.copyright} /></p><p className="footer__contact footer__support"><SupportMail email={brandConfig.contactEmail} label={t.contactLabel} /></p></div>
      </footer>
    </div>
  );
}
