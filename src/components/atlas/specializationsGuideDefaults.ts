import type { FamilyKey, SpecCard, SpecId, SpecializationsPageData } from "./specializationsGuideTypes";

// Fallback content matching the signed-off prototype verbatim, shown whenever
// the corresponding Sanity content hasn't been filled in yet (same spirit as
// ./programsDefaults.ts for the Programs page).

// Icon + label per career region — fixed in code, same convention as
// programsDefaults.ts's MODE_ICON: identity-linked visuals aren't content
// editors should need to change.
export const FAM_LABEL: Record<FamilyKey, string> = {
  growth: "Growth & brand",
  money: "Money & markets",
  data: "Data & tech",
  ops: "Operations",
  people: "People & global",
};

export const FAM_ICON: Record<FamilyKey, string> = {
  growth: "i-mega",
  money: "i-rupee",
  data: "i-chart",
  ops: "i-cog",
  people: "i-users",
};

export const FAMILY_ORDER: FamilyKey[] = ["growth", "money", "data", "ops", "people"];

// Icon per specialization — fixed in code, identity-linked (same reasoning
// as MODE_ICON above).
export const SPEC_ICON: Record<SpecId, string> = {
  marketing: "i-mega",
  finance: "i-rupee",
  hr: "i-users",
  analytics: "i-chart",
  digital: "i-cursor",
  operations: "i-cog",
  banking: "i-bank",
  it: "i-server",
  scm: "i-truck",
  project: "i-clipboard",
  ib: "i-globe",
  retail: "i-store",
};

