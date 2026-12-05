import { ADSENSE_SCRIPT_SRC } from "@/lib/ad-config";

// Always loaded: AdSense needs the publisher loader on every page for site
// verification and auto ads. Ad units remain gated by lib/ad-config.ts, so this
// script on its own never reserves space or shows an ad.
// Rendered as a plain async script (the AdSense snippet form) so the tag is part
// of the server HTML, not only injected after hydration.
export function AdsenseScript() {
  return <script async crossOrigin="anonymous" src={ADSENSE_SCRIPT_SRC} />;
}
