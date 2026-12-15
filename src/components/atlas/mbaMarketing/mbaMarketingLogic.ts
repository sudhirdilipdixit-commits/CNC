// Shared types + formatting/filtering/quiz-matching helpers for the Distance
// MBA in Marketing page's Sanity-backed course list (Explorer + Route finder).

export interface CourseCardItem {
  _id: string;
  courseName: string;
  universityName?: string;
  universityLogoUrl?: string;
  duration?: string;
  fees?: string;
  eligibility?: string;
  badge?: string;
  isFeatured?: boolean;
  approvedBy?: string[];
}

export interface UniEntry {
  id: string;
  name: string;
  abbr: string;
  mode: "Distance" | "Online";
  programme: "MBA" | "PGDM";
  fee: number;
  duration: string;
  eligibility: string;
  badge?: string;
  isFeatured: boolean;
  approval: string;
  order: number;
}

// Known short names for universities that already appear on this page's live
// Sanity shortlist, so cards can show a compact monogram instead of the full
// legal name. Falls back to the first two letters for anything unlisted.
const UNI_ABBR: Record<string, string> = {
  "Symbiosis Centre for Distance Learning": "SCDL",
  "Narsee Monjee Institute of Management Studies (NMIMS)": "NMIMS",
  "Manipal University": "Manipal",
  "Amity University Online": "Amity",
  "ICFAI University": "ICFAI",
  "Sikkim Professional University": "SPU",
  "Jain (Deemed-to-be University)": "Jain",
  "Lovely Professional University Online": "LPU",
  "Parul University": "Parul",
  "Welingkar Institute of Management (WeSchool)": "WeSchool",
  "Bharati Vidyapeeth Deemed University": "BVDU",
  "Institute of Management Technology (IMT) Ghaziabad": "IMT",
  "Dr. M.G.R. Educational and Research Institute": "MGR",
  "Bharathiar University": "Bharathiar",
  "Lovely Professional University (Distance Education)": "LPU",
  "Suresh Gyan Vihar University": "SGVU",
  "Alagappa University": "Alagappa",
  "Bharathidasan University": "BDU",
  "Symbiosis School for Online and Digital Learning": "SSODL",
  "Indian Institute of Management Calcutta": "IIM-C",
  "SRM Institute of Science and Technology": "SRM",
  "Shri Venkateshwara University": "SVU",
  "Savitribai Phule Pune University": "SPPU",
  "Jagdish Sheth School of Management (JAGSoM)": "JAGSoM",
  "University of Petroleum and Energy Studies (UPES)": "UPES",
  "XLRI - Xavier School of Management": "XLRI",
  "Guru Jambheshwar University of Science and Technology": "GJU",
  "Andhra University": "AU",
  "Anna University": "Anna",
  "Annamalai University": "Annamalai",
  "Arunodaya University": "Arunodaya",
  "Jaipur National University": "JNU",
};

// Substring match against universityName — used by the route finder's
// "brand name" and "placement support" priority rankings.
const BRAND_MATCH = ["NMIMS", "Symbiosis Centre for Distance Learning", "Manipal", "Amity", "Symbiosis School", "XLRI", "IMT", "Welingkar", "Jain", "Petroleum and Energy"];
const PLACE_MATCH = ["Manipal", "Amity", "Jain", "Petroleum and Energy", "Welingkar", "NMIMS", "Symbiosis School", "XLRI"];

export function abbreviate(universityName: string): string {
  return UNI_ABBR[universityName] ?? universityName.slice(0, 2).toUpperCase();
}

