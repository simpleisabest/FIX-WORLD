import spec from "./spec.json";

/**
 * Brand mascot renderer.
 *
 * The mascot is described once, declaratively, in `spec.json` (transparent
 * background, 120x120 view box). The same spec produces the committed PNG
 * icons (scripts/mascot-icons.py) and every live frame drawn here, so the tab
 * icon, the app icon and the header mark are always the same character.
 */

type Shape = {
  type: "ellipse" | "circle" | "roundrect" | "polygon" | "arc" | "eye";
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  r?: number;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  points?: number[][];
  start?: number;
  end?: number;
  fill?: string;
  stroke?: string;
  width?: number;
  opacity?: number;
  hx?: number;
  hy?: number;
  hr?: number;
  highlight?: string;
};

export const mascotSpec = spec as { name: string; viewBox: number; shapes: Shape[] };

function color(hex: string, opacity = 1): string {
  let value = hex.replace("#", "");
  if (value.length === 6) value += "ff";
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  const a = Number.parseInt(value.slice(6, 8), 16) / 255;
  return `rgba(${r}, ${g}, ${b}, ${(a * opacity).toFixed(3)})`;
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(x, y, w, h, radius);
    return;
  }
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawShape(ctx: CanvasRenderingContext2D, shape: Shape, k: number, blink: number) {
  const opacity = shape.opacity ?? 1;
  ctx.globalAlpha = opacity;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  if (shape.type === "ellipse" || shape.type === "arc") {
    const cx = (shape.cx ?? 0) * k;
    const cy = (shape.cy ?? 0) * k;
    const rx = (shape.rx ?? 0) * k;
    const ry = (shape.ry ?? 0) * k;
    if (shape.type === "arc") {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, ((shape.start ?? 0) * Math.PI) / 180, ((shape.end ?? 360) * Math.PI) / 180);
      ctx.strokeStyle = color(shape.stroke ?? "#000000", 1);
      ctx.lineWidth = (shape.width ?? 1) * k;
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      if (shape.fill) {
        ctx.fillStyle = color(shape.fill, 1);
        ctx.fill();
      }
      if (shape.stroke) {
        ctx.strokeStyle = color(shape.stroke, 1);
        ctx.lineWidth = (shape.width ?? 1) * k;
        ctx.stroke();
      }
    }
  } else if (shape.type === "circle") {
    ctx.beginPath();
    ctx.arc((shape.cx ?? 0) * k, (shape.cy ?? 0) * k, (shape.r ?? 0) * k, 0, Math.PI * 2);
    if (shape.fill) {
      ctx.fillStyle = color(shape.fill, 1);
      ctx.fill();
    }
    if (shape.stroke) {
      ctx.strokeStyle = color(shape.stroke, 1);
      ctx.lineWidth = (shape.width ?? 1) * k;
      ctx.stroke();
    }
  } else if (shape.type === "roundrect") {
    roundedRect(ctx, (shape.x ?? 0) * k, (shape.y ?? 0) * k, (shape.w ?? 0) * k, (shape.h ?? 0) * k, (shape.r ?? 0) * k);
    if (shape.fill) {
      ctx.fillStyle = color(shape.fill, 1);
      ctx.fill();
    }
    if (shape.stroke) {
      ctx.strokeStyle = color(shape.stroke, 1);
      ctx.lineWidth = (shape.width ?? 1) * k;
      ctx.stroke();
    }
  } else if (shape.type === "polygon") {
    const points = shape.points ?? [];
    if (!points.length) return;
    ctx.beginPath();
    ctx.moveTo(points[0][0] * k, points[0][1] * k);
    for (const [x, y] of points.slice(1)) ctx.lineTo(x * k, y * k);
    ctx.closePath();
    if (shape.fill) {
      ctx.fillStyle = color(shape.fill, 1);
      ctx.fill();
    }
    if (shape.stroke) {
      ctx.strokeStyle = color(shape.stroke, 1);
      ctx.lineWidth = (shape.width ?? 1) * k;
      ctx.stroke();
    }
  } else if (shape.type === "eye") {
    const cx = (shape.cx ?? 0) * k;
    const cy = (shape.cy ?? 0) * k;
    const rx = (shape.rx ?? 0) * k;
    const ry = Math.max(0.6 * k, (shape.ry ?? 0) * k * blink);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color(shape.fill ?? "#10233e", 1);
    ctx.fill();
    if (blink > 0.5) {
      const hr = (shape.hr ?? Math.min(shape.rx ?? 0, shape.ry ?? 0) * 0.26) * k;
      ctx.beginPath();
      ctx.arc(cx - rx * 0.28, cy - (shape.ry ?? 0) * k * 0.34, hr, 0, Math.PI * 2);
      ctx.fillStyle = color(shape.highlight ?? "#ffffff", 0.92);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

export type MascotFrame = { blink?: number; breathe?: number };

/** Draw one mascot frame into a square canvas of `size` CSS pixels. */
export function drawMascot(ctx: CanvasRenderingContext2D, size: number, frame: MascotFrame = {}) {
  const k = size / (mascotSpec.viewBox || 120);
  const blink = Math.min(1, Math.max(0, frame.blink ?? 1));
  const breathe = frame.breathe ?? 0;
  ctx.save();
  ctx.clearRect(0, 0, size, size);
  if (breathe) {
    const pivot = 108 * k;
    ctx.translate(0, pivot);
    ctx.scale(1, 1 + breathe);
    ctx.translate(0, -pivot);
  }
  for (const shape of mascotSpec.shapes) drawShape(ctx, shape, k, blink);
  ctx.restore();
}

/**
 * Frame clock shared by the tab icon and the header mark: a soft breath every
 * 3.6s and a quick double-flash blink at a natural, uneven rhythm.
 */
export function mascotFrame(now: number, nextBlinkAt: number, blinkStartedAt: number): { blink: number; breathe: number } {
  void nextBlinkAt;
  const since = now - blinkStartedAt;
  let blink = 1;
  if (blinkStartedAt > 0 && since >= 0) {
    if (since < 70) blink = 1 - since / 70;
    else if (since < 150) blink = 0.12;
    else if (since < 230) blink = 0.12 + ((since - 150) / 80) * 0.88;
  }
  const breathe = Math.sin(now / 720) * 0.021;
  return { blink, breathe };
}
