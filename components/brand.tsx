import Link from "next/link";
import type { ImplementedLocale } from "@/lib/i18n";

export function Brand({ locale, compact = false }: { locale: ImplementedLocale; compact?: boolean }) {
  return (
    <Link className={compact ? "brand brand--compact" : "brand"} href={`/${locale}`}>
      <span className="brand__text">FIX WORLD</span>
      <span className="brand__mark">™</span>
    </Link>
  );
}
