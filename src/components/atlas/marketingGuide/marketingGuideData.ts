// Hardcoded content for the MBA-in-Marketing specialization detail page.
// Ported from the signed-off Atlas prototype (mba-marketing-atlas-V5). One-off
// for this page only — not a generic per-specialization content model.

export const CHAPTERS = [
  { href: "#brief", label: "In 90 seconds" },
  { href: "#what", label: "What it is" },
  { href: "#fits", label: "Who it fits" },
  { href: "#curriculum", label: "Curriculum" },
  { href: "#careers", label: "Careers" },
  { href: "#salary", label: "Salary" },
  { href: "#top10", label: "Top 10" },
  { href: "#fees", label: "Fees & modes" },
  { href: "#checklist", label: "Before you apply" },
  { href: "#faq", label: "FAQ" },
];

export const KPIS: { value: string; label: string; needsVerification?: boolean; verifyTitle?: string }[] = [
  { value: "₹1.2–25 L", label: "total fees, Distance to Executive" },
  { value: "₹6.5 LPA", label: "median salary, 0–2 years" },
  { value: "₹28 LPA", label: "median salary, 8–15 years", needsVerification: true, verifyTitle: "Medians come from internal alumni survey (412 respondents). Publish method note." },
  { value: "47", label: "UGC-DEB institutions offer it online", needsVerification: true, verifyTitle: "Confirm count against the current UGC-DEB list." },
];

export const TAKEAWAYS: { color: string; html: string; needsVerification?: boolean; verifyTitle?: string }[] = [
  { color: "var(--p-pro)", html: "<b>Pick the mode first.</b> Online suits most working professionals, Distance suits tight budgets and self-starters, Executive (IIM, ISB, XLRI) suits a mid-career reset." },
  { color: "var(--peach)", html: "<b>Fees run ₹1.2 L to ₹25 L.</b> A mainstream Online programme costs about ₹1.8 L over 24 months.", needsVerification: true, verifyTitle: "Median not reconciled with top-10 fees (Online picks range ₹1.4–3.5 L). Confirm method." },
  { color: "var(--p-biz)", html: "<b>Median pay climbs with experience:</b> ₹6.5 LPA at 0–2 years, ₹14 LPA at 3–7, ₹28 LPA at 8–15." },
  { color: "var(--p-grad)", html: "<b>Best fit:</b> sales, marketing or communications people chasing promotion, and engineers or CAs moving into brand or product roles." },
  { color: "var(--p-unsure)", html: "<b>Poor fit:</b> anyone who dislikes consumer psychology or wants purely quantitative work." },
  { color: "var(--yellow)", html: "<b>Our picks by mode:</b> Symbiosis Online, NMIMS Distance, IIM Indore Executive." },
];

export const QUICK_FACTS = [
  { label: "Duration", value: "12–24 months" },
  { label: "Approvals to check", value: "UGC-DEB · AICTE · NAAC" },
  { label: "Entry salary", value: "₹4.5–8 LPA" },
  { label: "Mid-career salary", value: "₹18–35 LPA" },
  { label: "Study load", value: "12–15 hrs / week" },
];

export const SECTORS = [
  { color: "var(--p-pro)", icon: "i-store", label: "FMCG", value: "e.g. HUL, ITC, Nestlé" },
  { color: "var(--p-grad)", icon: "i-laptop", label: "Tech", value: "e.g. Amazon, Flipkart, Meta" },
  { color: "var(--p-biz)", icon: "i-trend", label: "D2C", value: "e.g. Nykaa, boAt, Sugar" },
];

export const MIX = [
  { color: "var(--p-grad)", pct: 60 },
  { color: "var(--p-biz)", pct: 25 },
  { color: "var(--p-pro)", pct: 15 },
];

