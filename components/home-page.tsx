"use client";

import Link from "next/link";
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
  Languages,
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
import { type FormEvent, useState } from "react";
import { Brand } from "./brand";
import type { ImplementedLocale } from "@/lib/i18n";

const copy = {
  en: {
    nav: ["Home", "Diagnose", "Solutions", "Product Guide", "Safety", "Community"],
    eyebrow: "Evidence-based troubleshooting",
    title: "What’s wrong?",
    subtitle: "Tell us what happened. We’ll help identify the problem and guide you through safer next steps.",
    placeholder: "Describe a problem, error code, or symptom…",
    search: "Find a fix",
    quickLabel: "Or start with",
    quick: ["Photo", "Screenshot", "Error Code", "Paste Log", "Audio", "Select Device"],
    searchPending: "This frontend preview does not run diagnosis yet. Your input was not sent or stored.",
    quickPending: "This input method is prepared for a later, security-reviewed phase. No file or data was collected.",
    trust: [
      ["Verified sources", "Every published fix links back to reviewed evidence."],
      ["Official manuals", "Manufacturer and standards documentation comes first."],
      ["Evidence-based", "Confidence is shown honestly—never implied as certainty."],
      ["Safety first", "Risk checks come before repair steps."],
    ],
    trending: "Trending problems",
    trendingBody: "Verified trend data will appear here once the evidence pipeline is live.",
    trendingTag: "No verified trend data yet",
    categories: "Explore categories",
    categoriesBody: "Start with the type of product or system you need help with.",
    categoryNames: ["Home Appliances", "Computers & IT", "Phones & Tablets", "Automotive", "Industrial Equipment", "Agricultural Machinery", "Printers & Office", "Smart Home & IoT", "Programming & Development", "More"],
    safetyEyebrow: "BEFORE YOU FIX™",
    safetyTitle: "Safety checks come first.",
    safetyBody: "Before any step, FIX WORLD checks for electrical, mechanical, data-loss, warranty, and professional-service risks.",
    safetyPoints: ["Clear risk level", "Backup and rollback guidance", "Stop and escalate when needed"],
    methodEyebrow: "How it works",
    methodTitle: "From problem to verified outcome",
    steps: ["Identify", "Diagnose", "Check Safety", "Fix", "Verify"],
    stepDescriptions: ["Match the exact device and signal.", "Ask only useful questions.", "Review risks before action.", "Follow the safest evidence-backed path.", "Confirm the result or keep investigating."],
    successEyebrow: "Real success data",
    successTitle: "No invented numbers. Ever.",
    successBody: "Resolution outcomes will be shown after verified fixes are live and enough privacy-safe data exists.",
    successBadge: "Awaiting verified outcome data",
    footerIntro: "Safer answers for the things that break.",
    footer: ["Service", "Safety", "Methodology", "Community", "Privacy", "Terms", "Language"],
    copyright: "FIX WORLD™. Foundation preview—no production diagnosis is active.",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "한국어",
  },
  ko: {
    nav: ["홈", "진단", "해결 방법", "제품 가이드", "안전", "커뮤니티"],
    eyebrow: "근거 기반 문제 해결",
    title: "무엇이 고장났나요?",
    subtitle: "어떤 일이 있었는지 알려주세요. 문제를 식별하고 더 안전한 다음 단계를 찾도록 도와드립니다.",
    placeholder: "문제, 오류 코드 또는 증상을 입력하세요…",
    search: "해결 방법 찾기",
    quickLabel: "다른 방법으로 시작하기",
    quick: ["사진", "스크린샷", "오류 코드", "로그 붙여넣기", "오디오", "기기 선택"],
    searchPending: "이 프론트엔드 미리보기에서는 아직 진단을 실행하지 않습니다. 입력 내용은 전송되거나 저장되지 않았습니다.",
    quickPending: "이 입력 방식은 보안 검토를 거친 이후 단계에서 제공됩니다. 파일이나 데이터는 수집되지 않았습니다.",
    trust: [
      ["검증된 출처", "게시되는 모든 해결책은 검토된 근거로 연결됩니다."],
      ["공식 매뉴얼", "제조사와 표준 문서를 가장 먼저 확인합니다."],
      ["근거 중심", "신뢰 수준을 과장하거나 확실한 사실처럼 표현하지 않습니다."],
      ["안전 우선", "수리 단계보다 위험 확인을 먼저 진행합니다."],
    ],
    trending: "주요 문제",
    trendingBody: "근거 파이프라인이 가동되면 검증된 트렌드 데이터가 여기에 표시됩니다.",
    trendingTag: "검증된 트렌드 데이터 없음",
    categories: "카테고리 살펴보기",
    categoriesBody: "도움이 필요한 제품 또는 시스템 유형을 선택하세요.",
    categoryNames: ["생활 가전", "컴퓨터 & IT", "휴대폰 & 태블릿", "자동차", "산업 장비", "농업 기계", "프린터 & 사무기기", "스마트 홈 & IoT", "프로그래밍 & 개발", "더 보기"],
    safetyEyebrow: "BEFORE YOU FIX™",
    safetyTitle: "항상 안전을 먼저 확인합니다.",
    safetyBody: "어떤 단계를 시작하기 전에도 전기, 기계, 데이터 손실, 보증 및 전문가 작업 필요 여부를 확인합니다.",
    safetyPoints: ["명확한 위험 수준", "백업 및 되돌리기 안내", "필요할 때 중단하고 전문가에게 연결"],
    methodEyebrow: "이용 방법",
    methodTitle: "문제에서 검증된 결과까지",
    steps: ["식별", "진단", "안전 확인", "해결", "검증"],
    stepDescriptions: ["정확한 기기와 신호를 찾습니다.", "꼭 필요한 질문만 합니다.", "조치 전에 위험을 확인합니다.", "근거가 있는 가장 안전한 경로를 따릅니다.", "결과를 확인하거나 조사를 계속합니다."],
    successEyebrow: "실제 성공 데이터",
    successTitle: "검증되지 않은 숫자는 표시하지 않습니다.",
    successBody: "검증된 해결 방법이 공개되고 개인정보를 보호하는 충분한 데이터가 확보된 뒤 결과를 표시합니다.",
    successBadge: "검증된 결과 데이터 대기 중",
    footerIntro: "고장 난 모든 것을 위한 더 안전한 답.",
    footer: ["서비스", "안전", "방법론", "커뮤니티", "개인정보", "이용약관", "언어"],
    copyright: "FIX WORLD™. Foundation 미리보기—실제 진단 기능은 아직 활성화되지 않았습니다.",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    language: "English",
  },
} as const;

