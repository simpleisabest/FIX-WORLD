import type { Metadata } from "next";

// Official FIX WORLD mark (globe + wrench), circle-cropped with a transparent
// background so the app splash and tab show the mark itself, never a black plate.
const iconBase = "/brand/icon";

// Search Console ownership token issued for fixworld.app. One token covers the
// whole property, so it is served from every layout that renders <head>.
export const GOOGLE_SITE_VERIFICATION = "zbncMKizlw8qpzA_Y7dSGXr01WsHIHtzrh2qY7YMnkE";

export const brandMetadata: Pick<Metadata, "icons" | "manifest" | "verification"> = {
  icons: {
    icon: [16, 32, 48].map((size) => ({
      url: `${iconBase}/favicon-${size}x${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
    })),
    apple: { url: `${iconBase}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" },
  },
  manifest: `${iconBase}/manifest.webmanifest`,
  verification: { google: GOOGLE_SITE_VERIFICATION },
};