export const MIX_KEY = [
  { color: "var(--p-grad)", title: "Analytics", body: "Research, dashboards, GA4, attribution, pricing tests" },
  { color: "var(--p-biz)", title: "Strategy", body: "Positioning, segments, channel and launch plans" },
  { color: "var(--p-pro)", title: "Creative", body: "Briefing agencies, judging campaigns, storytelling" },
];

export const ISNT = [
  { tag: "It is", title: "The upstream discipline", body: "Who the customer is, what they will pay, and why they choose you. Every other commercial function works from these answers.", dark: true },
  { tag: "It isn't", title: "A Digital Marketing MBA", body: "Digital is one module inside marketing. Pick a Digital Marketing MBA only if you are sure you want channel and performance roles." },
  { tag: "It isn't", title: "A Sales MBA", body: "Marketing sits upstream of sales: it shapes the offer, sales closes it. Sales-only roles rarely need the full specialization." },
];

export const PERSONAS = [
  {
    letter: "A", color: "var(--p-pro)", icon: "i-briefcase", title: "The working professional",
    body: "3–12 years in sales, marketing or communications, and stuck one level below where you want to be. The MBA formalises what you already do and adds the strategy layer promotion panels look for.",
    modes: [{ label: "Online", cls: "on" }, { label: "Distance", cls: "di" }],
  },
  {
    letter: "B", color: "var(--p-grad)", icon: "i-laptop", title: "The domain switcher",
    body: "An engineer, CA or doctor who wants brand, product or growth roles. Your technical background is an advantage in product marketing, but you need live classes and a network to make the jump.",
    modes: [{ label: "Online", cls: "on" }, { label: "Executive", cls: "ex" }],
  },
  {
    letter: "C", color: "var(--p-biz)", icon: "i-store", title: "The entrepreneur or next-gen",
    body: "You run a business, or will soon take over the family one. You need frameworks for pricing, distribution and brand you can apply on Monday, around a schedule nobody else controls.",
    modes: [{ label: "Distance", cls: "di" }, { label: "Online", cls: "on" }],
  },
];

export const DETOUR_LINKS = [
  { body: "You want purely analytical or technical work", label: "Look at Business Analytics or IT", href: "/specializations-guide/business-analytics/" },
  { body: "Your goal is CFO, treasury or equity research", label: "Look at Finance or Banking", href: "/specializations-guide/finance/" },
  { body: "You want CHRO, talent or L&D roles", label: "Look at Human Resources", href: "/specializations-guide/hr/" },
  { body: "Consumer psychology and creative reviews bore you", label: "Look at Operations", href: "/specializations-guide/operations/" },
];

export const SEMESTERS = [
  { color: "var(--p-grad)", title: "Foundations", items: ["Principles of management", "Managerial economics", "Financial accounting", "Business statistics", "Marketing management", "Organisational behaviour"] },
  { color: "var(--p-biz)", title: "Core marketing", items: ["Consumer behaviour", "Brand management", "Sales & distribution", "Marketing research", "Services marketing", "Business communication"] },
  { color: "var(--p-unsure)", title: "Specialization depth", items: ["Integrated marketing communications", "Digital marketing", "Retail management", "B2B marketing", "Product & innovation", "Marketing analytics (Excel, GA4)"] },
  { color: "var(--yellow)", title: "Capstone", isNew: true, items: ["AI for marketers", "Retail media & connected TV", "Marketing automation & CRM", "Purpose-led marketing", "Capstone project"], newItemCount: 4 },
];

export const AI_NOTE_SCHOOLS = ["Symbiosis", "NMIMS", "Amity", "Manipal", "Jain", "OP Jindal"];

