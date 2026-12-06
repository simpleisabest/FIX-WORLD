"use client";

import { useEffect, useRef } from "react";
import { drawMascot, mascotFrame } from "@/lib/mascot/draw";

type MascotMarkProps = {
  size?: number;
  className?: string;
  /** Static transparent PNG used before hydration and for reduced motion. */
  iconSrc: string;
};

/**
 * The living brand mark: a transparent-background mascot that blinks and
 * breathes. Rendered on a canvas so the eyes can actually close; the static
 * transparent PNG behind it covers the pre-hydration and reduced-motion case.
 */
export function MascotMark({ size = 40, className = "", iconSrc }: MascotMarkProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let frameHandle = 0;
    let nextBlinkAt = performance.now() + 900 + Math.random() * 1800;
    let blinkStartedAt = 0;
    let lastKey = "";

    const paint = (now: number) => {
      frameHandle = window.requestAnimationFrame(paint);
      if (now >= nextBlinkAt) {
        blinkStartedAt = now;
        nextBlinkAt = now + 3200 + Math.random() * 2800;
      }
      if (now - blinkStartedAt > 300) blinkStartedAt = 0;
      const frame = mascotFrame(now, nextBlinkAt, blinkStartedAt);
      const key = `${Math.round(frame.blink * 20)}:${Math.round(frame.breathe * 400)}`;
      if (key === lastKey) return;
      lastKey = key;
      drawMascot(ctx, size, frame);
    };

    drawMascot(ctx, size, { blink: 1, breathe: 0 });
    host.style.backgroundImage = "none";
    frameHandle = window.requestAnimationFrame(paint);

    return () => window.cancelAnimationFrame(frameHandle);
  }, [size]);

  return (
    <span
      className={`mascot-mark ${className}`.trim()}
      data-mascot="live"
      aria-hidden="true"
      style={{ width: size, height: size, backgroundImage: `url(${iconSrc})` }}
    >
      <canvas ref={canvasRef} className="mascot-mark__canvas" />
    </span>
  );
}