export const DEFAULT_SPEC_CARDS: SpecCard[] = [
  {
    specId: "marketing", name: "Marketing Management", shortName: "Marketing", family: "growth", routeSlug: "marketing",
    description: "Brand, pricing, consumer behaviour and sales strategy. The broadest specialization, and the easiest to carry across industries.",
    salaryMinLakh: 6.5, salaryMaxLakh: 14, salaryNeedsVerification: true, demandPips: 3, demandScore: 2.85,
    bestFor: "Freshers and sales or marketing pros", roles: ["Brand Manager", "Product Marketing Manager", "Sales Manager"],
    badge: "mostChosen", badgeNeedsVerification: true,
  },
  {
    specId: "finance", name: "Finance Management", shortName: "Finance", family: "money", routeSlug: "finance",
    description: "Corporate finance, valuation, investments and risk. Leads to FP&A, treasury and investment roles, and it is numbers-heavy by design.",
    salaryMinLakh: 7, salaryMaxLakh: 16, salaryNeedsVerification: true, demandPips: 4, demandScore: 3.5,
    bestFor: "Commerce graduates and accounts professionals", roles: ["Financial Analyst", "FP&A Manager", "Treasury Analyst"],
    badge: "none",
  },
  {
    specId: "hr", name: "Human Resource Management", shortName: "HR", family: "people", routeSlug: "hr",
    description: "Hiring, performance, pay, labour law and culture. A people-first route into any industry, with steady demand rather than fast growth.",
    salaryMinLakh: 5.5, salaryMaxLakh: 12, salaryNeedsVerification: true, demandPips: 3, demandScore: 2.15,
    bestFor: "Freshers and HR executives", roles: ["HR Business Partner", "Talent Acquisition Lead", "L&D Manager"],
    badge: "none",
  },
  {
    specId: "analytics", name: "Business Analytics", shortName: "Analytics", family: "data", routeSlug: "business-analytics",
    description: "Excel, SQL, Python and dashboards, applied to real business decisions. Usually the best-paid specialization at entry level.",
    salaryMinLakh: 8.5, salaryMaxLakh: 17, salaryNeedsVerification: true, demandPips: 5, demandScore: 4.75,
    bestFor: "Any graduate comfortable with numbers", roles: ["Business Analyst", "Data Analyst", "Analytics Manager"],
    badge: "highestPay",
  },
  {
    specId: "digital", name: "Digital Marketing", shortName: "Digital", family: "growth", routeSlug: "digital-marketing",
    description: "Search, social, performance ads and marketing analytics. You can show these skills with real campaigns, not only a certificate.",
    salaryMinLakh: 7, salaryMaxLakh: 15, salaryNeedsVerification: true, demandPips: 5, demandScore: 4.55,
    bestFor: "Career switchers and business owners", roles: ["Performance Marketing Manager", "SEO & Content Lead", "Growth Manager"],
    badge: "fastestGrowing", badgeNeedsVerification: true,
  },
  {
    specId: "operations", name: "Operations Management", shortName: "Operations", family: "ops", routeSlug: "operations",
    description: "Process design, quality, Lean and Six Sigma, capacity planning. Valued anywhere things are made, moved or delivered.",
    salaryMinLakh: 6, salaryMaxLakh: 13, salaryNeedsVerification: true, demandPips: 3, demandScore: 2.75,
    bestFor: "People in manufacturing and service operations", roles: ["Operations Manager", "Process Excellence Lead", "Plant Manager"],
    badge: "none",
  },
  {
    specId: "banking", name: "Banking & Finance", shortName: "Banking", family: "money", routeSlug: "banking-finance",
    description: "Retail and corporate banking, credit appraisal, insurance and financial regulation. Built for careers in banks, NBFCs and fintech.",
    salaryMinLakh: 6, salaryMaxLakh: 14, salaryNeedsVerification: true, demandPips: 3, demandScore: 3.3,
    bestFor: "Staff at banks, NBFCs and insurers", roles: ["Relationship Manager", "Credit Analyst", "Branch Manager"],
    badge: "none",
  },
  {
    specId: "it", name: "IT & Systems Management", shortName: "IT & Systems", family: "data", routeSlug: "it-systems",
    description: "Technology strategy, ERP, cybersecurity basics and digital transformation. Moves IT professionals from delivery into management.",
    salaryMinLakh: 8, salaryMaxLakh: 16, salaryNeedsVerification: true, demandPips: 4, demandScore: 4.15,
    bestFor: "Engineers and IT professionals", roles: ["IT Project Manager", "Product Manager", "IT Consultant"],
    badge: "none",
  },
  {
    specId: "scm", name: "Supply Chain Management", shortName: "Supply Chain", family: "ops", routeSlug: "supply-chain",
    description: "Procurement, inventory, warehousing and logistics networks. Growing with e-commerce, quick commerce and manufacturing.",
    salaryMinLakh: 6.5, salaryMaxLakh: 14, salaryNeedsVerification: true, demandPips: 4, demandScore: 4.0,
    bestFor: "Freshers and logistics staff", roles: ["Supply Chain Analyst", "Procurement Manager", "Logistics Manager"],
    badge: "none",
  },
  {
    specId: "project", name: "Project Management", shortName: "Project Mgmt", family: "ops", routeSlug: "project-management",
    description: "Planning, scheduling, budgets, risk and Agile delivery. Skills that transfer across IT, construction, consulting and more.",
    salaryMinLakh: 7, salaryMaxLakh: 15, salaryNeedsVerification: true, demandPips: 4, demandScore: 3.85,
    bestFor: "Switchers with 2+ years of work", roles: ["Project Manager", "Program Manager", "PMO Lead"],
    badge: "none",
  },
  {
    specId: "ib", name: "International Business Management", shortName: "Intl Business", family: "people", routeSlug: "international-business",
    description: "Trade policy, export-import, global marketing and forex. For roles that cross borders, or a family business going global.",
    salaryMinLakh: 6, salaryMaxLakh: 13, salaryNeedsVerification: true, demandPips: 3, demandScore: 2.35,
    bestFor: "Exporters and people in global roles", roles: ["Export Manager", "Global Sourcing Manager", "Trade Analyst"],
    badge: "none",
  },
  {
    specId: "retail", name: "Retail Management", shortName: "Retail", family: "growth", routeSlug: "retail",
    description: "Merchandising, category planning, store operations and omnichannel retail. Strongest for people already in retail or FMCG.",
    salaryMinLakh: 5, salaryMaxLakh: 11, salaryNeedsVerification: true, demandPips: 2, demandScore: 1.75,
    bestFor: "Retail, FMCG and e-commerce staff", roles: ["Store Operations Manager", "Category Manager", "E-commerce Merchandiser"],
    badge: "none",
  },
];

// Order used as the "Most chosen" sort and scoring tie-break — the list's own
// order, same role as a popularity rank.
export const POP_ORDER: SpecId[] = DEFAULT_SPEC_CARDS.map((s) => s.specId);

// Career map quadrant thresholds — an editorial read of this specific
// dataset's spread, not a formula derived from it. A decision tree, not CMS
// content (same reasoning as programsDefaults.ts's PLAN matrix).
export const QUAD_SALARY_THRESHOLD = 10.6; // ₹ lakh, salary midpoint
export const QUAD_DEMAND_THRESHOLD = 3.25; // demandScore

