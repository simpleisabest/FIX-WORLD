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
  Cpu,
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
import { Brand } from "./brand";
import { LanguageSelector } from "./language-selector";
import type { ImplementedLocale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { AdSlot } from "./ad-slot";
import { brandConfig } from "@/lib/brand-config";


const quickIcons = [Camera, Monitor, FileSearch, ClipboardPaste, Headphones, PackageSearch];
const categoryIcons = [WashingMachine, Monitor, Smartphone, CarFront, Factory, Tractor, Printer, Home, Code2, MoreHorizontal];
const trustIcons = [CircleCheck, FileSearch, Sparkles, ShieldCheck];

function BrandText({ text }: { text: string }) {
  return text.split(/(FIX WORLD™?)/u).map((part) => part.startsWith("FIX WORLD") ? <bdi dir="ltr" key={part}>{part}</bdi> : part);
}

export function HomePage({ locale, messages: t }: { locale: ImplementedLocale; messages: Messages }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [problem, setProblem] = useState("");
  const [invalid, setInvalid] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const empty = !problem.trim();
    setInvalid(empty);
    setNotice(empty ? t.emptyInput : t.searchPending);
    if (empty) inputRef.current?.focus();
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
            <p className="preview-label">{t.preview}</p>
            <search>
              <form className="search-box" onSubmit={onSearch}>
                <Search className="search-box__icon" aria-hidden="true" />
                <label className="sr-only" htmlFor="problem-search">{t.placeholder}</label>
                <input ref={inputRef} value={problem} onChange={(event) => { setProblem(event.target.value); setInvalid(false); setNotice(""); }} aria-invalid={invalid} aria-describedby="input-notice" dir="auto" id="problem-search" name="problem" type="search" maxLength={500} autoComplete="off" placeholder={t.placeholder} />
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
                return <button type="button" className="category-card" key={name} onClick={() => { setProblem(`${name}: `); setInvalid(false); setNotice(t.categoryPending); inputRef.current?.focus(); }}><span className="category-card__icon"><Icon aria-hidden="true" /></span><span>{name}</span><ChevronRight aria-hidden="true" className="category-card__arrow" /></button>;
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
      </main>

      <AdSlot placement="after-content" />
      <footer className="footer" id="community">
        <div className="container footer__top">
          <div><Brand compact /><p className="footer__intro">{t.footerIntro}</p><p className="footer__contact">{t.contactLabel}: <a className="footer__contact-link" href={`mailto:${brandConfig.contactEmail}`} aria-label={`${t.contactLabel}: ${brandConfig.contactEmail}`}><bdi dir="ltr">{brandConfig.contactEmail}</bdi></a></p></div>
          <nav className="footer-navigation" aria-label={t.footerNavigation}>
            <a href="#diagnose">{t.footer[0]}</a><a href="#safety">{t.footer[1]}</a><a href="#method">{t.footer[2]}</a><details id="community-info"><summary>{t.footer[3]}</summary><p>{t.community}</p></details><details id="privacy"><summary>{t.footer[4]}</summary><p>{t.privacy}</p></details><details id="terms"><summary>{t.footer[5]}</summary><p>{t.terms}</p></details><LanguageSelector locale={locale} label={t.language} universal={t.universal} sourceTitle={t.title} />
          </nav>
        </div>
        <div className="container footer__bottom"><p className="footer__legal">© {new Date().getFullYear()} <BrandText text={t.copyright} /></p><p className="footer__runtime"><Cpu aria-hidden="true" size={15} /> {t.runtime}</p></div>
      </footer>
    </div>
  );
}
