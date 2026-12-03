import brother from "@/content/fixes/brother.json";
import canon from "@/content/fixes/canon.json";
import epson from "@/content/fixes/epson.json";
import hp from "@/content/fixes/hp.json";
import type { Locale } from "@/lib/i18n";

// Approved knowledge is stored as versioned JSON so a reviewer can diff a single
// change without reading code. Nothing here is generated at request time.
export const contentLocales = ["en", "ko"] as const;
export type ContentLocale = (typeof contentLocales)[number];

export type Topic = "paper-jam" | "error-code" | "supplies" | "scanner";
export type Risk = "low" | "medium" | "high";
export type Confidence = "high" | "medium";

export type Source = {
  publisher: string;
  title: string;
  url: string;
  retrieved: string;
};

export type FixText = {
  title: string;
  symptom: string;
  appliesTo: string;
  before: string[];
  causes: string[];
  checks: string[];
  steps: string[];
  rollback: string;
  escalate: string;
  searchTerms: string[];
};

export type Fix = {
  slug: string;
  topic: Topic;
  risk: Risk;
  confidence: Confidence;
  retrieved: string;
  sources: Source[];
  en: FixText;
  ko: FixText;
};

type FixFile = { category: string; brand: string; fixes: Fix[] };

const files: FixFile[] = [hp, canon, brother, epson] as FixFile[];

export const fixes: Fix[] = files.flatMap((file) => file.fixes.map((fix) => ({ ...fix, brand: file.brand }) as Fix & { brand: string }));

export const topics: Topic[] = ["paper-jam", "error-code", "supplies", "scanner"];

// categoryNames in the dictionary lists Printers & Office at this position; the
// homepage uses the same index to decide which card opens a real section.
export const homeCategoryRoutes: Record<number, string> = { 6: "fixes" };

export function hasContent(locale: Locale): locale is ContentLocale {
  return (contentLocales as readonly string[]).includes(locale);
}

export function fixText(fix: Fix, locale: ContentLocale): FixText {
  return locale === "ko" ? fix.ko : fix.en;
}

export function getFix(slug: string): Fix | undefined {
  return fixes.find((fix) => fix.slug === slug);
}

export function brandOf(fix: Fix): string {
  return (fix as Fix & { brand?: string }).brand ?? "";
}

export function topicLabelKey(topic: Topic): "paperJam" | "errorCode" | "supplies" | "scanner" {
  const map: Record<Topic, "paperJam" | "errorCode" | "supplies" | "scanner"> = {
    "paper-jam": "paperJam",
    "error-code": "errorCode",
    supplies: "supplies",
    scanner: "scanner",
  };
  return map[topic] ?? "errorCode";
}

export function relatedFixes(fix: Fix, limit = 4): Fix[] {
  const sameTopic = fixes.filter((item) => item.slug !== fix.slug && item.topic === fix.topic);
  const sameBrand = fixes.filter((item) => item.slug !== fix.slug && item.topic !== fix.topic && brandOf(item) === brandOf(fix));
  return [...sameTopic, ...sameBrand].slice(0, limit);
}

export function riskLabelKey(risk: Risk): "riskLow" | "riskMedium" | "riskHigh" {
  return risk === "low" ? "riskLow" : risk === "high" ? "riskHigh" : "riskMedium";
}

export function confidenceLabelKey(confidence: Confidence): "confidenceHigh" | "confidenceMedium" {
  return confidence === "high" ? "confidenceHigh" : "confidenceMedium";
}

export type SearchEntry = {
  slug: string;
  title: string;
  symptom: string;
  terms: string[];
};

// Only the fields the search box needs travel to the browser.
export function searchIndex(locale: ContentLocale): SearchEntry[] {
  return fixes.map((fix) => {
    const text = fixText(fix, locale);
    return { slug: fix.slug, title: text.title, symptom: text.symptom, terms: [...text.searchTerms] };
  });
}

export function searchFixes(query: string, locale: ContentLocale): SearchEntry[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return searchIndex(locale).filter((entry) => {
    const haystack = [entry.title, entry.symptom, ...entry.terms].join(" ").toLowerCase();
    return needle.split(/\s+/u).every((part) => haystack.includes(part));
  });
}
