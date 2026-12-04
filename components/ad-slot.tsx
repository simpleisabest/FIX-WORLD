"use client";

import { useEffect } from "react";
import { adConfig } from "@/lib/ad-config";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

// One placement today: after the article body, outside the search/answer region.
// Fail-closed: nothing renders or loads unless an operator enabled ads and set a slot.
export function AdSlot({ placement, label }: { placement: "after-content"; label: string }) {
  const slot = adConfig.slots[placement];

  useEffect(() => {
    if (!adConfig.adsEnabled || !slot) return;
    try {
      window.adsbygoogle ??= [];
      window.adsbygoogle.push({});
    } catch {
      // A blocked or duplicate push must never break the page.
    }
  }, [slot]);

  if (!adConfig.adsEnabled || !slot) return null;

  return (
    <aside className="ad-slot" aria-label={label} data-ad-slot={placement}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={adConfig.client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
