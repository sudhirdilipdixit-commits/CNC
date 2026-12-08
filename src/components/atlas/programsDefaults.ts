import type { ModeKey, ProgramsPageData, StudyMode } from "./programsTypes";

// Fallback content matching the signed-off prototype verbatim, shown whenever
// the corresponding Sanity content hasn't been filled in yet (same spirit as
// ../defaults.ts for the homepage).

export const DEFAULT_STUDY_MODES: StudyMode[] = [
  {
    _id: "default-online",
    modeKey: "online",
    name: "Online MBA",
    code: "O",
    href: "/online-mba/",
    order: 1,
    feeMin: 100000,
    feeMax: 650000,
    feeNeedsVerification: true,
    durationMinMonths: 24,
    durationMaxMonths: 24,
    campusText: "Not needed. Live classes online",
    compareCampusText: "None",
    bestForShort: "For working professionals who can't take a break.",
    bestForCompare: "Working professionals",
    approvalBody: "UGC-DEB",
    howYouLearnTitle: "Live online classes",
    howYouLearnDetail: "plus recordings",
    workWhileStudyingLabel: "Yes",
    workExperienceNeededLabel: "Not required",
    workExperienceNeededStatus: "none",
  },
  {
    _id: "default-distance",
    modeKey: "distance",
    name: "Distance MBA",
    code: "D",
    href: "/distance-mba/",
    order: 2,
    feeMin: 50000,
    feeMax: 300000,
    feeNeedsVerification: true,
    durationMinMonths: 24,
    durationMaxMonths: 36,
    campusText: "Exam centres only",
    compareCampusText: "Exam centres only",
    bestForShort: "For cost-conscious, self-paced learners.",
    bestForCompare: "Cost-conscious, self-paced learners",
    approvalBody: "UGC-DEB",
    howYouLearnTitle: "Self-paced",
    howYouLearnDetail: "study material, your timetable",
    workWhileStudyingLabel: "Yes",
    workExperienceNeededLabel: "Not required",
    workExperienceNeededStatus: "none",
  },
  {
    _id: "default-exec",
    modeKey: "exec",
    name: "Executive MBA",
    code: "E",
    href: "/executive-mba/",
    order: 3,
    feeMin: 300000,
    feeMax: 1500000,
    feeNeedsVerification: true,
    durationMinMonths: 12,
    durationMaxMonths: 18,
    campusText: "Weekend sessions",
    compareCampusText: "Weekend sessions",
    bestForShort: "For professionals with 3+ years' experience.",
    bestForCompare: "Mid-career managers moving up",
    approvalBody: "AICTE / UGC",
    howYouLearnTitle: "Cohort-based",
    howYouLearnDetail: "intensive weekend sessions",
    workWhileStudyingLabel: "Yes, built for it",
    workExperienceNeededLabel: "Usually 3+ years",
    workExperienceNeededStatus: "partial",
  },
];

// Icon per mode — fixed in code, same convention as the homepage's persona
// icons (see Hero.tsx / defaults.ts PERSONA_META): identity-linked visuals
// aren't content editors should need to change.
export const MODE_ICON: Record<ModeKey, string> = {
  online: "i-monitor",
  distance: "i-book",
  exec: "i-briefcase",
};

export const MODE_NAME: Record<ModeKey, string> = {
  online: "Online",
  distance: "Distance",
  exec: "Executive",
};

// Persona x budget route-planner matrix: [recommended mode, also-consider mode, why-text].
// A decision tree, not CMS content — the figures it quotes come from DEFAULT_STUDY_MODES
// / the fetched studyMode docs at render time, not from this table.
export type Who = "work" | "lead" | "fresh";
export type Budget = "lo" | "mid" | "hi";

export const PLAN: Record<Who, Record<Budget, [ModeKey, ModeKey, string]>> = {
  work: {
    lo: ["distance", "online", "The lowest-cost approved route. Study at your own pace and only travel for exams."],
    mid: ["online", "distance", "Live evening and weekend classes, so you keep your job and your salary."],
    hi: ["online", "exec", "You can afford the top online programmes. With 3+ years in, compare executive formats too."],
  },
  lead: {
    lo: ["online", "distance", "Executive MBAs usually start around ₹3 lakh. An online MBA gets you the degree within budget."],
    mid: ["exec", "online", "Built for experienced professionals: shorter, intensive, with weekend sessions."],
    hi: ["exec", "online", "Your budget opens up the strongest executive programmes, many with campus immersions."],
  },
  fresh: {
    lo: ["distance", "online", "Any graduate can join. Start your first job and study at your own pace, with exams at a centre near you."],
    mid: ["online", "distance", "Any graduate can join. Live online classes fit around a first job, so you earn experience and a degree together."],
    hi: ["online", "distance", "Any graduate can join. Pick a top online MBA and build work experience alongside it."],
  },
};

