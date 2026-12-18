import Link from "next/link";

/**
 * FIX WORLD 브랜드 — 플레이스토어 앱 아이콘급 스쿼클 배지 + 워드마크(2026-12-19 로고 전면 교체).
 * 배지(블루→시안 그라데이션 스쿼클 + 렌치 심볼)는 SVG 로, 글자는 HTML 로 그려
 * 390px 모바일에서도 또렷하게 읽히게 한다.
 */
export function Brand({ compact = false, href = "/" }: { compact?: boolean; href?: string }) {
  return (
    <Link className={compact ? "brand brand--compact" : "brand"} href={href} aria-label="FIX WORLD">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="brand__mark"
        src="/brand/fix-world-mark.svg?v=20261219"
        alt=""
        width={46}
        height={46}
        loading={compact ? "lazy" : "eager"}
        decoding="async"
      />
      <span className="brand__word" aria-hidden="true">
        <span className="brand__name">
          FIX <em>WORLD</em>
          <sup>™</sup>
        </span>
        <span className="brand__tag">GLOBAL SOLUTIONS FOR A BETTER TOMORROW</span>
      </span>
    </Link>
  );
}