export const ROLES = [
  { icon: "i-award", color: "var(--p-pro)", title: "Brand management", body: "Own a brand's P&L, positioning and launches. The classic FMCG track, with structured rotations.", who: "HUL, ITC, Nestlé, Marico" },
  { icon: "i-spark", hot: true, title: "Product marketing", body: "Translate product into market: pricing, launch, messaging, sales enablement. Strong fit for engineers.", hotLabel: "Fastest-growing in 2026–27", who: "Amazon, Flipkart, Salesforce, Zoho" },
  { icon: "i-trend", color: "var(--p-biz)", title: "Digital & growth", body: "Acquisition, retention, performance channels and experiments. Moves fast and is measured weekly.", who: "D2C brands, fintech, consumer tech" },
  { icon: "i-handshake", color: "var(--peach)", title: "Sales & business development", body: "Key accounts, channel partners and regional P&L. The quickest route to leadership for strong closers.", who: "across every sector", whoNoAt: true },
  { icon: "i-search", color: "var(--p-grad)", title: "Research & analytics", body: "Consumer insight, market sizing, brand tracking and marketing-mix models.", who: "Nielsen, Kantar, Ipsos" },
  { icon: "i-compass", color: "var(--p-unsure)", title: "Marketing consulting", body: "Go-to-market, pricing and growth strategy for clients. Highly selective, usually Executive-MBA territory.", who: "Bain, BCG, McKinsey, Kearney" },
];

// ---- Salary: log-scale chart data (LPA) ----------------------------------
export const SAL_LEVELS = ["0–2 yrs", "3–7 yrs", "8–15 yrs", "15+ yrs", "CMO track"];
export const SAL_LEVEL_SUB = ["Entry", "Manager", "Senior manager", "Head / director", "Top 5%"];
export const SAL_MODE_NAMES = ["Online / Distance", "Executive, Tier 1", "Executive, Tier 2"];
export const SAL_MODE_COLORS = ["var(--l-online)", "var(--l-exec)", "#c7ead5"];
// index 0 = Online/Distance, 1 = Executive Tier 1, 2 = Executive Tier 2
export const SAL: (readonly [number, number | null])[][] = [
  [[4.5, 8], [9, 16], [18, 35], [35, 60], [50, null]],
  [[8, 14], [18, 30], [35, 60], [60, 120], [100, null]],
  [[6, 10], [12, 20], [22, 40], [40, 75], [60, null]],
];
export const SAL_NOTES = [
  { value: "₹6.5 LPA", label: "Median for freshers, all modes" },
  { value: "₹14 LPA", label: "Median at 3–7 years" },
  { value: "₹28 LPA", label: "Median at 8–15 years" },
];

// ---- Top 10 programmes ----------------------------------------------------
export type ProgMode = "online" | "distance" | "exec";
export interface Programme {
  rank: number;
  name: string;
  university: string;
  mode: ProgMode;
  duration: string;
  feeLakh: number;
  tags: string[];
  strength: string;
}
export const MODE_LABEL: Record<ProgMode, { label: string; cls: string }> = {
  online: { label: "Online", cls: "on" },
  distance: { label: "Distance", cls: "di" },
  exec: { label: "Executive", cls: "ex" },
};
export const TOP10: Programme[] = [
  { rank: 1, name: "Symbiosis (SCOL)", university: "Symbiosis Centre for Online Learning", mode: "online", duration: "24 months", feeLakh: 2.5, tags: ["brand", "fmcg"], strength: "Strongest brand in Online; most-enrolled Marketing programme with us" },
  { rank: 2, name: "NMIMS Global Access", university: "NMIMS", mode: "distance", duration: "24 months", feeLakh: 1.75, tags: ["brand", "fmcg", "sales"], strength: "Best-known Distance name; strong with FMCG recruiters" },
  { rank: 3, name: "Manipal (MAHE)", university: "Manipal Academy of Higher Education", mode: "online", duration: "24 months", feeLakh: 1.6, tags: ["brand"], strength: "Good value; polished learning platform" },
  { rank: 4, name: "IIM Indore Executive", university: "Indian Institute of Management Indore", mode: "exec", duration: "12 months", feeLakh: 22, tags: ["brand", "product", "fmcg"], strength: "Tier-1 network for leadership and consulting moves" },
  { rank: 5, name: "Amity Online", university: "Amity University", mode: "online", duration: "24 months", feeLakh: 1.99, tags: ["digital"], strength: "Wide elective choice, frequent intakes" },
  { rank: 6, name: "OP Jindal (JGBS)", university: "Jindal Global Business School", mode: "online", duration: "24 months", feeLakh: 3.5, tags: ["product"], strength: "AACSB accredited; global faculty" },
  { rank: 7, name: "ICFAI Distance", university: "ICFAI University", mode: "distance", duration: "24 months", feeLakh: 1.2, tags: ["sales"], strength: "Lowest fee on this list; self-driven learners only" },
  { rank: 8, name: "Jain Online", university: "Jain (Deemed-to-be University)", mode: "online", duration: "24 months", feeLakh: 1.5, tags: ["digital", "product"], strength: "NAAC A++; strong digital and analytics modules" },
  { rank: 9, name: "IIM Kozhikode EPGP", university: "Indian Institute of Management Kozhikode", mode: "exec", duration: "24 months", feeLakh: 15, tags: ["brand", "product"], strength: "Tier-1 brand at a lower fee than IIM Indore" },
  { rank: 10, name: "Chandigarh University Online", university: "Chandigarh University", mode: "online", duration: "24 months", feeLakh: 1.4, tags: ["sales", "digital"], strength: "Low fee with live classes" },
];