// ---- Finder (hero): region x career-stage -> [pick, also-consider, why] ----
export type FinderFamily = FamilyKey;
export type FinderStage = "fresh" | "same" | "switch" | "biz";

export const FINDER_STAGE_OPTIONS: { value: FinderStage; label: string }[] = [
  { value: "fresh", label: "Fresh graduate" },
  { value: "same", label: "Working, same field" },
  { value: "switch", label: "Working, want to switch" },
  { value: "biz", label: "Running a business" },
];

export const PLAN: Record<FinderFamily, Record<FinderStage, [SpecId, SpecId, string]>> = {
  growth: {
    fresh: ["digital", "marketing", "Entry roles in performance marketing and content are the easiest way in for freshers, and your campaigns become your portfolio."],
    same: ["marketing", "digital", "Builds on what you already do and moves you toward brand and product manager roles."],
    switch: ["digital", "marketing", "The most skills-led route in: real campaigns and certifications count as much as past job titles."],
    biz: ["digital", "retail", "Learn to find and win customers online yourself, from search ads to social and analytics."],
  },
  money: {
    fresh: ["finance", "banking", "Opens analyst roles in corporate finance, FP&A and investments. Strongest with a commerce background."],
    same: ["finance", "banking", "Moves you from accounts or operations into FP&A, treasury and finance-manager roles."],
    switch: ["banking", "finance", "Banks, NBFCs and fintechs hire MBAs into relationship and credit roles at scale, which makes switching easier."],
    biz: ["finance", "banking", "Cash flow, funding, pricing and valuation: the numbers side of running and growing a business."],
  },
  data: {
    fresh: ["analytics", "it", "Usually the best-paid entry route. Expect to learn SQL, Python and dashboards properly."],
    same: ["it", "analytics", "Moves engineers and IT professionals from delivery into IT management, product and consulting."],
    switch: ["analytics", "it", "Analyst roles exist in every industry, so you can switch function and keep your domain knowledge."],
    biz: ["analytics", "it", "Turn your sales, stock and customer data into decisions, without hiring a data team first."],
  },
  ops: {
    fresh: ["scm", "operations", "E-commerce, quick commerce and manufacturing are hiring supply-chain analysts at entry level."],
    same: ["operations", "project", "Adds Lean, Six Sigma and planning to your experience, the usual route to plant and operations-manager roles."],
    switch: ["project", "scm", "Project skills transfer across IT, construction and consulting, so they travel well when you switch."],
    biz: ["operations", "scm", "Tighter processes, inventory and vendors: the quickest way to protect margins as you grow."],
  },
  people: {
    fresh: ["hr", "ib", "HR hires freshers in recruitment and HR operations, with a clear path to HR business partner."],
    same: ["hr", "ib", "Moves HR executives into business-partner, talent and L&D leadership roles."],
    switch: ["ib", "hr", "Export, sourcing and trade roles reward a broad view, so experience from other fields carries over."],
    biz: ["ib", "hr", "Export-import, trade rules and foreign markets, for taking a family business across borders."],
  },
};

// ---- Five questions quiz: question definitions + scoring weights ----------
// A decision tree, not CMS content (same reasoning as the finder's PLAN
// above) — the figures it quotes come from DEFAULT_SPEC_CARDS / the fetched
// specializations at render time, not from this table.
export type QuizKey = "role" | "enjoy" | "goal" | "employer" | "priority";
export const QUIZ_KEYS: QuizKey[] = ["role", "enjoy", "goal", "employer", "priority"];