const quickIcons = [Camera, Monitor, FileSearch, ClipboardPaste, Headphones, PackageSearch];
const categoryIcons = [WashingMachine, Monitor, Smartphone, CarFront, Factory, Tractor, Printer, Home, Code2, MoreHorizontal];
const trustIcons = [CircleCheck, FileSearch, Sparkles, ShieldCheck];

export function HomePage({ locale }: { locale: ImplementedLocale }) {
  const t = copy[locale];
  const otherLocale = locale === "en" ? "ko" : "en";
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(t.searchPending);
  }

  return (
    <div className="site-shell">
      <header className="header">
        <div className="container header__inner">
          <Brand locale={locale} />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {t.nav.map((item, index) => <a href={index === 0 ? "#top" : `#${["", "diagnose", "solutions", "categories", "safety", "community"][index]}`} key={item}>{item}</a>)}
          </nav>
          <div className="header__actions">
            <Link className="language-link" href={`/${otherLocale}`} hrefLang={otherLocale}>
              <Languages aria-hidden="true" size={18} /> {t.language}
            </Link>
            <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? t.closeMenu : t.openMenu} onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
            {t.nav.map((item, index) => <a onClick={() => setMenuOpen(false)} href={index === 0 ? "#top" : `#${["", "diagnose", "solutions", "categories", "safety", "community"][index]}`} key={item}>{item}</a>)}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero" id="diagnose">
          <div className="container hero__content">
            <p className="eyebrow"><span className="status-dot" />{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="hero__subtitle">{t.subtitle}</p>
            <search>
              <form className="search-box" onSubmit={onSearch}>
                <Search className="search-box__icon" aria-hidden="true" />
                <label className="sr-only" htmlFor="problem-search">{t.placeholder}</label>
                <input id="problem-search" name="problem" type="search" maxLength={500} autoComplete="off" placeholder={t.placeholder} />
                <button type="submit">{t.search}<ArrowRight aria-hidden="true" size={18} /></button>
              </form>
            </search>
            <fieldset className="quick-inputs">
              <legend id="quick-label">{t.quickLabel}</legend>
              <div className="quick-inputs__grid">
                {t.quick.map((label, index) => {
                  const Icon = quickIcons[index];
                  return <button type="button" key={label} onClick={() => setNotice(t.quickPending)}><Icon aria-hidden="true" size={19} />{label}</button>;
                })}
              </div>
            </fieldset>
            <p className={notice ? "form-notice is-visible" : "form-notice"} aria-live="polite">{notice}</p>
          </div>
        </section>

        <section className="trust-strip" aria-label="Trust principles">
          <div className="container trust-grid">
            {t.trust.map(([title, description], index) => {
              const Icon = trustIcons[index];
              return <article className="trust-item" key={title}><span className="icon-box"><Icon aria-hidden="true" /></span><div><h2>{title}</h2><p>{description}</p></div></article>;
            })}
          </div>
        </section>

        <section className="section section--soft" id="solutions">
          <div className="container split-heading">
            <div><p className="section-kicker">24/7 RADAR</p><h2>{t.trending}</h2><p className="section-description">{t.trendingBody}</p></div>
            <div className="empty-pill"><span className="status-dot status-dot--muted" />{t.trendingTag}</div>
          </div>
        </section>

        <section className="section" id="categories">
          <div className="container">
            <div className="section-heading"><p className="section-kicker">MACHINE PASSPORT™</p><h2>{t.categories}</h2><p className="section-description">{t.categoriesBody}</p></div>
            <div className="category-grid">
              {t.categoryNames.map((name, index) => {
                const Icon = categoryIcons[index];
                return <button type="button" className="category-card" key={name} onClick={() => setNotice(t.searchPending)}><span className="category-card__icon"><Icon aria-hidden="true" /></span><span>{name}</span><ChevronRight aria-hidden="true" className="category-card__arrow" /></button>;
              })}
            </div>
          </div>
        </section>

        <section className="section safety-section" id="safety">
          <div className="container safety-card">
            <div className="safety-card__icon"><ShieldCheck aria-hidden="true" /></div>
            <div className="safety-card__content"><p className="section-kicker section-kicker--orange">{t.safetyEyebrow}</p><h2>{t.safetyTitle}</h2><p className="section-description">{t.safetyBody}</p></div>
            <ul>{t.safetyPoints.map((point) => <li key={point}><Check className="safety-point__icon" aria-hidden="true" />{point}</li>)}</ul>
          </div>
        </section>

        <section className="section method-section">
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

      <footer className="footer" id="community">
        <div className="container footer__top">
          <div><Brand locale={locale} compact /><p className="footer__intro">{t.footerIntro}</p></div>
          <nav aria-label="Footer navigation">{t.footer.map((item) => <a href="#top" key={item}>{item}</a>)}</nav>
        </div>
        <div className="container footer__bottom"><p className="footer__legal">© {new Date().getFullYear()} {t.copyright}</p><p className="footer__runtime"><Cpu aria-hidden="true" size={15} /> Static-first foundation</p></div>
      </footer>
    </div>
  );
}
