// AdSense wiring for FIX WORLD™.
//
// Publisher identity is always served: every page carries the
// `google-adsense-account` meta tag and the AdSense loader script, which is what
// site ownership verification and AdSense's own crawler require (owner brief
// 2026-12-05, publisher `pub-6775676862232694`).
//
// Ad *units* stay fail-closed (see AGENTS.md rule 10 and MONETIZATION.md):
// a placement renders only when an operator enables it *and* supplies a real
// numeric slot id. Approval is a human decision made in AdSense; this file
// cannot grant it.

export const ADSENSE_PUBLISHER_ID = "pub-6775676862232694";
export const ADSENSE_CLIENT_ID = `ca-${ADSENSE_PUBLISHER_ID}`;
export const ADS_TXT_RECORD = `google.com, ${ADSENSE_PUBLISHER_ID}, DIRECT, f08c47fec0942fa0`;
export const ADSENSE_SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;

// Only the placement that exists today. New placements need a reviewer-approved
// mapping in MONETIZATION.md before they are added here.
const afterContentSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_AFTER_CONTENT?.trim() ?? "";

const operatorEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true";

/** Ad units render only when an operator enables them and a slot id is present. */
export const adsEnabled = operatorEnabled && afterContentSlot.length > 0;

/** Metadata `other` entries that identify the publisher on every page. */
export const adsenseAccountMeta = {
  "google-adsense-account": ADSENSE_CLIENT_ID,
} as const;

export const adConfig = {
  adsEnabled,
  client: ADSENSE_CLIENT_ID,
  slots: { "after-content": afterContentSlot },
} as const;
