import type { SpecCard, SpecId } from "./specializationsGuideTypes";
import {
  ENJOY_WEIGHTS,
  POP_ORDER,
  QUAD_DEMAND_THRESHOLD,
  QUAD_SALARY_THRESHOLD,
  QUIZ_ANSWER_LABELS,
  ROLE_WEIGHTS,
  ROLE_WORD,
  type QuizKey,
} from "./specializationsGuideDefaults";

// Shared salary/demand formatting — one source of truth across the finder,
// the grid cards, the career map and the compare tray.

export function formatSalaryRange(min: number, max: number): string {
  const f = (n: number) => (n % 1 ? n.toFixed(1) : String(n));
  return `₹${f(min)}–${f(max)} LPA`;
}

export function salaryMid(card: Pick<SpecCard, "salaryMinLakh" | "salaryMaxLakh">): number {
  return (card.salaryMinLakh + card.salaryMaxLakh) / 2;
}

const DEMAND_WORD: Record<number, string> = { 1: "Emerging", 2: "Niche", 3: "Steady", 4: "Growing", 5: "Fast growing" };

export function demandLabel(pips: number): string {
  return DEMAND_WORD[pips] ?? "Steady";
}

export type QuadrantKey = "topLeft" | "topRight" | "bottomLeft" | "bottomRight";

export function quadrantKeyFor(card: SpecCard): QuadrantKey {
  const hiPay = salaryMid(card) >= QUAD_SALARY_THRESHOLD;
  const fast = card.demandScore >= QUAD_DEMAND_THRESHOLD;
  if (hiPay) return fast ? "topRight" : "topLeft";
  return fast ? "bottomRight" : "bottomLeft";
}

// Career map pin position: left% tracks demandScore, top% tracks salary
// midpoint (inverted — higher pay sits higher, i.e. a smaller top%).
// Computed from the live dataset's own min/max so the map stays correct if
// the content changes, rather than storing a fixed x/y per card.
export function mapPositions(cards: SpecCard[]): Record<SpecId, { left: number; top: number }> {
  const LEFT_MIN = 9.5, LEFT_MAX = 90.5;
  const TOP_AT_LOW_PAY = 82.5, TOP_AT_HIGH_PAY = 23.1;
  const demandScores = cards.map((c) => c.demandScore);
  const salaryMids = cards.map(salaryMid);
  const dMin = Math.min(...demandScores), dMax = Math.max(...demandScores);
  const sMin = Math.min(...salaryMids), sMax = Math.max(...salaryMids);
  const out = {} as Record<SpecId, { left: number; top: number }>;
  cards.forEach((c) => {
    const dT = dMax > dMin ? (c.demandScore - dMin) / (dMax - dMin) : 0.5;
    const sT = sMax > sMin ? (salaryMid(c) - sMin) / (sMax - sMin) : 0.5;
    out[c.specId] = {
      left: LEFT_MIN + dT * (LEFT_MAX - LEFT_MIN),
      top: TOP_AT_LOW_PAY + sT * (TOP_AT_HIGH_PAY - TOP_AT_LOW_PAY),
    };
  });
  return out;
}

export function sideFor(left: number, index: number): "l" | "r" | "t" | "b" {
  if (left < 25) return "r";
  if (left > 75) return "l";
  return index % 2 === 0 ? "t" : "b";
}

// ---- Five-questions scoring (ported from the signed-off prototype) -------

export interface QuizAnswers {
  role?: string;
  enjoy?: string;
  goal?: string;
  employer?: string;
  priority?: string;
}

export interface CuratedPick {
  specId: SpecId;
  why: string[];
}

type Points = Partial<Record<SpecId, number>>;
type WhyWeights = Partial<Record<SpecId, Partial<Record<string, number>>>>;

function addWeights(pts: Points, why: WhyWeights, map: Partial<Record<SpecId, number>> | undefined, cat: string, mult = 1) {
  if (!map) return;
  (Object.keys(map) as SpecId[]).forEach((id) => {
    const v = (map[id] ?? 0) * mult;
    pts[id] = (pts[id] ?? 0) + v;
    if (v > 0) why[id] = { ...why[id], [cat]: (why[id]?.[cat] ?? 0) + v };
  });
}

