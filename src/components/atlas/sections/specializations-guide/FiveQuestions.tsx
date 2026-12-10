"use client";

import { useMemo, useState } from "react";
import type { SpecCard, SpecializationsPageData } from "../../specializationsGuideTypes";
import { DEFAULT_SPECIALIZATIONS_PAGE, FAM_LABEL, QUIZ_KEYS, QUIZ_QUESTIONS, QUIZ_SHORT_LABEL, SPEC_ICON } from "../../specializationsGuideDefaults";
import type { QuizAnswers } from "../../specializationsGuideFormat";
import { demandLabel, formatSalaryRange, scoreSpecializations } from "../../specializationsGuideFormat";

export default function FiveQuestions({
  data,
  specializations,
  stopNumber,
}: {
  data: SpecializationsPageData["fiveQuestions"];
  specializations: SpecCard[];
  stopNumber: number;
}) {
  const d = data ?? {};
  const defaults = DEFAULT_SPECIALIZATIONS_PAGE.fiveQuestions!;
  const heading = d.heading || defaults.heading;
  const subheading = d.subheading || defaults.subheading;
  const notes = d.notes?.length ? d.notes : defaults.notes!;

  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [view, setView] = useState<"question" | "summary">("question");

  const allDone = QUIZ_KEYS.every((k) => !!answers[k]);
  const current = QUIZ_QUESTIONS[qi];

  const picks = useMemo(
    () => (allDone ? scoreSpecializations(specializations, answers) : []),
    [allDone, answers, specializations]
  );

  function selectOption(value: string) {
    const next = { ...answers, [current.key]: value };
    setAnswers(next);
    const nowAllDone = QUIZ_KEYS.every((k) => !!next[k]);
    setTimeout(() => {
      if (nowAllDone) { setView("summary"); return; }
      let nextIdx = QUIZ_QUESTIONS.findIndex((q, i) => i > qi && !next[q.key]);
      if (nextIdx < 0) nextIdx = QUIZ_QUESTIONS.findIndex((q) => !next[q.key]);
      setQi(nextIdx);
      setView("question");
    }, 220);
  }

  function resetAll() {
    setAnswers({});
    setQi(0);
    setView("question");
  }

  const byId = (id: string) => specializations.find((s) => s.specId === id);

  return (
    <section className="section five" id="five-questions" aria-labelledby="five-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="grid">
          <div className="side-note">
            <div className="section-head">
              <h2 id="five-heading">{heading}</h2>
              <p>{subheading}</p>
            </div>
            <ul className="five-notes">
              <li><svg className="ico"><use href="#i-timer" /></svg>{notes[0]}</li>
              <li><svg className="ico"><use href="#i-eyeoff" /></svg>{notes[1]}</li>
              <li><svg className="ico"><use href="#i-swap" /></svg>{notes[2]}</li>
            </ul>
          </div>
          <div className="quiz card" style={{ "--c": `var(--${view === "summary" ? "p-biz" : current.colorVar})` } as React.CSSProperties}>
            <div className="quiz__bar"><span>{view === "summary" ? "All 5 answered" : `Question ${qi + 1} of ${QUIZ_QUESTIONS.length}`}</span><span>Free</span></div>
            <div className="quiz__body">
              <div className="qprog" aria-hidden="true"><i style={{ width: view === "summary" ? "100%" : `${6 + (qi / QUIZ_QUESTIONS.length) * 94}%` }} /></div>
              {view === "summary" ? (
                <div className="qz-in">
                  <h3>Your answers</h3>
                  <ul className="qz-sum">
                    {QUIZ_QUESTIONS.map((q, i) => (
                      <li key={q.key}>
                        <span><small>{QUIZ_SHORT_LABEL[q.key]}</small>{q.options.find(([v]) => v === answers[q.key])?.[1]}</span>
                        <button type="button" className="qz-edit" onClick={() => { setQi(i); setView("question"); }}>Change</button>
                      </li>
                    ))}
                  </ul>
                  <div className="qz-actions"><button type="button" className="qz-back" onClick={resetAll}>Start again</button></div>
                </div>
              ) : (
                <div className="qz-in">
                  <h3>{current.q}</h3>
                  <p className="qz-help">{current.help}</p>
                  <div className="qz-opts" role="radiogroup" aria-labelledby="qz-q">
                    {current.options.map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        className="qz-opt"
                        role="radio"
                        aria-checked={answers[current.key] === value}
                        onClick={() => selectOption(value)}
                      >
                        <span className="radio" aria-hidden="true" />{label}
                      </button>
                    ))}
                  </div>
                  <div className="qz-nav">
                    {qi > 0 ? <button type="button" className="qz-back" onClick={() => setQi((i) => i - 1)}>&larr; Back</button> : <span />}
                    {allDone ? (
                      <button type="button" className="qz-back" onClick={() => setView("summary")}>Back to my answers &rarr;</button>
                    ) : (
                      <span className="qz-dots" aria-hidden="true">
                        {QUIZ_QUESTIONS.map((q, i) => <i key={q.key} className={i < qi ? "done" : i === qi ? "cur" : undefined} />)}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {allDone && (
          <div className="curated" tabIndex={-1} aria-labelledby="picks-heading">
            <div className="curated__head">
              <div>
                <p className="chip k"><i aria-hidden="true" />Curated from your 5 answers</p>
                <h3 id="picks-heading">Your 3 specializations</h3>
              </div>
              <button type="button" className="text-link" onClick={resetAll}>Change my answers</button>
            </div>
            <ol className="curated__list" aria-live="polite">
              {picks.map((p, i) => {
                const s = byId(p.specId);
                if (!s) return null;
                return (
                  <li key={s.specId} className="cur" style={{ "--c": `var(--f-${s.family})`, "--t": `var(--t-${s.family})` } as React.CSSProperties}>
                    <div className="cur__head"><span className="cur__rank"><b>{i + 1}</b>{i === 0 ? "Best match" : "Also a strong fit"}</span><span className="icon-tile"><svg className="ico"><use href={`#${SPEC_ICON[s.specId]}`} /></svg></span></div>
                    <div className="cur__body">
                      <span className="fam">{FAM_LABEL[s.family]}</span>
                      <h4>{s.name}</h4>
                      <dl className="facts">
                        <div><dt>Post-MBA salary</dt><dd>{formatSalaryRange(s.salaryMinLakh, s.salaryMaxLakh)}</dd></div>
                        <div><dt>Demand</dt><dd>{demandLabel(s.demandPips)}</dd></div>
                      </dl>
                      <ul className="cur-why" aria-label="Why it fits you">
                        {p.why.map((r) => <li key={r}><svg className="ico"><use href="#i-check" /></svg><span>{r}</span></li>)}
                      </ul>
                      <a className="go" href={`/specializations-guide/${s.routeSlug}/`}>Explore {s.name} <svg className="ico"><use href="#i-arrow" /></svg></a>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="curated__cta">
              <div className="curated__q"><span className="icon-tile"><svg className="ico"><use href="#i-help" /></svg></span><p><b>Need an explanation of why we curated these 3 specializations for you?</b> Our experts and the AI Counsellor see the same five answers, so you won&rsquo;t need to repeat yourself.</p></div>
              <div className="curated__btns">
                <a className="btn btn--ink" href="/contact/#enquiry">Talk to our Expert <svg className="ico"><use href="#i-arrow" /></svg></a>
                <a className="btn" style={{ background: "var(--p-unsure)" }} href="/ai-counsellor/"><svg className="ico"><use href="#i-spark" /></svg>Try AI Counsellor</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