// ---- Fees & modes ----------------------------------------------------------
export const MODE_CARDS = [
  {
    key: "distance", title: "Distance", roundel: "D", color: "var(--l-distance)", tint: "var(--t-distance)",
    price: "₹1.2–2 L", priceNote: "total programme fee",
    rows: [["Format", "Self-paced material, exams at centres"], ["Placement", "Minimal"], ["Paying", "Third-party EMI"], ["Best for", "Tight budgets, disciplined self-learners"]],
  },
  {
    key: "online", title: "Online", roundel: "O", color: "var(--l-online)", tint: "var(--t-online)",
    price: "₹1.5–3.5 L", priceNote: "total programme fee",
    rows: [["Format", "Live evening and weekend classes"], ["Placement", "Better, varies by university"], ["Paying", "University instalments"], ["Best for", "Most working professionals"]],
  },
  {
    key: "exec", title: "Executive", roundel: "E", color: "var(--l-exec)", tint: "var(--t-exec)",
    price: "₹8–25 L", priceNote: "total programme fee", needsVerification: true, verifyTitle: "Old page also says ₹15–25 L in takeaways. Confirm one range.",
    rows: [["Format", "In-person or intensive online"], ["Placement", "Strong at Tier 1"], ["Paying", "Education loans, 9.5–12.5%"], ["Best for", "8+ years, mid-career reset"]],
  },
];

export const DECIDE_ROWS: { situation: string; modes: { label: string; cls: string }[]; between?: string; prefix?: string }[] = [
  { situation: "Working, and want a promotion", modes: [{ label: "Distance", cls: "di" }, { label: "Online", cls: "on" }], between: "or" },
  { situation: "Switching industry or function", modes: [{ label: "Online", cls: "on" }, { label: "Executive", cls: "ex" }], between: "or" },
  { situation: "Mid-career reset, 8+ years", modes: [{ label: "Executive", cls: "ex" }] },
  { situation: "Running your own business", modes: [{ label: "Distance", cls: "di" }, { label: "Online", cls: "on" }], between: "or" },
  { situation: "0–2 years of experience", modes: [{ label: "Online", cls: "on" }], prefix: "Wait a year, or" },
];

