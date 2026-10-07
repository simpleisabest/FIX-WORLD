import Image from "next/image";
import Link from "next/link";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link className={compact ? "brand brand--compact" : "brand"} href="/" aria-label="FIX WORLD">
      <Image src="/brand/fix-world-logo-web.webp" alt="FIX WORLD" width={1440} height={480} unoptimized loading={compact ? "lazy" : "eager"} />
    </Link>
  );
}
