"use client";

import { useEffect } from "react";
import { drawMascot, mascotFrame } from "@/lib/mascot/draw";

const ICON_SIZE = 64;
const MIN_REDRAW_MS = 70;

/**
 * Live tab icon: draws the brand mascot on an off-screen canvas and swaps the
 * browser's <link rel="icon"> between an open-eyed and a blinking frame, with a
 * gentle breathing motion, so the tab shows a living character instead of a
 * static square icon. Honours prefers-reduced-motion by leaving the static
 * transparent PNG icons in place.
 */
export function DynamicFavicon() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    canvas.width = ICON_SIZE;
    canvas.height = ICON_SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameHandle = 0;
    let nextBlinkAt = performance.now() + 1200 + Math.random() * 1400;
    let blinkStartedAt = 0;
    let lastDraw = 0;
    let lastKey = "";
    let lastHref = "";

    const iconLinks = () => Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]'));

    const apply = (href: string) => {
      lastHref = href;
      for (const link of iconLinks()) {
        if (link.getAttribute("href") !== href) link.setAttribute("href", href);
      }
    };

    const tick = (now: number) => {
      frameHandle = window.requestAnimationFrame(tick);
      if (now >= nextBlinkAt) {
        blinkStartedAt = now;
        nextBlinkAt = now + 3400 + Math.random() * 2600;
      }
      if (now - blinkStartedAt > 300) blinkStartedAt = 0;
      const frame = mascotFrame(now, nextBlinkAt, blinkStartedAt);
      const key = `${Math.round(frame.blink * 20)}:${Math.round(frame.breathe * 400)}`;
      if (key === lastKey || now - lastDraw < MIN_REDRAW_MS) return;
      lastKey = key;
      lastDraw = now;
      drawMascot(ctx, ICON_SIZE, frame);
      apply(canvas.toDataURL("image/png"));
    };

    drawMascot(ctx, ICON_SIZE, { blink: 1, breathe: 0 });
    apply(canvas.toDataURL("image/png"));
    frameHandle = window.requestAnimationFrame(tick);

    // Client-side navigation can replace the document head; re-apply the live
    // frame when that happens so the tab never falls back to the static icon.
    const observer = new MutationObserver(() => {
      if (lastHref) apply(lastHref);
    });
    observer.observe(document.head, { childList: true, subtree: true });

    const onVisibility = () => {
      if (document.visibilityState === "visible" && lastHref) apply(lastHref);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(frameHandle);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return null;
}
