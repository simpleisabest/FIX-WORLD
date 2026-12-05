"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { startPixelTracking, trackPixel } from "@/lib/pixel/client";

/**
 * 자체 재방문 픽셀 + 외부 광고 픽셀 슬롯을 한 번만 켠다. 화면에는 아무 것도 그리지 않는다.
 * 세 루트 레이아웃(`app/[locale]`, `app/(root)`, `app/(blog)`)이 같은 컴포넌트를 한 번씩
 * 마운트하며, `startPixelTracking` 이 중복 실행을 스스로 막는다.
 *
 * 클라이언트 라우팅(`page_view`)은 Next의 `usePathname` 으로 감지한다. App Router가 자체적으로
 * `history.pushState` 를 감싸므로 픽셀이 히스토리를 다시 덮어쓰는 방식은 쓰지 않는다.
 */
export function PixelTracker() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    startPixelTracking();
  }, []);

  // 첫 마운트의 page_view 는 startPixelTracking 이 이미 보낸다. 이후 경로 변경만 기록한다.
  useEffect(() => {
    const first = lastPath.current === null;
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (first) return;
    trackPixel("page_view", { surface: "route" });
  }, [pathname]);

  return null;
}