const REASON_TEXT: Record<string, (card: SpecCard, answers: QuizAnswers) => string> = {
  enjoy: (_card, a) => `Matches the work you enjoy: ${((a.enjoy ? QUIZ_ANSWER_LABELS.enjoy[a.enjoy] : "") || "").toLowerCase()}`,
  role: (_card, a) => `Builds directly on your ${a.role ? ROLE_WORD[a.role] : ""} experience`,
  employer: () => "Fits the promotion path your employer prefers",
  fresh: () => "Plenty of entry-level roles for freshers",
  switch: () => "Skills that carry across industries, good for switching",
  salary: (card) => `Among the best-paid specializations (${formatSalaryRange(card.salaryMinLakh, card.salaryMaxLakh)})`,
  biz: () => "Directly useful for running your own business",
  growth: () => "One of the fastest-growing fields for hiring",
};

function reasonsFor(card: SpecCard, weights: Partial<Record<string, number>> | undefined, answers: QuizAnswers): string[] {
  const w = weights ?? {};
  let cats = Object.keys(w)
    .filter((c) => REASON_TEXT[c])
    .sort((x, y) => (w[y] ?? 0) - (w[x] ?? 0));
  if (!cats.length) cats = [card.demandPips >= 4 ? "growth" : "fresh"];
  return cats.slice(0, 2).map((c) => REASON_TEXT[c](card, answers));
}

export function scoreSpecializations(cards: SpecCard[], answers: QuizAnswers): CuratedPick[] {
  const byId = new Map(cards.map((c) => [c.specId, c]));
  const pts: Points = {};
  const why: WhyWeights = {};
  cards.forEach((c) => { pts[c.specId] = 0; why[c.specId] = {}; });

  const role = answers.role ? ROLE_WEIGHTS[answers.role] : undefined;
  addWeights(pts, why, role, "role");
  addWeights(pts, why, answers.enjoy ? ENJOY_WEIGHTS[answers.enjoy] : undefined, "enjoy");
  if (answers.role === "fresh") addWeights(pts, why, { marketing: 1, digital: 1, hr: 1, scm: 1, analytics: 1 }, "fresh");
  if (answers.goal === "grow") addWeights(pts, why, role, "role");
  if (answers.goal === "switch") { addWeights(pts, why, role, "none", -1); addWeights(pts, why, { project: 2, digital: 2, analytics: 2 }, "switch"); }
  if (answers.goal === "pay") addWeights(pts, why, { analytics: 2, it: 2, finance: 2 }, "salary");
  if (answers.goal === "own") addWeights(pts, why, { digital: 2, finance: 2, operations: 1, ib: 2, retail: 1 }, "biz");
  if (answers.employer === "yes") addWeights(pts, why, role, "employer");
  if (answers.priority === "salary") cards.forEach((c) => { if (c.salaryMaxLakh >= 15) addWeights(pts, why, { [c.specId]: 2 }, "salary"); });
  if (answers.priority === "fit") addWeights(pts, why, role, "role", 0.5);
  if (answers.priority === "switch") addWeights(pts, why, { project: 2, digital: 2, analytics: 1, ib: 1 }, "switch");
  if (answers.priority === "growth") cards.forEach((c) => { if (c.demandPips >= 4) addWeights(pts, why, { [c.specId]: c.demandPips - 3 }, "growth"); });

  const top = [...cards.map((c) => c.specId)].sort((x, y) => {
    const diff = (pts[y] ?? 0) - (pts[x] ?? 0);
    if (diff !== 0) return diff;
    return POP_ORDER.indexOf(x) - POP_ORDER.indexOf(y);
  }).slice(0, 3);

  return top.map((id) => ({ specId: id, why: reasonsFor(byId.get(id)!, why[id], answers) }));
}

export function answerSummary(answers: QuizAnswers): string[] {
  const keys: QuizKey[] = ["role", "enjoy", "goal", "employer", "priority"];
  return keys.filter((k) => answers[k]).map((k) => QUIZ_ANSWER_LABELS[k][answers[k] as string]);
}
