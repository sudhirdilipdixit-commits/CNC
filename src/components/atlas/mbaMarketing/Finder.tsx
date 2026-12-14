"use client";

import { useState } from "react";
import LeadCTAButton from "@/components/forms/LeadCTAButton";
import {
  QUESTIONS,
  feeShort,
  matchUniversities,
  quizNotes,
  type QuizAnswers,
  type UniEntry,
} from "./mbaMarketingLogic";

export default function Finder({ universe }: { universe: UniEntry[] }) {
  const [qi, setQi] = useState(0);
  const [ans, setAns] = useState<QuizAnswers>({});
  const [labels, setLabels] = useState<Record<string, string>>({});
  const done = qi >= QUESTIONS.length;

  const choose = (key: string, value: string | number, label: string) => {
    setAns((prev) => ({ ...prev, [key]: value }));
    setLabels((prev) => ({ ...prev, [key]: label }));
    setTimeout(() => setQi((i) => i + 1), 220);
  };

  const restart = () => {
    setQi(0);
    setAns({});
    setLabels({});
  };

  const progressPct = done ? 100 : 6 + (qi / QUESTIONS.length) * 94;

  return (
    <section className="section mba-finder" id="finder" aria-labelledby="finder-h" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="mba-shell">
          <div>
            <span className="eyebrow">
              <i />
              1-minute route finder
            </span>
            <h2 id="finder-h">Not sure where to start? Answer a few quick questions.</h2>
            <p className="lead-p">
              Eight quick taps about your eligibility, experience, budget and goals. We&apos;ll match them against
              every university we list and show you the three closest fits, instantly.
            </p>
          </div>
          <div className="mba-quiz card" aria-live="polite">
            <div className="mba-quiz__bar">
              <span>{done ? "Your route" : `Question ${qi + 1} of ${QUESTIONS.length}`}</span>
              <span>Free</span>
            </div>
            <div className="mba-quiz__body">
              <div className="mba-qprog" aria-hidden="true">
                <i style={{ width: `${progressPct}%` }} />
              </div>
              {done ? (
                <Result universe={universe} ans={ans} labels={labels} onRestart={restart} />
              ) : (
                <Question
                  key={qi}
                  index={qi}
                  question={QUESTIONS[qi]}
                  selected={ans[QUESTIONS[qi].key]}
                  onBack={qi > 0 ? () => setQi((i) => i - 1) : undefined}
                  onChoose={choose}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Question({
  question,
  selected,
  onBack,
  onChoose,
}: {
  index: number;
  question: (typeof QUESTIONS)[number];
  selected: string | number | undefined;
  onBack?: () => void;
  onChoose: (key: string, value: string | number, label: string) => void;
}) {
  return (
    <div className="reveal-in">
      <h3>{question.q}</h3>
      <div className="mba-opts" role="radiogroup" aria-label={question.q}>
        {question.o.map(([label, value]) => (
          <button
            key={label}
            type="button"
            className="mba-opt"
            role="radio"
            aria-checked={selected === value}
            onClick={() => onChoose(question.key, value, label)}
          >
            <span className="radio" />
            {label}
          </button>
        ))}
      </div>
      {onBack && (
        <button type="button" className="mba-back" onClick={onBack}>
          &larr; Back
        </button>
      )}
    </div>
  );
}

function Result({
  universe,
  ans,
  labels,
  onRestart,
}: {
  universe: UniEntry[];
  ans: QuizAnswers;
  labels: Record<string, string>;
  onRestart: () => void;
}) {
  const res = matchUniversities(universe, ans);
  const notes = quizNotes(ans);

  return (
    <div className="mba-result reveal-in" style={{ marginTop: "1.25rem" }}>
      <h3>Your 3 closest matches</h3>
      <p style={{ marginTop: ".35rem", fontSize: ".9375rem", color: "var(--muted)" }}>
        {labels.budget} &middot; {ans.mode === "any" ? "any mode" : labels.mode} &middot;{" "}
        {(labels.prio || "").toLowerCase()}
      </p>
      <ul className="mba-result__list">
        {res.map((u, i) => (
          <li className="mba-rcard" key={u.id}>
            <span className="mba-mono" data-l={u.abbr.length} aria-hidden="true">
              {u.abbr}
            </span>
            <div>
              <b>{u.name}</b>
              <span>
                {u.mode} {u.programme}
                {i === 0 ? " · best fit" : ""}
              </span>
            </div>
            <span className="rfee">{feeShort(u.fee)}</span>
          </li>
        ))}
      </ul>
      {notes.length > 0 && (
        <ul className="mba-rnotes">
          {notes.map((n, i) => (
            <li key={i}>
              <svg className="ico">
                <use href="#i-spark" />
              </svg>
              {n}
            </li>
          ))}
        </ul>
      )}
      <div className="actions">
        <LeadCTAButton label="Get Free Counselling" className="btn btn--primary" source={`mba-marketing-finder`} />
        <button type="button" className="redo" onClick={onRestart}>
          Start again
        </button>
      </div>
    </div>
  );
}
