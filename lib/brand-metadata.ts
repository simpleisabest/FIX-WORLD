import type { Metadata } from "next";

// Content fingerprint changes the static URL when the approved source changes.
const iconBase = "/brand/favicon-b29cae7bc17a";

export const brandMetadata: Pick<Metadata, "icons" | "manifest"> = {
  icons: {
    icon: [16, 32, 48].map((size) => ({
      url: `${iconBase}/favicon-${size}x${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
    })),
    apple: { url: `${iconBase}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" },
  },
  manifest: `${iconBase}/manifest.webmanifest`,
};