// ---- FAQ --------------------------------------------------------------
export const FAQ_ITEMS = [
  { q: "Is an Online MBA in Marketing valid in India?", html: "Yes, if the university and the programme appear on the UGC-DEB approved list for the year you enrol. Approval is granted per programme and per academic year, so check the current list before you pay. Some government and PSU roles set their own rules." },
  { q: "Should I choose Online, Distance or Executive?", html: `Online for most working professionals, Distance if budget is the main constraint and you study well alone, Executive if you have 8+ years and want a reset with a strong network. The <a class="text-link" href="#fees">fees and modes</a> chapter has a situation-by-situation answer.` },
  { q: "How much does a Marketing MBA cost in total?", html: "From about ₹1.2 lakh for a Distance programme to ₹25 lakh for a Tier-1 Executive MBA. Mainstream Online programmes cost ₹1.5–3.5 lakh. Add exam, convocation and any campus-visit costs to your budget." },
  { q: "What salary can I expect after it?", html: `It depends mostly on your experience, not the degree alone. Medians in our data are ₹6.5 LPA for 0–2 years, ₹14 LPA for 3–7 years and ₹28 LPA for 8–15 years. See the <a class="text-link" href="#salary">salary chapter</a> for ranges by mode.` },
  { q: "Marketing MBA or Digital Marketing MBA?", html: "Marketing is broader and keeps brand, product, research and sales leadership open. Digital Marketing is a narrower subset focused on channels and performance. If you are not sure, choose Marketing and take digital electives." },
  { q: "Can I do it without a marketing background?", html: "Yes. Around 40% of recent enrolments at Symbiosis, NMIMS and Amity came from non-marketing backgrounds. Engineers and CAs often do well in product marketing and analytics roles.", needsVerification: true, verifyTitle: "Internal enquiry data; confirm before launch." },
  { q: "Will AI replace marketing jobs?", html: "AI is taking over routine production work such as first drafts, reporting and ad variations. Roles that set strategy, judge customers and own outcomes are becoming more valuable. That is why the better programmes now teach AI for Marketers and marketing automation in the final semester." },
  { q: "Can I get an education loan for it?", html: "For Executive MBAs, yes: banks and NBFCs typically charge 9.5–12.5% interest. Online and Distance programmes are usually paid through university instalments or no-cost EMI partners instead.", needsVerification: true, verifyTitle: "Interest range needs a dated source." },
];

export const ABOUT_GUIDE = [
  { label: "Written by", value: "CollegeNCourses editorial team, writing since 2020" },
  { label: "Reviewed by", value: "Senior counsellor, 3,000+ students advised since 2016", needsVerification: true, verifyTitle: "Add reviewer name and photo for E-E-A-T." },
  { label: "Approved by", value: "Nikhita Pradeep Deshmukh, Founder" },
  { label: "Sources", value: "UGC, UGC-DEB, AICTE, NAAC, AmbitionBox, Naukri, LinkedIn, alumni survey (412)" },
  { label: "Last verified", value: "15 Dec 2025" },
];

export const DEEP_LINKS = [
  { color: "var(--p-pro)", icon: "i-mega", kicker: "Guide", label: "Digital Marketing MBA", href: "/specializations-guide/digital-marketing/" },
  { color: "var(--p-grad)", icon: "i-compass", kicker: "Blog", label: "How to choose a specialization", href: "/blog/how-to-choose-mba-specialization/" },
  { color: "var(--peach)", icon: "i-bank", kicker: "Resource", label: "MBA fee guide 2026–27", href: "/resources/mba-fees/" },
  { color: "var(--p-biz)", icon: "i-trend", kicker: "Report", label: "MBA salary report", href: "/resources/mba-salary-report/" },
  { color: "var(--p-unsure)", icon: "i-bank", kicker: "Compare", label: "MBA in Finance", href: "/specializations-guide/finance/" },
  { color: "var(--p-grad)", icon: "i-search", kicker: "Compare", label: "MBA in Business Analytics", href: "/specializations-guide/business-analytics/" },
];

