import Link from "next/link";
import { brandWordmark } from "@/lib/brand-copy";
import { MascotMark } from "./brand/mascot-mark";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link className={compact ? "brand brand--compact" : "brand"} href="/" aria-label="FIX WORLD">
      <MascotMark size={compact ? 30 : 38} iconSrc="/brand/mascot/icon-192.png" />
      <span className="brand__copy">
        <span className="brand__wordmark">
          <span className="brand__mark-fix">{brandWordmark.lead}</span>
          <span className="brand__mark-world">{brandWordmark.tail}</span>
          <span className="brand__tm">{brandWordmark.trademark}</span>
        </span>
        <span className="brand__tagline">{brandWordmark.tagline}</span>
      </span>
    </Link>
  );
}
