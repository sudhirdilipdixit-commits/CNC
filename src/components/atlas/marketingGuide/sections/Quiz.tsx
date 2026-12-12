"use client";

import { useEffect, useRef, useState } from "react";
import { MODE_LABEL, QUIZ_QUESTIONS } from "../marketingGuideData";
import { curateUniversities, feeText, type QuizAnswers } from "../marketingGuideLogic";

const MODE_TINT: Record<string, string> = { online: "var(--t-online)", distance: "var(--t-distance)", exec: "var(--t-exec)" };

export default function Quiz({ stopNumber }: { stopNumber: number }) {
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [labels, setLabels] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState(false);
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const picksRef = useRef<HTMLDivElement>(null);
  const hasFocusedPicks = useRef(false);

  const total = QUIZ_QUESTIONS.length;
  const q = QUIZ_QUESTIONS[qi];
  const progressPct = done ? 100 : 6 + (qi / total) * 94;

  useEffect(() => {
    if (!done) headingRef.current?.focus({ preventScroll: true });
  }, [qi, done]);

  useEffect(() => {
    if (done && !hasFocusedPicks.current) {
      hasFocusedPicks.current = true;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      picksRef.current?.focus({ preventScroll: true });
      picksRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }, [done]);

  function selectOption(value: string, label: string) {
    const key = q.key;
    setAnswers((a) => ({ ...a, [key]: value }));
    setLabels((l) => ({ ...l, [key]: label }));
    window.setTimeout(() => {
      if (editing || qi === total - 1) { setEditing(false); setDone(true); }
      else setQi((i) => i + 1);
    }, 220);
  }

  function editAnswer(i: number) { setQi(i); setEditing(true); setDone(false); }
  function restart() {
    setAnswers({}); setLabels({}); setQi(0); setEditing(false); setDone(false);
    hasFocusedPicks.current = false;
    document.getElementById("checklist")?.scrollIntoView({ behavior: "smooth" });
  }
  function changeAnswers() {
    document.getElementById("checklist")?.scrollIntoView({ behavior: "smooth" });
    headingRef.current?.focus({ preventScroll: true });
  }

  const curated = done ? curateUniversities(answers) : [];

  return (
    <section className="section checks" id="checklist" aria-labelledby="chk-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="shell">
          <div className="shell__text">
            <p className="chip"><i aria-hidden="true" />5 questions · about a minute</p>
            <h2 id="chk-heading">Five questions before you pay a fee.</h2>
            <p className="lead-p">Give your answers and get the 3 most suitable universities, curated specially for you.</p>
            <p className="note"><svg className="ico"><use href="#i-spark" /></svg>Your answers carry over to our experts and the AI Counsellor, so you won&rsquo;t have to repeat them.</p>
          </div>
          <div className="quiz card">
            <div className="quiz__bar"><span>{done ? "All 5 answered" : `Question ${qi + 1} of ${total}`}</span><span>Free</span></div>
            <div className="quiz__body">
              <div className="qprog" aria-hidden="true"><i style={{ width: `${progressPct}%` }} /></div>
              <div aria-live="polite">
                {!done ? (
                  <div className="qstep" key={qi}>
                    <h3 tabIndex={-1} ref={headingRef}>{q.q}</h3>
                    <p className="hint" dangerouslySetInnerHTML={{ __html: q.hint }} />
                    {q.needsVerification && <span className="flag" title={q.verifyTitle}>Verify</span>}
                    <div className="opts" role="radiogroup" aria-label={q.q}>
                      {q.options.map((o) => {
                        const checked = answers[q.key] === o.value;
                        return (
                          <button key={o.value} type="button" className="opt" role="radio" aria-checked={checked} onClick={() => selectOption(o.value, o.label)}>
                            <span className="radio" aria-hidden="true" />{o.label}
                          </button>
                        );
                      })}
                    </div>
                    <div className="qnav">
                      {qi > 0 ? (
                        <button type="button" className="qback" onClick={() => setQi((i) => i - 1)}>
                          <svg className="ico" style={{ width: "1rem", height: "1rem", transform: "scaleX(-1)" }} aria-hidden="true"><use href="#i-arrow" /></svg>Back
                        </button>
                      ) : <span />}
                      <small>{editing ? `Changing answer ${qi + 1}` : "Pick one to continue"}</small>
                    </div>
                  </div>
                ) : (
                  <div className="qstep qdone">
                    <h3 tabIndex={-1} ref={headingRef}>Your answers</h3>
                    <p>Change any answer and your 3 universities update.</p>
                    <ol className="qsum">
                      {QUIZ_QUESTIONS.map((c, i) => (
                        <li key={c.key}>
                          <span className="n">{i + 1}</span>
                          <span>{labels[c.key]}</span>
                          <button type="button" onClick={() => editAnswer(i)} aria-label={`Change answer ${i + 1}: ${labels[c.key]}`}>Change</button>
                        </li>
                      ))}
                    </ol>
                    <div className="actions"><button type="button" className="qback" onClick={restart}>Start again</button></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="curated" hidden={!done} tabIndex={-1} aria-labelledby="picks-heading" ref={picksRef}>
          <div className="curated__head">
            <div>
              <p className="chip k"><i aria-hidden="true" />Curated from your 5 answers</p>
              <h3 id="picks-heading">Your 3 universities</h3>
            </div>
            <button type="button" className="text-link" onClick={changeAnswers}>Change my answers</button>
          </div>
          <ol className="curated__list" aria-live="polite">
            {curated.map((c, i) => {
              const p = c.programme;
              const ml = MODE_LABEL[p.mode];
              return (
                <li key={p.name} className="cur">
                  <div className="cur__head" style={{ "--t": MODE_TINT[p.mode] } as React.CSSProperties}>
                    <span className="cur__rank"><b>{i + 1}</b>{i === 0 ? "Best match" : "Also fits"}</span>
                    <span className={`mode-pill ${ml.cls}`}>{ml.label}</span>
                  </div>
                  <div className="cur__body">
                    <h4>{p.name}<small>{p.university}</small></h4>
                    <dl className="facts">
                      <div><dt>Total fee</dt><dd>₹{feeText(p.feeLakh)} L</dd></div>
                      <div><dt>Duration</dt><dd>{p.duration}</dd></div>
                    </dl>
                    <ul className="cur-why">
                      {c.why.slice(0, 3).map((w) => <li key={w}><svg className="ico" aria-hidden="true"><use href="#i-check" /></svg><span>{w}</span></li>)}
                    </ul>
                    {c.overBudget && <p className="note">Slightly above your ceiling. Ask our expert about instalments.</p>}
                    <a className="go" href="#top10">See it in the top 10 <svg className="ico" aria-hidden="true"><use href="#i-arrow" /></svg></a>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="curated__cta">
            <div className="curated__q">
              <span className="icon-tile"><svg className="ico"><use href="#i-help" /></svg></span>
              <p><b>Need an explanation of why we curated these 3 universities for you?</b>Our experts and the AI Counsellor see the same five answers, so you won&rsquo;t need to repeat yourself.</p>
            </div>
            <div className="curated__btns">
              <a className="btn btn--ink" href="/contact/#enquiry">Talk to our Expert <svg className="ico"><use href="#i-arrow" /></svg></a>
              <a className="btn" style={{ background: "var(--p-unsure)" }} href="/ai-counsellor/"><svg className="ico"><use href="#i-spark" /></svg>Try AI Counsellor</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
