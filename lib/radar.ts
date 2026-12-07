import feed from "@/data/radar/feed.json";

export type RadarCategory =
  | "ai"
  | "cloud"
  | "network"
  | "os"
  | "browser"
  | "mobile"
  | "printer"
  | "appliance"
  | "automotive"
  | "industrial"
  | "aviation"
  | "marine"
  | "outdoor"
  | "game"
  | "security";
export type RadarStatus = "ongoing" | "scheduled" | "resolved" | "notice";

export type RadarItem = {
  id: string;
  source: string;
  publisher: string;
  category: RadarCategory;
  kind: "incident" | "security" | "update";
  title: string;
  url: string;
  status: RadarStatus;
  severity: string;
  region?: string;
  identifier?: string;
  lang: string;
  publishedAt: string;
  firstSeen: string;
  updatedAt: string;
};

// Order is display order: live faults first, advisories last. Every category has at
// least one official feed in data/radar/sources.json; a category with no current
// entry simply does not render.
export const radarCategories: RadarCategory[] = [
  "ai",
  "cloud",
  "network",
  "os",
  "browser",
  "mobile",
  "printer",
  "appliance",
  "automotive",
  "industrial",
  "aviation",
  "marine",
  "outdoor",
  "game",
  "security",
];

type RadarFeed = { generatedAt: string; items: RadarItem[] };

const data = feed as RadarFeed;

export function radarGeneratedAt(): string {
  return data.generatedAt;
}

export function radarItems(): RadarItem[] {
  return data.items.filter((item) => /^https?:\/\//u.test(item.url));
}

export function radarGroups(): { category: RadarCategory; items: RadarItem[] }[] {
  const items = radarItems();
  return radarCategories
    .map((category) => ({ category, items: items.filter((item) => item.category === category) }))
    .filter((group) => group.items.length > 0);
}

export function radarDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

export function radarStatusKey(status: RadarStatus): "ongoing" | "scheduled" | "resolved" | null {
  return status === "notice" ? null : status;
}

export function radarSourceCount(): number {
  return new Set(data.items.map((item) => item.source)).size;
}