export const WHO_OPTIONS: { value: Who; label: string; icon: string }[] = [
  { value: "work", label: "Working full-time", icon: "i-briefcase" },
  { value: "lead", label: "3+ years experience", icon: "i-award" },
  { value: "fresh", label: "Fresh graduate", icon: "i-cap" },
];

export const BUDGET_OPTIONS: { value: Budget; label: string }[] = [
  { value: "lo", label: "Under ₹2 L" },
  { value: "mid", label: "₹2–6 L" },
  { value: "hi", label: "₹6 L +" },
];

export const DEFAULT_PROGRAMS_PAGE: ProgramsPageData = {
  hero: {
    headingPlain: "One MBA.",
    headingLined: "Three routes.",
    subheadline:
      "Compare online, distance and executive MBA programmes from accredited universities across India. Fees start around ₹50,000, and UGC-DEB approved online and distance degrees hold the same legal standing as a full-time MBA.",
    stats: [
      { text: "3,200+ students guided since 2023", needsVerification: true },
      { text: "150+ UGC-DEB approved universities", needsVerification: true },
      { text: "Any Graduate", needsVerification: false },
    ],
  },
  routes: {
    heading: "Three ways to study management in India",
    subheading:
      "Every route ends in a management degree. They differ in how you learn, what you pay, and whether you keep working while you study.",
    feeCaption: "Total programme fees, indicative for 2026–27.",
    feeCaptionNeedsVerification: true,
  },
  costs: {
    heading: "What each route costs, and how long it takes",
    subheading: "Move the slider to your total budget. You'll see which routes have programmes within it.",
    sliderMin: 50000,
    sliderMax: 1500000,
    sliderStep: 50000,
    sliderDefault: 300000,
    notes: [
      { label: "Total, not yearly", body: "Every figure is the whole programme fee. Exam and registration charges can add a little on top.", needsVerification: false },
      { label: "EMI is common", body: "Most universities on our platform offer no-cost or low-cost EMI.", needsVerification: true },
      { label: "Lowest isn't always best", body: "Check approval and the year it's valid for before comparing price.", needsVerification: false },
    ],
  },
  compare: {
    heading: "Online vs Distance vs Executive MBA",
    subheading: "The things that actually decide it. Pick a route to highlight its column.",
    note: "Ranges vary by university and change each intake.",
  },
  situations: {
    heading: "Which programme is right for your situation?",
    items: [
      { prefix: "If you're", question: "Working full-time and can't take a break", recommendedModeKeys: ["online", "distance"] },
      { prefix: "If you have", question: "3+ years of experience and want to lead", recommendedModeKeys: ["exec"] },
      { prefix: "If you're", question: "A fresh graduate who wants to start earning while you study", recommendedModeKeys: ["online", "distance"] },
      { prefix: "If", question: "Budget is your main constraint", recommendedModeKeys: ["distance"] },
    ],
  },
  universities: {
    heading: "Accredited universities on our comparison platform",
    cities: [
      { name: "Phagwara", region: "Punjab", x: 150, y: 90, side: "l", universities: [
        { name: "Lovely Professional University", shortName: "LPU Online", modeKeys: ["online", "distance"] },
      ] },
      { name: "Chandigarh", region: "Punjab (Mohali)", x: 270, y: 90, side: "t", universities: [
        { name: "Chandigarh University", shortName: "CU Online", modeKeys: ["online"] },
      ] },
      { name: "Delhi NCR", region: "Noida and Ghaziabad, Uttar Pradesh", x: 370, y: 190, side: "r", universities: [
        { name: "Amity University Online", shortName: "Noida", modeKeys: ["online"] },
        { name: "IMT Centre for Distance Learning", shortName: "Ghaziabad", modeKeys: ["distance"], flag: "Location not stated on live page" },
      ] },
      { name: "Mumbai", region: "Maharashtra", x: 110, y: 370, side: "b", universities: [
        { name: "NMIMS Global Access", shortName: "NMIMS CDOE", modeKeys: ["online", "distance"] },
        { name: "Welingkar Institute", shortName: "WeSchool", modeKeys: ["distance"] },
      ] },
      { name: "Pune", region: "Maharashtra · our home city", x: 200, y: 420, side: "b", universities: [
        { name: "Symbiosis Centre for Distance Learning", shortName: "SCDL", modeKeys: ["distance", "online"] },
      ] },
      { name: "Hyderabad", region: "Telangana", x: 370, y: 420, side: "r", universities: [
        { name: "ICFAI University", shortName: "ICFAI", modeKeys: ["online", "distance"] },
      ] },
      { name: "Bengaluru", region: "Karnataka", x: 330, y: 520, side: "b", universities: [
        { name: "Jain University", shortName: "JGI, Jain Online", modeKeys: ["online"] },
      ] },
      { name: "Manipal", region: "Karnataka", x: 190, y: 520, side: "b", universities: [
        { name: "Manipal Academy of Higher Education", shortName: "MAHE, Online Manipal", modeKeys: ["online"] },
      ] },
    ],
  },
  verify: {
    heading: "Check the approval yourself before you pay",
    body: "It takes two minutes. We do it for every university we list, and you should too.",
    steps: [
      { title: "Open the UGC-DEB website", body: "Go to the official Distance Education Bureau site and find the list of recognised institutions." },
      { title: "Pick the right academic year", body: "Lists are published per year. Choose the session you'll be admitted in, for example 2026–27." },
      { title: "Match all three: university, programme, mode", body: "Find the university, then check that the exact programme (MBA) and mode (online or distance) are listed." },
    ],
    redFlags: [
      "The programme isn't on the list for the year you're joining.",
      "Someone offers a degree with no exams or a \"guaranteed pass\".",
      "You're asked to pay before you see the full fee structure in writing.",
    ],
  },
  faq: {
    heading: "Questions about our MBA programs",
    items: [
      {
        _id: "default-faq-1",
        question: "What's the difference between online, distance and executive MBA?",
        answer:
          "An online MBA has live virtual classes, online assessments and digital material, and usually runs 24 months. A distance MBA is mostly self-paced study material with exams at centres, often the lowest-cost route. An executive MBA is a shorter, more intensive programme (12–18 months) for people with several years of work experience, with weekend or periodic campus sessions.",
      },
      {
        _id: "default-faq-2",
        question: "Are MBAs from private universities recognised by employers?",
        answer:
          "Degrees from UGC-recognised universities are valid for employment and further study, and that includes online and distance degrees from programmes on the UGC-DEB list. Most private employers accept them. Some government jobs and PSUs set their own rules, so read the recruitment notice for any role you're targeting.",
      },
      {
        _id: "default-faq-3",
        question: "What's the best programme for working professionals in 2026?",
        answer:
          "For most working professionals, an online MBA is the best balance of flexibility, cost and live teaching. With 3+ years' experience and a goal of moving into leadership, an executive MBA is worth comparing. If budget is tight, a distance MBA gets you the same approved degree for less.",
      },
      {
        _id: "default-faq-4",
        question: "Do I need to attend campus for an online or distance MBA?",
        answer:
          "For an online MBA, no. Classes and, at most universities, exams are online. For a distance MBA, you usually only travel to an exam centre. Some programmes include optional campus immersions.",
      },
      {
        _id: "default-faq-5",
        question: "What is UGC-DEB approval and why does it matter?",
        answer:
          "UGC-DEB (University Grants Commission, Distance Education Bureau) approves online and distance programmes. Without it, an online or distance degree may not be valid for jobs or further study. Approval is given per programme and per academic year, so always check the current list.",
      },
      {
        _id: "default-faq-6",
        question: "How much does an MBA cost at a private university in 2026?",
        answer:
          "Total programme fees range from about ₹50,000 for a distance MBA to around ₹15 lakh for an executive MBA. Online MBAs typically cost ₹1–6.5 lakh. Most universities offer EMI options.",
      },
    ],
  },
  finalCta: {
    heading: "Ready to pick your route?",
    subheading: "Get a free, personalised shortlist of management programmes in India. It takes 2 minutes.",
    ctaLabel: "Get Free Guidance",
  },
  seo: {
    title: "MBA Programs 2026-27: Compare Online, Distance & Executive MBA",
    description:
      "Compare Online, Distance and Executive MBA programs in India for 2026-27. Fees from ₹50,000, UGC-DEB approved private universities, side-by-side comparison and free guidance.",
  },
};
