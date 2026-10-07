"use client";

import Link from "next/link";
import { Check, ChevronDown, Languages } from "lucide-react";
import { useRef } from "react";
import { localeInfo, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

export function LanguageSelector({ locale }: { locale: Locale }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const t = getMessages(locale);
  return (
    <details className="language-selector" ref={detailsRef} onKeyDown={(event) => {
      if (event.key === "Escape") {
        if (detailsRef.current) detailsRef.current.open = false;
        summaryRef.current?.focus();
      }
    }}>
      <summary className="language-link" ref={summaryRef} aria-label={`${t.language}: ${localeInfo[locale].name}`}>
        <Languages aria-hidden="true" size={18} />
        <bdi lang={locale}>{localeInfo[locale].name}</bdi>
        <ChevronDown aria-hidden="true" size={15} />
      </summary>
      <nav className="language-options" aria-label={t.language}>
        {locales.map((value) => (
          <Link className="language-option" key={value} href={`/${value}`} hrefLang={value} lang={value} dir={localeInfo[value].direction} aria-current={value === locale ? "page" : undefined}>
            <span>{localeInfo[value].name}</span>
            {value === locale && <Check aria-hidden="true" size={16} />}
          </Link>
        ))}
      </nav>
    </details>
  );
}
