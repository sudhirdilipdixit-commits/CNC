import type { AtlasCourseCard, PersonaKey } from "./types";

export const NAV_ITEMS = [
  { href: "/", label: "Home", current: true },
  { href: "/specializations-guide/", label: "Specializations" },
  { href: "#ai-counsellor", label: "AI Counselling" },
  { href: "#programmes", label: "Programs" },
  { href: "/resources/", label: "Resources" },
  { href: "#blog", label: "Blog" },
];

export const PERSONA_META: Record<
  PersonaKey,
  { icon: string; color: string; href: string; mapStart: [number, number] }
> = {
  pro: { icon: "i-briefcase", color: "var(--p-pro)", href: "/landing/top-online-mba-universities/", mapStart: [84, 62] },
  grad: { icon: "i-cap", color: "var(--p-grad)", href: "/landing/top-distance-mba-universities/", mapStart: [566, 70] },
  biz: { icon: "i-store", color: "var(--p-biz)", href: "/landing/distance-mba-executive-iim/", mapStart: [80, 440] },
  unsure: { icon: "i-compass", color: "var(--p-unsure)", href: "#ai-counsellor", mapStart: [70, 232] },
};

export const MAP_ROUTES: Record<PersonaKey, string> = {
  pro: "M84.0 62.0 C95.0 76.7 125.3 127.7 150.0 150.0 C174.7 172.3 202.0 177.3 232.0 196.0 C262.0 214.7 301.7 244.7 330.0 262.0 C358.3 279.3 378.7 287.0 402.0 300.0 C425.3 313.0 445.7 321.0 470.0 340.0 C494.3 359.0 535.0 401.7 548.0 414.0",
  unsure: "M70.0 232.0 C81.7 235.0 113.0 256.0 140.0 250.0 C167.0 244.0 200.3 194.0 232.0 196.0 C263.7 198.0 301.7 244.7 330.0 262.0 C358.3 279.3 378.7 287.0 402.0 300.0 C425.3 313.0 445.7 321.0 470.0 340.0 C494.3 359.0 535.0 401.7 548.0 414.0",
  grad: "M566.0 70.0 C550.0 78.3 509.3 105.0 470.0 120.0 C430.7 135.0 369.7 147.3 330.0 160.0 C290.3 172.7 232.0 179.0 232.0 196.0 C232.0 213.0 301.7 244.7 330.0 262.0 C358.3 279.3 378.7 287.0 402.0 300.0 C425.3 313.0 445.7 321.0 470.0 340.0 C494.3 359.0 535.0 401.7 548.0 414.0",
  biz: "M80.0 440.0 C91.7 430.0 131.7 406.7 150.0 380.0 C168.3 353.3 176.3 310.7 190.0 280.0 C203.7 249.3 208.7 199.0 232.0 196.0 C255.3 193.0 301.7 244.7 330.0 262.0 C358.3 279.3 378.7 287.0 402.0 300.0 C425.3 313.0 445.7 321.0 470.0 340.0 C494.3 359.0 535.0 401.7 548.0 414.0",
};

// Fallback programme cards — shown only when no featuredCourses are picked in Sanity.
export const DEFAULT_COURSES: AtlasCourseCard[] = [
  {
    _id: "default-p1",
    courseName: "Online MBA in Marketing",
    universityName: "Symbiosis Centre for Distance Learning",
    duration: "24 months",
    fees: "₹1.8 L",
    eligibility: "To be confirmed",
    badge: "Premium",
  },
  {
    _id: "default-p2",
    courseName: "Distance MBA in HR",
    universityName: "NMIMS Global Access",
    duration: "24 months",
    fees: "₹1.5 L",
    eligibility: "To be confirmed",
    badge: "Bestseller",
  },
  {
    _id: "default-p3",
    courseName: "Executive MBA",
    universityName: "IIM Indore, 1 Year Executive Online MBA",
    duration: "12 months",
    fees: "₹6.5 L",
    eligibility: "To be confirmed",
    badge: "Executive",
  },
];

// Fallback FAQ — shown only when no FAQ library items are picked in Sanity.
export const DEFAULT_FAQS: { question: string; answer: string }[] = [
  {
    question: "Is an Online MBA legally equivalent to a regular MBA in India?",
    answer:
      "Yes. As per UGC-DEB regulations and the 2022 amendment to the AICTE handbook, Online and Distance Mode degrees from approved institutions hold the same legal standing as regular-mode degrees for employment, further studies, and government job eligibility. The key word is approved. Always confirm the institution's name is on the UGC-DEB list dated within the last 12 months.",
  },
  {
    question: "How much does an Online MBA cost in India in 2026?",
    answer:
      "Total programme fees range from ₹50,000 at entry-level state universities to ₹6.5 lakh at IIMs for executive formats. The mainstream band, where 70% of working professionals enrol, sits between ₹1.5 lakh and ₹2.5 lakh for two-year programmes from Symbiosis, Amity, NMIMS, Manipal, ICFAI, and Welingkar. EMI options through SBI, HDFC Credila, and ICICI typically convert this into 24-month plans of ₹6,000–₹10,000 per month.",
  },
  {
    question: "Do employers in India accept Online and Distance MBAs?",
    answer:
      "The major MNCs and Indian corporates (TCS, Infosys, Reliance, Asian Paints, Mahindra, HDFC) treat Online and Distance MBAs from UGC-DEB approved universities at parity with regular MBAs in their HR policies. Some PSUs and central government recruitments have specific clauses; these are listed in the Specializations Guide.",
  },
  {
    question: "How long does an Online MBA take?",
    answer:
      "Standard Online MBA in India is 24 months. Executive formats from IIMs and similar tier-1 schools run 12 months. Some universities offer 18-month \"accelerated\" formats for candidates with 5+ years of work experience.",
  },
  {
    question: "Can I work full-time and pursue an Online MBA?",
    answer:
      "This is the dominant use case. Over 80% of Online MBA enrolees in India are full-time employed. Programmes are designed around evening live sessions (typically 8–10 pm), weekend classes, and recorded content for catch-up.",
  },
  {
    question: "What's the difference between Online MBA and Distance MBA?",
    answer:
      "Online MBA includes live virtual classroom sessions, real-time interaction with faculty, online assessments, and digital course material. Distance MBA traditionally relies on self-paced study material with periodic contact sessions and physical examinations. In 2026, the line has blurred — most \"distance\" programmes now include online components.",
  },
  {
    question: "Will my degree certificate say \"Online\" or \"Distance\"?",
    answer:
      "By UGC-DEB rules, degrees do not need to label the mode on the certificate. They state the degree (e.g., \"Master of Business Administration\") and the issuing university. Whether your specific programme follows this practice varies — confirm with the institution and on the issued sample certificate before enrolling.",
  },
  {
    question: "How does counselling at CollegeNCourses work?",
    answer:
      "You fill a short form or talk to our AI Counsellor. A senior counsellor (with at least 5 years' experience in higher-education advising, and typically an MBA themselves) calls you back within 30 minutes. The first call is a 30-minute conversation about your situation, options, and questions. No hard sell. If you choose to apply, we help with the paperwork. If you choose not to, we wish you well.",
  },
];

export const BUDGET_ICON_MAP: Record<string, string> = {
  mega: "i-mega",
  trend: "i-trend",
  bank: "i-bank",
  users: "i-users",
  truck: "i-truck",
  laptop: "i-laptop",
  heart: "i-heart",
  award: "i-award",
};