// ---- Fit check (hero) ------------------------------------------------------
export const FIT_BG_OPTIONS = [
  { label: "Sales or marketing", value: "mkt", icon: "i-mega" },
  { label: "Engineer, CA or other field", value: "switch", icon: "i-laptop" },
  { label: "Entrepreneur or family business", value: "founder", icon: "i-store" },
  { label: "Fresh graduate", value: "fresh", icon: "i-cap" },
];
export const FIT_EXP_OPTIONS = [
  { label: "0–2", value: "0" },
  { label: "3–7", value: "1" },
  { label: "8 +", value: "2" },
];
export const FIT_BUD_OPTIONS = [
  { label: "Under ₹2 L", value: "lo" },
  { label: "₹2–6 L", value: "mid" },
  { label: "₹6 L +", value: "hi" },
];

export interface FitRoute {
  name: string;
  c: string;
  t: string;
  fee: string;
  salIdx: 0 | 1 | 2;
}
export const FIT_ROUTES: Record<string, FitRoute> = {
  online: { name: "Online MBA, Marketing", c: "var(--l-online)", t: "var(--t-online)", fee: "₹1.5–3.5 L", salIdx: 0 },
  distance: { name: "Distance MBA, Marketing", c: "var(--l-distance)", t: "var(--t-distance)", fee: "₹1.2–2 L", salIdx: 0 },
  exec1: { name: "Executive MBA (Tier 1)", c: "var(--l-exec)", t: "var(--t-exec)", fee: "₹15–25 L", salIdx: 1 },
  exec2: { name: "Executive MBA", c: "var(--l-exec)", t: "var(--t-exec)", fee: "₹8–15 L", salIdx: 2 },
};

// ---- Five questions -> 3 curated universities ------------------------------
export interface QuizQuestion {
  key: "role" | "path" | "employer" | "time" | "budget";
  q: string;
  hint: string;
  needsVerification?: boolean;
  verifyTitle?: string;
  options: { label: string; value: string }[];
}
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    key: "role", q: "What role do you want two years after you finish?",
    hint: "A clear target decides your electives, your capstone and the right university.",
    options: [
      { label: "Brand manager (FMCG)", value: "brand" },
      { label: "Product marketing (tech)", value: "product" },
      { label: "Digital and growth", value: "digital" },
      { label: "Sales leadership", value: "sales" },
      { label: "Not sure yet", value: "unsure" },
    ],
  },
  {
    key: "path", q: "Are you moving up, or switching completely?",
    hint: "Moving up suits Distance or Online. A full switch needs live classes, projects and a network.",
    options: [
      { label: "Moving up in my field", value: "up" },
      { label: "Switching industry or function", value: "switch" },
      { label: "Growing my own or family business", value: "biz" },
    ],
  },
  {
    key: "employer", q: "Does your employer recognise Online and Distance MBAs?",
    hint: "It matters most for internal promotions and PSU roles.",
    options: [
      { label: "Yes, HR has confirmed", value: "yes" },
      { label: "Only a regular or Executive MBA counts", value: "exec" },
      { label: "Not checked yet", value: "unsure" },
      { label: "Self-employed, not relevant", value: "na" },
    ],
  },
  {
    key: "time", q: "How many hours a week can you give, for two years?",
    hint: "Around 30–40% of students don't finish, so be honest here.",
    needsVerification: true, verifyTitle: "Dropout rate needs a source.",
    options: [
      { label: "Under 8 hours", value: "lt8" },
      { label: "8–12 hours", value: "mid" },
      { label: "12–15 hours or more", value: "hi" },
    ],
  },
  {
    key: "budget", q: "What is your hard ceiling on total cost?",
    hint: "Include exam and convocation fees. Decide it now so a sales call can't move it.",
    options: [
      { label: "Under ₹2 L", value: "2" },
      { label: "₹2–4 L", value: "4" },
      { label: "₹4–15 L", value: "15" },
      { label: "₹15 L or more", value: "99" },
    ],
  },
];

export const ROLE_WHY: Record<string, string> = {
  brand: "Strong FMCG recruiter links for brand roles",
  product: "Good fit for product marketing in tech",
  digital: "Strong digital and analytics modules",
  sales: "Well regarded by sales and distribution employers",
};
