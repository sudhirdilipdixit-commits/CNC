// Shared types + formatting/sorting helpers for the East Zone page's
// Sanity-backed university data (Top 10 leaderboard + Explorer).

export interface EastZoneUniversity {
  _id: string;
  universityName: string;
  duration?: string;
  approvedBy?: string[];
  fees?: string;
  eligibility?: string;
  badge?: string | null;
  isFeatured?: boolean;
  studyMode?: "online" | "distance" | "exec";
  feeAmount?: number;
  popularityOrder?: number;
  isEastZone?: boolean;
  eastZoneCity?: string;
  universityLogoUrl?: string;
  universityLogoAlt?: string;
}

export interface TopTenEntry {
  _key: string;
  why?: string;
  university: EastZoneUniversity;
}

export interface FaqItem {
  _id: string;
  question: string;
  answer?: string;
}

export const MODE_LABEL: Record<string, string> = {
  online: "Online",
  distance: "Distance",
  exec: "Executive",
};

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export const feeShort = (n: number) =>
  n >= 100000 ? "₹" + (n / 100000).toFixed(2).replace(/\.?0+$/, "") + "L" : "₹" + Math.round(n / 1000) + "K";

// EMI-style monthly figure over a flat 24-month term, rounded to the nearest ₹10.
export const perMonth = (n: number) => inr(Math.round(n / 24 / 10) * 10);

export const cityShort = (eastZoneCity?: string) => (eastZoneCity ? eastZoneCity.split(",")[0] : "");

export type LbSort = "rank" | "fee" | "east" | "online";

export function sortTopTen(rows: (TopTenEntry & { rank: number })[], sort: LbSort) {
  const sorted = [...rows];
  const fee = (r: (typeof rows)[number]) => r.university.feeAmount ?? 0;
  switch (sort) {
    case "fee":
      sorted.sort((a, b) => fee(a) - fee(b));
      break;
    case "east":
      sorted.sort((a, b) => Number(!!b.university.isEastZone) - Number(!!a.university.isEastZone) || a.rank - b.rank);
      break;
    case "online":
      sorted.sort(
        (a, b) =>
          (a.university.studyMode === "online" ? 0 : 1) - (b.university.studyMode === "online" ? 0 : 1) ||
          a.rank - b.rank
      );
      break;
    default:
      sorted.sort((a, b) => a.rank - b.rank);
  }
  return sorted;
}

export type ExplorerSort = "pop" | "asc" | "desc" | "az";

export interface ExplorerFilters {
  maxFee: number;
  mode: "all" | "online" | "distance" | "exec";
  eastOnly: boolean;
  sort: ExplorerSort;
}

export const EXPLORER_MAX_FEE = 500000;
export const EXPLORER_MIN_FEE = 50000;

export function filterAndSortExplorer(universities: EastZoneUniversity[], filters: ExplorerFilters) {
  const result = universities.filter(
    (u) =>
      (filters.maxFee >= EXPLORER_MAX_FEE || (u.feeAmount ?? 0) <= filters.maxFee) &&
      (filters.mode === "all" || u.studyMode === filters.mode) &&
      (!filters.eastOnly || u.isEastZone)
  );
  const sorts: Record<ExplorerSort, (a: EastZoneUniversity, b: EastZoneUniversity) => number> = {
    pop: (a, b) => (a.popularityOrder ?? 0) - (b.popularityOrder ?? 0),
    asc: (a, b) => (a.feeAmount ?? 0) - (b.feeAmount ?? 0),
    desc: (a, b) => (b.feeAmount ?? 0) - (a.feeAmount ?? 0),
    az: (a, b) => a.universityName.localeCompare(b.universityName),
  };
  result.sort(sorts[filters.sort]);
  return result;
}
