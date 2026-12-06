"use client";

import Link from "next/link";
import { Check, ChevronDown, Languages } from "lucide-react";
import { useRef } from "react";
import { UniversalLanguagePicker } from "./universal-language-picker";
import type { Messages } from "@/lib/messages";
import { languageRadar } from "@/lib/universal/radar";
import { saveLanguagePreference } from "@/lib/universal/languages";
import { localeInfo, localeFlags, locales, type Locale } from "@/lib/i18n";

export function LanguageSelector({ locale, label, universal, sourceTitle }: { locale: Locale; label: string; universal: Messages["universal"]; sourceTitle: string }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  return (
    <details className="language-selector" ref={detailsRef} onKeyDown={(event) => {
      if (event.key === "Escape") {
        if (detailsRef.current) detailsRef.current.open = false;
        summaryRef.current?.focus();
      }
    }}>
      <summary className="language-link" ref={summaryRef} aria-label={`${label}: ${localeInfo[locale].name}`}>
        <Languages aria-hidden="true" size={18} />
        <bdi lang={locale}>{localeInfo[locale].name}</bdi>
        <ChevronDown aria-hidden="true" size={15} />
      </summary>
      <nav className="language-options" aria-label={label}>
        {locales.map((value) => (
          <Link className="language-option" key={value} href={`/${value}`} onClick={() => { try { saveLanguagePreference(window.localStorage, value); languageRadar.emit({type:"language-switch",coreLocale:locale,requestedLocale:value,onDemand:false}); } catch {} }} hrefLang={value} lang={value} dir={localeInfo[value].direction} aria-current={value === locale ? "page" : undefined}>
            <span className="language-flag" aria-hidden="true">{localeFlags[value]}</span>
            <span>{localeInfo[value].name}</span>
            {value === locale && <Check aria-hidden="true" size={16} />}
          </Link>
        ))}
        <UniversalLanguagePicker locale={locale} labels={universal} sourceTitle={sourceTitle} trigger={universal.more} />
      </nav>
    </details>
  );
}
