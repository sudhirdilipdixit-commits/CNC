// Hardcoded editorial/geographic content for the East Zone campaign page.
// University data itself (names, fees, modes, approvals) comes from Sanity —
// see eastZoneLogic.ts and the page's data fetch.

export interface CityInfo {
  n: string; // display name
  st: string; // state
  x: number;
  y: number;
  lines: string[];
  sector: string;
  tags: string[];
  /** Substring to match against a university's eastZoneCity field, if any university is based here. */
  matchCity?: string;
}

export const CITIES: Record<string, CityInfo> = {
  kolkata: {
    n: "Kolkata",
    st: "West Bengal",
    x: 352,
    y: 262,
    lines: ["a", "b"],
    sector: "Banking & financial services, FMCG, IT in Salt Lake Sector V and New Town, logistics and the port.",
    tags: ["BFSI", "FMCG", "IT services", "Logistics"],
    matchCity: "Kolkata",
  },
  siliguri: {
    n: "Siliguri",
    st: "West Bengal",
    x: 372,
    y: 132,
    lines: ["b", "c"],
    sector: "Tea, trade and logistics for the whole North-East gateway, plus a fast-growing retail and hospitality scene.",
    tags: ["Tea", "Trade", "Logistics", "Retail"],
  },
  bhubaneswar: {
    n: "Bhubaneswar",
    st: "Odisha",
    x: 288,
    y: 372,
    lines: ["a"],
    sector: "IT parks around Infocity, metals and mining head offices, PSUs and a growing start-up scene.",
    tags: ["IT", "Metals & mining", "PSUs", "Start-ups"],
    matchCity: "Bhubaneswar",
  },
  sambalpur: {
    n: "Sambalpur",
    st: "Odisha",
    x: 150,
    y: 340,
    lines: ["a"],
    sector: "Mining, power and aluminium belts of western Odisha, with large PSU and private plants nearby.",
    tags: ["Mining", "Power", "Aluminium", "PSUs"],
    matchCity: "Burla",
  },
  patna: {
    n: "Patna",
    st: "Bihar",
    x: 96,
    y: 118,
    lines: ["a"],
    sector: "Banking, insurance, retail and government-linked roles, where an MBA often decides promotions.",
    tags: ["Banking", "Insurance", "Retail", "Govt-linked"],
  },
  ranchi: {
    n: "Ranchi",
    st: "Jharkhand",
    x: 150,
    y: 216,
    lines: ["a"],
    sector: "Coal and engineering PSUs, mining companies and their supply chains.",
    tags: ["PSUs", "Mining", "Engineering"],
  },
  jamshedpur: {
    n: "Jamshedpur",
    st: "Jharkhand",
    x: 238,
    y: 262,
    lines: ["a"],
    sector: "Steel, automotive and manufacturing, with strong demand for operations and supply-chain managers.",
    tags: ["Steel", "Automotive", "Operations"],
  },
  gangtok: {
    n: "Gangtok",
    st: "Sikkim",
    x: 430,
    y: 52,
    lines: ["b"],
    sector: "Tourism and hospitality, banking, and the pharmaceutical units in the Sikkim belt.",
    tags: ["Tourism", "Pharma", "Banking"],
    matchCity: "Gangtok",
  },
  guwahati: {
    n: "Guwahati",
    st: "Assam",
    x: 520,
    y: 132,
    lines: ["c"],
    sector: "Oil & gas, tea, banking and the regional offices of national companies serving the North-East.",
    tags: ["Oil & gas", "Tea", "Banking", "FMCG"],
  },
  silchar: {
    n: "Silchar",
    st: "Assam",
    x: 590,
    y: 236,
    lines: ["c"],
    sector: "Education, healthcare, trade and public-sector roles in the Barak Valley.",
    tags: ["Public sector", "Healthcare", "Trade"],
    matchCity: "Silchar",
  },
};

export const CITY_ORDER = [
  "kolkata",
  "bhubaneswar",
  "patna",
  "ranchi",
  "guwahati",
  "siliguri",
  "jamshedpur",
  "gangtok",
  "sambalpur",
  "silchar",
];

export const HERO_CITIES = ["kolkata", "bhubaneswar", "patna", "ranchi", "guwahati", "siliguri"];

export const LINES: Record<string, { color: string; pts: string[] }> = {
  a: { color: "var(--line-a)", pts: ["patna", "ranchi", "jamshedpur", "kolkata", "bhubaneswar", "sambalpur"] },
  b: { color: "var(--line-b)", pts: ["kolkata", "siliguri", "gangtok"] },
  c: { color: "var(--line-c)", pts: ["siliguri", "guwahati", "silchar"] },
};

export const LABEL: Record<string, [number, number, "start" | "middle" | "end"]> = {
  patna: [0, -20, "middle"],
  ranchi: [-16, 5, "end"],
  jamshedpur: [0, 30, "middle"],
  kolkata: [16, 26, "start"],
  bhubaneswar: [18, 5, "start"],
  sambalpur: [0, 34, "middle"],
  siliguri: [-16, 5, "end"],
  gangtok: [18, 5, "start"],
  guwahati: [0, -20, "middle"],
  silchar: [0, 34, "middle"],
};

export const HUB_CITY_IDS = ["kolkata", "bhubaneswar", "jamshedpur", "guwahati", "patna", "ranchi"];

export const BIGSTATS = [
  { rs: "Research says", value: "50%", body: "average salary hike reported by our MBA learners" },
  { rs: "Research says", value: "96%", body: "say they reached the outcome they wanted" },
  { value: "25K+", body: "learners joined MBA programmes through us" },
  { value: "25+", body: "expert mentors and counsellors" },
];

export const METRO_ROWS = [
  {
    label: "Language",
    them: "English-only scripts",
    us: "Talk it through in Indian languages or English",
  },
  {
    label: "Exams",
    them: "Exam-centre rules found after you pay",
    us: "Exam mode & nearest centre confirmed first",
  },
  {
    label: "Approval check",
    them: "Hunting through UGC-DEB lists yourself",
    us: "Confirmed for your exact intake year",
  },
  {
    label: "Fees",
    them: "Exam & hidden charges found later",
    us: "Full fee breakup and EMI options upfront",
  },
  {
    label: "Follow-up",
    them: "Calls from many agents",
    us: "One counsellor, one WhatsApp thread",
  },
];

export const WA_LINK = "https://wa.me/917350460393";
export const WA_LINK_SHORTLIST =
  "https://wa.me/917350460393?text=Hi%2C%20I%27d%20like%20help%20choosing%20a%20Distance%20MBA%20in%20East%20India.";
export const PHONE_TEL = "tel:+917350460393";
