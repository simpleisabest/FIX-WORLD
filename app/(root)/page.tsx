import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { defaultLocale, isImplementedLocale, locales } from "@/lib/i18n";

/**
 * First visit lands on the visitor's own browser language. The language selector
 * remains optional: an explicit choice always wins because it navigates to that
 * locale path directly.
 */
function localeFromAcceptLanguage(header: string | null): string {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const quality = Number(params.find((item) => item.trim().startsWith("q="))?.split("=")[1] ?? "1");
      return { tag: tag.trim().toLowerCase(), quality: Number.isFinite(quality) ? quality : 1 };
    })
    .sort((a, b) => b.quality - a.quality);
  for (const { tag } of ranked) {
    const exact = locales.find((locale) => locale.toLowerCase() === tag);
    if (exact) return exact;
    const base = tag.split("-")[0];
    const partial = locales.find((locale) => locale.toLowerCase() === base || locale.toLowerCase().startsWith(`${base}-`));
    if (partial) return partial;
  }
  return defaultLocale;
}

export default async function RootPage() {
  const acceptLanguage = (await headers()).get("accept-language");
  const target = localeFromAcceptLanguage(acceptLanguage);
  redirect(`/${isImplementedLocale(target) ? target : defaultLocale}`);
}
