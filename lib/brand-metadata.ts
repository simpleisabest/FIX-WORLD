import type { Metadata } from "next";

// Official FIX WORLD app-style mark (blue→cyan squircle badge + wrench), 2026-12-19.
// The version query makes browsers re-fetch the new icon after the logo swap.
const iconBase = "/brand/icon";
const iconVersion = "?v=20261219";

// Search Console ownership token issued for fixworld.app. One token covers the
// whole property, so it is served from every layout that renders <head>.
export const GOOGLE_SITE_VERIFICATION = "zbncMKizlw8qpzA_Y7dSGXr01WsHIHtzrh2qY7YMnkE";

export const brandMetadata: Pick<Metadata, "icons" | "manifest" | "verification"> = {
  icons: {
    icon: [16, 32, 48].map((size) => ({
      url: `${iconBase}/favicon-${size}x${size}.png${iconVersion}`,
      sizes: `${size}x${size}`,
      type: "image/png",
    })),
    apple: { url: `${iconBase}/apple-touch-icon.png${iconVersion}`, sizes: "180x180", type: "image/png" },
  },
  manifest: `${iconBase}/manifest.webmanifest`,
  verification: { google: GOOGLE_SITE_VERIFICATION },
};
