// Hardcoded editorial content for the Distance MBA in Marketing landing page.
// Course/university data itself comes from Sanity (courseCard documents
// referenced by this page) — see mbaMarketingLogic.ts and the page's data fetch.

export const PHONE_TEL = "tel:+917350460393";
export const PHONE_DISPLAY = "+91 7350 460 393";
export const WA_LINK = "https://wa.me/917350460393";
export const WA_LINK_MID =
  "https://wa.me/917350460393?text=Hi%2C%20I%27d%20like%20help%20choosing%20a%20Distance%20MBA%20in%20Marketing.";

export const MARQUEE_NAMES = [
  "Symbiosis",
  "NMIMS",
  "Manipal",
  "Amity",
  "Jain",
  "Bharati Vidyapeeth",
  "WeSchool",
  "ICFAI",
  "LPU",
  "UPES",
  "IMT Ghaziabad",
  "SRM",
  "XLRI",
  "Parul",
  "Annamalai",
  "Alagappa",
  "SPPU",
  "Anna University",
];

export interface PickCard {
  abbr: string;
  name: string;
  mode: "Distance" | "Online";
  programme: "MBA" | "PGDM";
  fee: number;
  tag: string;
  why: string;
  pastelVar: string;
}

export const PICKS: PickCard[] = [
  {
    abbr: "SCDL",
    name: "Symbiosis Centre for Distance Learning",
    mode: "Distance",
    programme: "MBA",
    fee: 58000,
    tag: "Under ₹60K",
    why: "One of the most recognised distance names in India, at a fee most working professionals can pay from salary.",
    pastelVar: "var(--p-grad)",
  },
  {
    abbr: "NMIMS",
    name: "NMIMS",
    mode: "Distance",
    programme: "MBA",
    fee: 144000,
    tag: "Strong brand",
    why: "A top private B-school brand on your CV, with structured self-paced study built for people with full-time jobs.",
    pastelVar: "var(--p-pro)",
  },
  {
    abbr: "Manipal",
    name: "Manipal University",
    mode: "Online",
    programme: "MBA",
    fee: 147500,
    tag: "Live online",
    why: "Live weekend classes and a polished learning app, for those who want structure and interaction.",
    pastelVar: "var(--p-biz)",
  },
  {
    abbr: "Amity",
    name: "Amity University Online",
    mode: "Online",
    programme: "MBA",
    fee: 225000,
    tag: "Live online",
    why: "Large alumni base and a broad set of marketing electives, including digital and analytics.",
    pastelVar: "var(--p-unsure)",
  },
  {
    abbr: "Jain",
    name: "Jain (Deemed-to-be University)",
    mode: "Online",
    programme: "MBA",
    fee: 196000,
    tag: "Live online",
    why: "Industry-led modules and a well-reviewed online platform for students in South India and beyond.",
    pastelVar: "var(--peach)",
  },
  {
    abbr: "BVDU",
    name: "Bharati Vidyapeeth Deemed University",
    mode: "Online",
    programme: "MBA",
    fee: 59800,
    tag: "Under ₹60K",
    why: "A long-established deemed university offering an online MBA at one of the lowest fees among known names.",
    pastelVar: "var(--p-grad)",
  },
];

export const METRO_ROWS = [
  { label: "Approval check", them: "Hunting through UGC-DEB lists yourself", us: "We confirm it for your exact intake year" },
  { label: "Fees", them: "Exam & hidden charges found later", us: "Full fee breakup before you apply" },
  { label: "Choosing", them: "Dozens of brochures and sales pitches", us: "3 options matched to your goal" },
  { label: "Applying", them: "Forms, documents, deadlines on you", us: "Step-by-step help until you're enrolled" },
  { label: "Follow-up", them: "Calls from many agents", us: "One counsellor, one WhatsApp thread" },
];

export const SALARY_BARS = [
  { yrs: "0–2 years", amount: "₹6.5 LPA", pct: 23 },
  { yrs: "3–7 years", amount: "₹14 LPA", pct: 50 },
  { yrs: "8–15 years", amount: "₹28 LPA", pct: 100 },
];

export const ROLES = [
  { title: "Brand management", body: "Positioning, launches, brand P&L", icon: "i-award", colorVar: "var(--p-pro)" },
  { title: "Digital & growth", body: "Performance, acquisition, retention", icon: "i-trend", colorVar: "var(--p-biz)" },
  { title: "Sales leadership", body: "Key accounts, regional P&L", icon: "i-briefcase", colorVar: "var(--p-grad)" },
  { title: "Product marketing", body: "Pricing, messaging, go-to-market", icon: "i-laptop", colorVar: "var(--p-unsure)" },
];

export const SEMESTERS = [
  { label: "Semester 1", title: "Foundations", body: "Management, economics, accounting, statistics, marketing management" },
  { label: "Semester 2", title: "Core marketing", body: "Consumer behaviour, brand management, sales & distribution, research" },
  { label: "Semester 3", title: "Specialisation", body: "Digital marketing, IMC, retail, B2B, marketing analytics" },
  { label: "Semester 4", title: "Capstone", body: "AI for marketers, CRM & automation, live project" },
];
