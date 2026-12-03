"use client";

import Script from "next/script";
import { ADSENSE_SCRIPT_SRC, adsEnabled } from "@/lib/ad-config";

// Loads the AdSense library only when an operator enabled ads and supplied a
// slot id. With the default environment this component renders nothing.
export function AdsenseScript() {
  if (!adsEnabled) return null;
  return <Script async crossOrigin="anonymous" src={ADSENSE_SCRIPT_SRC} strategy="afterInteractive" />;
}
