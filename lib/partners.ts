// Paid services run by the same operator. Names and links live here so the
// translatable copy can stay in lib/translations.json under `partners`.
// The CTA is an operator disclosure, not an affiliate placement.

export const partners = [
  { id: "bizaito", name: "BIZAITO", href: "https://www.bizaito.com/store?utm_source=fixworld&utm_medium=referral&utm_campaign=paid-partners" },
  { id: "dbtalk", name: "dbtalk", href: "https://www.dbtalk.biz/?utm_source=fixworld&utm_medium=referral&utm_campaign=paid-partners" },
  { id: "backlink", name: "BACKLINK-SIGNAL", href: "https://backlinksignal.com/?utm_source=fixworld&utm_medium=referral&utm_campaign=paid-partners" },
] as const;

export type PartnerId = (typeof partners)[number]["id"];