export interface QuizQuestion {
  key: QuizKey;
  q: string;
  help: string;
  colorVar: string; // e.g. "f-growth" -> var(--f-growth)
  options: [string, string][]; // [value, label]
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    key: "role", q: "What do you do today?", help: "Your starting point decides which specializations build on your experience.", colorVar: "f-growth",
    options: [
      ["sales", "Sales or marketing"], ["finance", "Finance, accounts or banking"], ["tech", "IT, engineering or data"],
      ["ops", "Operations, manufacturing or logistics"], ["hr", "HR or admin"], ["fresh", "Student or fresh graduate"], ["biz", "Running a business"],
    ],
  },
  {
    key: "enjoy", q: "Which kind of work do you enjoy most?", help: "You'll spend years doing it. Enjoyment beats salary over a career.", colorVar: "f-money",
    options: [
      ["brands", "Persuading and building brands"], ["money", "Numbers and money"], ["data", "Data and technology"],
      ["process", "Processes and making things run"], ["people", "People and culture"], ["global", "Global trade and markets"],
    ],
  },
  {
    key: "goal", q: "Where do you want to be in three years?", help: "The right specialization is the bridge between today and this answer.", colorVar: "f-data",
    options: [
      ["grow", "Grow in my current field"], ["switch", "Switch to a new field"], ["pay", "A higher-paying specialist role"], ["own", "Run or grow my own business"],
    ],
  },
  {
    key: "employer", q: "Does your employer link promotions to a specialization?", help: "Many banks, PSUs and large companies favour a specific MBA for the next grade.", colorVar: "f-ops",
    options: [
      ["yes", "Yes, they prefer a specific one"], ["no", "No, it doesn't matter"], ["unsure", "Not sure yet"], ["na", "I'm not employed right now"],
    ],
  },
  {
    key: "priority", q: "What matters most to you?", help: "Pick one priority, not three. Each points to different specializations.", colorVar: "f-people",
    options: [
      ["salary", "Highest salary"], ["fit", "Best fit with my experience"], ["switch", "Easiest to switch industries"], ["growth", "A fast-growing field"],
    ],
  },
];

export const QUIZ_SHORT_LABEL: Record<QuizKey, string> = {
  role: "Today", enjoy: "Enjoy most", goal: "In 3 years", employer: "Employer", priority: "Priority",
};

// value -> human label, per question — used for the answers summary & chat hand-off
export const QUIZ_ANSWER_LABELS: Record<QuizKey, Record<string, string>> = {
  role: { sales: "Sales or marketing", finance: "Finance, accounts or banking", tech: "IT, engineering or data", ops: "Operations, manufacturing or logistics", hr: "HR or admin", fresh: "Student or fresh graduate", biz: "Running a business" },
  enjoy: { brands: "Persuading and building brands", money: "Numbers and money", data: "Data and technology", process: "Processes and making things run", people: "People and culture", global: "Global trade and markets" },
  goal: { grow: "Grow in my current field", switch: "Switch to a new field", pay: "A higher-paying specialist role", own: "Run or grow my own business" },
  employer: { yes: "Yes, they prefer a specific one", no: "No, it doesn't matter", unsure: "Not sure yet", na: "I'm not employed right now" },
  priority: { salary: "Highest salary", fit: "Best fit with my experience", switch: "Easiest to switch industries", growth: "A fast-growing field" },
};

export const ROLE_WORD: Record<string, string> = {
  sales: "sales and marketing", finance: "finance", tech: "tech", ops: "operations", hr: "HR", biz: "business",
};

type WeightMap = Partial<Record<SpecId, number>>;

export const ROLE_WEIGHTS: Record<string, WeightMap> = {
  sales: { marketing: 3, digital: 2, retail: 2 },
  finance: { finance: 3, banking: 3, analytics: 1 },
  tech: { it: 3, analytics: 2, project: 1 },
  ops: { operations: 3, scm: 3, project: 1 },
  hr: { hr: 3, project: 1 },
  fresh: {},
  biz: { digital: 2, finance: 1, operations: 1, ib: 1, retail: 1 },
};

export const ENJOY_WEIGHTS: Record<string, WeightMap> = {
  brands: { marketing: 4, digital: 4, retail: 2 },
  money: { finance: 4, banking: 3, analytics: 1 },
  data: { analytics: 4, it: 4 },
  process: { operations: 4, scm: 4, project: 3 },
  people: { hr: 4, project: 1 },
  global: { ib: 4, scm: 1, marketing: 1 },
};

