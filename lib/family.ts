/**
 * The BIZAITO family shown above the footer of every FIX WORLD page.
 * Only brands, live URLs and icon geometry live here: every visible word comes
 * from the locale dictionary, so the rendered language gate can verify it.
 */
export type FamilyIcon = "store" | "database" | "link" | "cap" | "wrench" | "chart" | "grid" | "candles" | "flower";

export const familySites = [
  { key: "bizaito", iconSrc: "/family-icons/bizaito.png", url: "https://www.bizaito.com", icon: "store" },
  { key: "dbtalk", iconSrc: "/family-icons/dbtalk.png", url: "https://www.dbtalk.biz", icon: "database" },
  { key: "backlink-signal", iconSrc: "/family-icons/backlink-signal.png", url: "https://backlinksignal.com", icon: "link" },
  { key: "prime-coding-lab", iconSrc: "/family-icons/prime-coding-lab.png", url: "https://primecodinglab.com", icon: "cap" },
  { key: "fix-world", iconSrc: "/family-icons/fix-world.png", url: "https://fixworld.app", icon: "wrench" },
  { key: "index-world", iconSrc: "/family-icons/index-world.png", url: "https://indexworld.app", icon: "chart" },
  { key: "neos-tools", iconSrc: "/family-icons/neos-tools.png", url: "https://neostools.com", icon: "grid" },
  { key: "winner-trading-x", iconSrc: "/family-icons/winner-trading-x.png", url: "https://winnertradingx.com", icon: "candles" },
  { key: "kkotbaro", iconSrc: "/family-icons/kkotbaro.png", url: "https://kkotbaro.tiny-rice-0de9.workers.dev", icon: "flower" },
] as const satisfies readonly { key: string; iconSrc: string; url: string; icon: FamilyIcon }[];

export const familyBrand = {
  contactEmail: "simpleisabest@gmail.com",
  kakaoChannel: "https://pf.kakao.com/_TxhpeX",
} as const;

export const familyIcons: Record<FamilyIcon, readonly string[]> = {
  store: ["M4 10h16l-1 9H5l-1-9Z", "M8 10V7a4 4 0 0 1 8 0v3"],
  database: ["M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Z", "M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6", "M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"],
  link: ["M10 14a4 4 0 0 0 5.7 0l2.3-2.3a4 4 0 0 0-5.7-5.7L11 7.4", "M14 10a4 4 0 0 0-5.7 0L6 12.3a4 4 0 0 0 5.7 5.7l1.3-1.4"],
  cap: ["M3 9l9-4 9 4-9 4-9-4Z", "M7 11v4.5C7 17 9.2 19 12 19s5-2 5-3.5V11"],
  wrench: ["M14.7 6.3a4 4 0 1 0 5 5L13 18a2.5 2.5 0 1 1-3.5-3.5l6.2-6.2Z", "M4 5l3 3"],
  chart: ["M4 20V11", "M10 20V4", "M16 20v-6", "M22 20H2"],
  grid: ["M4 4h6v6H4z", "M14 4h6v6h-6z", "M4 14h6v6H4z", "M14 14h6v6h-6z"],
  candles: ["M6 4v16", "M3.5 9h5v6h-5z", "M17 4v16", "M14.5 8h5v7h-5z"],
  flower: ["M12 10.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z", "M12 10.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z", "M12 15.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z", "M9.5 13a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z", "M18.5 13a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"],
};
