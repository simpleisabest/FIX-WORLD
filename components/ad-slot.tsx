import { adConfig } from "@/lib/ad-config";

// Reserved after the main content, outside the search/CTA interaction region.
// No advertising provider, script, request, or placeholder is enabled.
export function AdSlot({ placement }: { placement: "after-content" }) {
  if (!adConfig.adsEnabled) return null;
  return <aside data-ad-slot={placement} aria-label="Advertisement" />;
}