export const DEFAULT_SPECIALIZATIONS_PAGE: SpecializationsPageData = {
  hero: {
    eyebrow: "MBA Specializations Guide · 2026–27",
    headingPlain: "Twelve specializations.",
    headingLined: "Find your direction.",
    subheadline:
      "An honest, jargon-free look at every major MBA specialization: what you'll study, what it pays, how fast it's hiring and who it really suits. Grouped into five career regions so you can compare like with like.",
  },
  specializations: DEFAULT_SPEC_CARDS,
  careerMap: {
    heading: "Pay versus demand, on one map",
    subheading:
      "Higher up pays more. Further right is hiring faster. Most people want the top-right corner, but the best direction is the one that fits your experience. Tap any point to see the details.",
    topLeft: { label: "Established", sub: "Well paid, steady hiring" },
    topRight: { label: "High ground", sub: "Well paid and growing" },
    bottomLeft: { label: "Steady ground", sub: "Specialist, stable" },
    bottomRight: { label: "Rising", sub: "Growing, pay catching up" },
    note: "Position shows the midpoint of each salary range and our counsellors' read of 2025–26 hiring demand. It is a guide, not a survey.",
    noteNeedsVerification: true,
  },
  fiveQuestions: {
    heading: "Five questions to answer before you choose",
    subheading: "Give your answers & get the 3 most suitable specializations, curated specially for you.",
    notes: [
      "Takes about 30 seconds",
      "No sign-up to see your 3 picks",
      "Change any answer, picks update instantly",
    ],
  },
  newTracks: {
    chip: "New on the map · 2026",
    heading: "Three roads that didn't exist two years ago",
    subheading: "Universities are adding AI and sustainability tracks fast. Some are full specializations, many are only electives. Here's what's new and what to check.",
    tracks: [
      {
        status: "Elective track", title: "AI for Managers",
        description: "Using AI tools to make marketing, operations and IT decisions faster: prompts, automation, and knowing when not to trust the output.",
        whereLabel: "Offered within", whereItems: ["Symbiosis", "Amity", "IIM Indore"], needsVerification: true,
      },
      {
        status: "Full specialization", title: "GenAI for Business",
        description: "A standalone specialization on building and running generative-AI products and workflows, aimed at product, strategy and consulting roles.",
        whereLabel: "Launched at", whereItems: ["Amity (late 2025)", "NMIMS (2026)"], needsVerification: true,
      },
      {
        status: "Niche, growing", title: "Sustainability & ESG",
        description: "ESG reporting, sustainable supply chains and climate risk. Still niche, but demand is rising as listed companies have to report on sustainability.",
        whereLabel: "Why now", whereItems: ["SEBI BRSR reporting"], needsVerification: true,
      },
    ],
    askHeading: "Applying for the 2026–27 intake? Ask one question.",
    askBody: "“Is this a full specialization printed on my degree, or an elective inside another one?” The answer changes how recruiters read your CV.",
    askCtaLabel: "We'll check for you",
  },
  faq: {
    heading: "Questions about specializations",
    items: [
      { _id: "default-faq-1", question: "Which MBA specialization has the highest salary?", answer: "At entry level, Business Analytics and IT & Systems usually pay the most, followed by Finance and Digital Marketing. Your past experience moves the number more than the specialization does: a finance MBA with 5 years in banking will out-earn an analytics fresher." },
      { _id: "default-faq-2", question: "Which specialization is best for freshers?", answer: "Marketing, HR, Digital Marketing and Supply Chain have the most entry-level openings. Business Analytics also hires freshers, as long as you are comfortable with numbers and willing to learn tools like SQL and Python." },
      { _id: "default-faq-3", question: "Can I change my specialization after admission?", answer: "Most universities let you choose or change your specialization at the start of the second year (semester 3). Some online programmes lock it at admission. Ask each university before you pay the fee." },
      { _id: "default-faq-4", question: "What is a dual specialization MBA?", answer: "You pick a major and a minor, for example Marketing with Business Analytics. It broadens your options, but recruiters still read your major first. It is most useful when the two fit one role, like Finance and Analytics for FP&A." },
      { _id: "default-faq-5", question: "Are online MBA specializations valued as much as regular ones?", answer: "An online MBA from a UGC-DEB approved university is a valid degree, and the specialization is printed on the marksheet. Employers look more at your skills, projects and experience than at the mode of study." },
      { _id: "default-faq-6", question: "Is a generalist MBA better than specializing?", answer: "If you already know your field, specialize: it sharpens your CV and interviews. If you are unsure, Marketing or a dual specialization keeps the most doors open while you find your direction." },
    ],
  },
  finalCta: {
    heading: "Still not sure? Get one answer.",
    body: "Tell a counsellor where you are today and where you want to be. You'll get one specialization and three programmes that teach it well, free.",
    counsellorNote: "Senior counsellors, ready to call you",
    counsellorNoteNeedsVerification: true,
    primaryCtaLabel: "Get Free Counselling",
    secondaryCtaLabel: "Try the AI Counsellor",
  },
  seo: {
    title: "MBA Specializations Guide 2026: Compare 12 Specializations, Salaries & Careers",
    description: "Compare 12 MBA specializations side by side: salary ranges, hiring demand, typical roles and who each one suits. Find your fit in 2 questions, or talk to a counsellor free.",
  },
};
