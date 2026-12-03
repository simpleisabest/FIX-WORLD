// AdSense wiring for FIX WORLD™.
//
// Fail-closed by design (see AGENTS.md rule 10 and MONETIZATION.md):
// nothing loads unless an operator explicitly enables it *and* supplies a slot id.
// Approval is a human decision made in AdSense; this file cannot grant it.

export const ADSENSE_PUBLISHER_ID = "pub-6775676862232694";
export const ADSENSE_CLIENT_ID = `ca-${ADSENSE_PUBLISHER_ID}`;
export const ADS_TXT_RECORD = `google.com, ${ADSENSE_PUBLISHER_ID}, DIRECT, f08c47fec0942fa0`;
export const ADSENSE_SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;

// Only the placement that exists today. New placements need a reviewer-approved
// mapping in MONETIZATION.md before they are added here.
const afterContentSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_AFTER_CONTENT?.trim() ?? "";

const operatorEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true";

/** Ads render only when an operator enables them and a slot id is present. */
export const adsEnabled = operatorEnabled && afterContentSlot.length > 0;

export const adConfig = {
  adsEnabled,
  client: ADSENSE_CLIENT_ID,
  slots: { "after-content": afterContentSlot },
} as const;