export function parseFeeAmount(fees?: string | null): number {
  if (!fees) return 0;
  const digits = fees.replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

export function studyModeFromCourseName(courseName: string): "Distance" | "Online" {
  return /distance/i.test(courseName) ? "Distance" : "Online";
}

export function programmeFromCourseName(courseName: string): "MBA" | "PGDM" {
  return /pgdm/i.test(courseName) ? "PGDM" : "MBA";
}

export function buildUniverse(courseItems: CourseCardItem[]): UniEntry[] {
  return courseItems
    .filter((c) => !!c.universityName)
    .map((c, i) => {
      const name = c.universityName as string;
      return {
        id: c._id,
        name,
        abbr: abbreviate(name),
        mode: studyModeFromCourseName(c.courseName),
        programme: programmeFromCourseName(c.courseName),
        fee: parseFeeAmount(c.fees),
        duration: c.duration ?? "2 years",
        eligibility: c.eligibility || "Grad, 50%",
        badge: c.badge,
        isFeatured: !!c.isFeatured,
        approval: c.approvedBy?.length ? c.approvedBy.join(", ") : "We verify",
        order: i,
      };
    });
}

/* ===== Counsellors' shortlist (Picks) ===== */
// Pastel CSS variables already defined by the Atlas theme, cycled by index.
const PASTEL_VARS = ["var(--p-grad)", "var(--p-pro)", "var(--p-biz)", "var(--p-unsure)", "var(--peach)"];

export function pastelFor(index: number): string {
  return PASTEL_VARS[index % PASTEL_VARS.length];
}

// Sanity's Course Card fields don't include a hand-written marketing blurb,
// so generate a short generic one from the data that does exist.
export function genericWhy(u: UniEntry): string {
  const eligibility = u.eligibility.toLowerCase().replace(/^open (to|for)\s+/, "");
  return `A ${u.mode.toLowerCase()} ${u.programme} in Marketing at ${feeShort(u.fee)} total fee, open to ${eligibility}.`;
}

// The shortlist shows every Course Card added on this page in Sanity —
// nothing hardcoded, no featured/fallback filtering.
export function buildPicks(universe: UniEntry[]): UniEntry[] {
  return universe;
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export const feeShort = (n: number) =>
  n >= 100000 ? "₹" + (n / 100000).toFixed(n % 100000 ? 2 : 0).replace(/\.?0+$/, "") + "L" : "₹" + Math.round(n / 1000) + "K";

// EMI-style monthly figure over a flat 24-month term, rounded to the nearest ₹10.
export const perMonth = (n: number) => inr(Math.round(n / 24 / 10) * 10);

/* ===== Explorer ===== */
export const EXPLORER_MIN_FEE = 15000;
export const EXPLORER_MAX_FEE = 400000;

export type ExplorerMode = "all" | "Distance" | "Online";
export type ExplorerSort = "pop" | "asc" | "desc" | "az";

export interface ExplorerFilters {
  maxFee: number;
  mode: ExplorerMode;
  sort: ExplorerSort;
}

export function filterAndSortExplorer(universe: UniEntry[], filters: ExplorerFilters) {
  const result = universe.filter(
    (u) => u.fee <= filters.maxFee && (filters.mode === "all" || u.mode === filters.mode)
  );
  const sorts: Record<ExplorerSort, (a: UniEntry, b: UniEntry) => number> = {
    pop: (a, b) => a.order - b.order,
    asc: (a, b) => a.fee - b.fee,
    desc: (a, b) => b.fee - a.fee,
    az: (a, b) => a.name.localeCompare(b.name),
  };
  result.sort(sorts[filters.sort]);
  return result;
}

/* ===== Route finder (quiz) ===== */
export interface QuizQuestion {
  key: string;
  q: string;
  o: [string, string | number][];
}

export const QUESTIONS: QuizQuestion[] = [
  {
    key: "grad",
    q: "What is your graduation status?",
    o: [
      ["Graduate with 50% or more", "ok"],
      ["Graduate, below 50%", "low"],
      ["Final-year student", "final"],
      ["Not a graduate yet", "no"],
    ],
  },
  {
    key: "exp",
    q: "How much work experience do you have?",
    o: [
      ["Fresher / under 1 year", "0"],
      ["1–3 years", "1-3"],
      ["4–8 years", "4-8"],
      ["More than 8 years", "8+"],
    ],
  },
  {
    key: "role",
    q: "Which best describes your current work?",
    o: [
      ["Sales or marketing", "mkt"],
      ["Another field (IT, finance, engineering…)", "other"],
      ["Own or family business", "biz"],
      ["Not working right now", "none"],
    ],
  },
  {
    key: "mode",
    q: "How would you like to study?",
    o: [
      ["Distance: self-paced, at my own time", "Distance"],
      ["Online: live weekend classes", "Online"],
      ["Not sure, help me decide", "any"],
    ],
  },
  {
    key: "budget",
    q: "What is your total budget for the programme?",
    o: [
      ["Under ₹60,000", 60000],
      ["₹60,000 – ₹1.5 lakh", 150000],
      ["₹1.5 – 3 lakh", 300000],
      ["Flexible for the right one", 400000],
    ],
  },
  {
    key: "prio",
    q: "What matters most to you?",
    o: [
      ["A well-known brand name", "brand"],
      ["The lowest possible fee", "fee"],
      ["Live classes & interaction", "live"],
      ["Placement & career support", "place"],
    ],
  },
  {
    key: "pay",
    q: "How would you pay the fee?",
    o: [
      ["In one go", "full"],
      ["Semester-wise", "sem"],
      ["Monthly EMI", "emi"],
      ["Employer will sponsor", "employer"],
    ],
  },
  {
    key: "when",
    q: "When do you want to start?",
    o: [
      ["January 2027 session", "jan"],
      ["July 2027 session", "jul"],
      ["Just exploring for now", "explore"],
    ],
  },
];

export type QuizAnswers = Record<string, string | number | undefined>;

export function matchUniversities(universe: UniEntry[], ans: QuizAnswers): UniEntry[] {
  const budget = typeof ans.budget === "number" ? ans.budget : EXPLORER_MAX_FEE;
  let pool = universe.filter((u) => u.fee <= budget);
  if (budget >= 150000 && budget < 400000) {
    const lower = budget === 150000 ? 0 : 140000;
    const band = pool.filter((u) => u.fee >= lower);
    if (band.length >= 3) pool = band;
  }
  if (ans.mode && ans.mode !== "any") {
    const m = pool.filter((u) => u.mode === ans.mode);
    if (m.length >= 3) pool = m;
  }
  const prio = (ans.prio as string) || "fee";
  const brandRank = (u: UniEntry) => (BRAND_MATCH.findIndex((k) => u.name.includes(k)) + 1 || 99) * 1e6 + u.fee;
  const placeRank = (u: UniEntry) => (PLACE_MATCH.findIndex((k) => u.name.includes(k)) + 1 || 99) * 1e6 + u.order;
  const rank: Record<string, (u: UniEntry) => number> = {
    brand: brandRank,
    fee: (u) => u.fee,
    live: (u) => (u.mode === "Online" ? 0 : 1e7) + u.order * 1e4,
    place: placeRank,
  };
  const scorer = rank[prio] ?? rank.fee;
  pool = [...pool].sort((a, b) => scorer(a) - scorer(b));
  if (pool.length < 3) {
    const rest = universe.filter((u) => !pool.includes(u)).sort((a, b) => a.fee - b.fee);
    pool = [...pool, ...rest].slice(0, 3);
  }
  return pool.slice(0, 3);
}

export function quizNotes(ans: QuizAnswers): string[] {
  const n: string[] = [];
  if (ans.grad === "low") n.push("Some universities accept 45% or relax the cut-off for work experience. A counsellor will check which ones accept you.");
  if (ans.grad === "final") n.push("Final-year students can apply provisionally at several universities. We'll confirm which.");
  if (ans.grad === "no") n.push("An MBA needs a completed bachelor's degree. A counsellor can suggest a route that works for you now.");
  if (ans.pay === "emi") n.push("Most of these universities offer EMI options. Ask for the monthly plan.");
  if (ans.pay === "employer") n.push("We can share fee receipts and documents in the format employers ask for.");
  return n;
}
