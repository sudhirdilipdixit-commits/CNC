// Pure logic ported from the signed-off Atlas prototype for the MBA in
// Marketing detail page: fit-check routing, the log-scale salary chart, and
// the five-question university curator.
import { FIT_ROUTES, ROLE_WHY, SAL, TOP10, type Programme } from "./marketingGuideData";

export function lpa(v: number): string {
  return v >= 100 ? `₹${(v / 100).toFixed(v % 100 ? 1 : 0)} Cr` : `₹${v}`;
}

export function band(range: readonly [number, number | null]): string {
  const [lo, hi] = range;
  if (hi == null) return lpa(lo) + (lo >= 100 ? "+" : " LPA+");
  return `${lpa(lo)}–${hi >= 100 ? lpa(hi) : `${hi} LPA`}`;
}

// ---- Salary chart: log scale from ₹3 L to ₹1.5 Cr --------------------------
export const SAL_MIN = 3;
export const SAL_MAX = 150;
export const SAL_TICKS = [4, 8, 15, 30, 60, 120];

export function salaryX(v: number): number {
  return ((Math.log(v) - Math.log(SAL_MIN)) / (Math.log(SAL_MAX) - Math.log(SAL_MIN))) * 100;
}

// ---- Fit check --------------------------------------------------------------
export interface FitAnswers {
  bg: "mkt" | "switch" | "founder" | "fresh";
  exp: 0 | 1 | 2;
  bud: "lo" | "mid" | "hi";
}
export interface FitDecision {
  routeKey: keyof typeof FIT_ROUTES;
  fit: 2 | 3;
  why: string;
  picks: string[];
}

export function decideFit(f: FitAnswers): FitDecision {
  if (f.bg === "fresh" || f.exp === 0) {
    return {
      routeKey: "online", fit: 2,
      why: "Marketing pays off most once you have some work behind you. If you can, work a year or two first. If you want to start now, pick Online for live classes and placement help.",
      picks: ["Manipal Online · ₹1.6 L", "Jain Online · ₹1.5 L"],
    };
  }
  if (f.bud === "hi" && f.exp === 2) {
    return {
      routeKey: "exec1", fit: 3,
      why: "With 8+ years and the budget for it, a Tier-1 Executive MBA gives you the network and the brand to move into leadership or consulting.",
      picks: ["IIM Indore Executive · ₹22 L", "IIM Kozhikode EPGP · ₹15 L"],
    };
  }
  if (f.bud === "hi" && f.bg === "switch") {
    return {
      routeKey: "exec2", fit: 3,
      why: "A full switch needs a cohort, projects and a placement team. An Executive programme gives you all three in 12–18 months.",
      picks: ["IIM Kozhikode EPGP · ₹15 L", "OP Jindal Online · ₹3.5 L"],
    };
  }
  if (f.bud === "lo" && f.bg !== "switch") {
    return {
      routeKey: "distance", fit: f.bg === "founder" ? 3 : 2,
      why: f.bg === "founder"
        ? "You need frameworks you can apply straight away, at your own pace. Distance fits around a business, and the fee stays low."
        : "Distance keeps the fee under ₹2 L. You will need discipline, as there are no live classes and little placement help. Stretch to Online if you can.",
      picks: ["NMIMS Distance · ₹1.75 L", "ICFAI Distance · ₹1.2 L"],
    };
  }
  if (f.bg === "switch") {
    const lowBudget = f.bud === "lo";
    return {
      routeKey: "online", fit: lowBudget ? 2 : 3,
      why: "Live classes, projects and a peer group make the switch credible. Your technical background is a head start in product marketing.",
      picks: lowBudget ? ["Chandigarh Univ. Online · ₹1.4 L", "Jain Online · ₹1.5 L"] : ["Symbiosis Online · ₹2.5 L", "OP Jindal Online · ₹3.5 L"],
    };
  }
  if (f.bg === "founder") {
    return {
      routeKey: "online", fit: 3,
      why: "Live weekend classes give you structure and a network of peers without stepping away from the business.",
      picks: ["Symbiosis Online · ₹2.5 L", "Manipal Online · ₹1.6 L"],
    };
  }
  return {
    routeKey: "online", fit: 3,
    why: "You already speak the language. Live online classes add strategy and analytics without leaving your job, which is what promotion panels look for.",
    picks: ["Symbiosis Online · ₹2.5 L", "OP Jindal Online · ₹3.5 L"],
  };
}

export function fitSalaryBand(f: FitAnswers): string {
  const route = FIT_ROUTES[decideFit(f).routeKey];
  const level = Math.min(f.exp, 2);
  return band(SAL[route.salIdx][level]);
}

// ---- Five questions -> 3 curated universities -------------------------------
export interface QuizAnswers {
  role?: string;
  path?: string;
  employer?: string;
  time?: string;
  budget?: string;
}
export interface CuratedProgramme {
  programme: Programme;
  score: number;
  why: string[];
  overBudget: boolean;
}

export function curateUniversities(a: QuizAnswers): CuratedProgramme[] {
  const cap = Number(a.budget ?? 99);
  const scored = TOP10.map((p) => {
    let s = (11 - p.rank) * 0.15;
    const why: string[] = [];
    const m = p.mode;
    const brand = p.tags.includes("brand");

    if (a.time === "lt8") { s += { distance: 3, online: 1, exec: -3 }[m]; if (m === "distance") why.push("Self-paced, so it fits under 8 hours a week"); }
    if (a.time === "mid") { s += { distance: 2, online: 3, exec: 0 }[m]; if (m === "online") why.push("Live evening and weekend classes fit 8–12 hours a week"); }
    if (a.time === "hi") { s += { distance: 0, online: 2, exec: 3 }[m]; if (m === "exec") why.push("You have the time an intensive Executive MBA needs"); }

    if (a.path === "switch") { s += { distance: -1, online: 2, exec: 3 }[m]; if (m !== "distance") why.push("Live classes, projects and a cohort make a switch credible"); }
    if (a.path === "up") { s += { distance: 1, online: 2, exec: 0 }[m]; }
    if (a.path === "biz") { s += { distance: 2, online: 2, exec: -1 }[m]; if (m !== "exec") why.push("Flexible enough to run alongside your business"); }

    if (a.employer === "exec") { s += m === "exec" ? 5 : -3; if (m === "exec") why.push("An Executive MBA meets your employer's rule"); }
    if (a.employer === "unsure" && brand) { s += 2; why.push("A widely recognised name, safer while HR is unconfirmed"); }
    if (a.employer === "na" && m === "distance") s += 1;

    const roleTag = a.role === "brand" ? "fmcg" : a.role;
    if (a.role && a.role !== "unsure" && roleTag && p.tags.includes(roleTag)) { s += 2.5; why.push(ROLE_WHY[a.role]); }
    if (a.role === "unsure" && brand) s += 1;

    const over = p.feeLakh > cap;
    if (over) s -= 20 + (p.feeLakh - cap);
    else why.push(`₹${feeText(p.feeLakh)} L total, inside your ₹${cap > 50 ? "15 L+" : `${cap} L`} ceiling`);

    return { programme: p, score: s, why, overBudget: over };
  }).sort((x, y) => y.score - x.score);

  return scored.slice(0, 3);
}

export function feeText(fee: number): string {
  return String(fee);
}

export function formatFee(feeLakh: number): string {
  return feeLakh >= 10 ? String(feeLakh) : feeLakh.toFixed(feeLakh % 1 ? 2 : 1).replace(/0$/, "");
}
