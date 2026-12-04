"use client";

import { useState } from "react";
import type { HomepageAtlasData } from "../types";

const OPTIONS = [
  "I'm a working professional (3+ years experience)",
  "I'm a recent graduate or in final year",
  "I'm running my own business / family business",
  "I'm on a career break and looking to return",
];

export default function AiCounsellor({ data, stopNumber }: { data: HomepageAtlasData["aiCounsellor"]; stopNumber: number }) {
  const a = data ?? {};
  const steps = a.steps ?? [];
  const [answered, setAnswered] = useState<number | null>(null);

  return (
    <section className="section ai" id="ai-counsellor" aria-labelledby="ai-heading">
      <div className="wrap">
        <span className="stop right" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="shell">
          <div>
            <h2 id="ai-heading"><span className="ai-hook">{a.hookText}</span> <span className="ai-rest">{a.restText}</span></h2>
            <p className="lead">{a.leadParagraph}</p>
            <ol className="ai-steps" aria-label="The six questions cover">
              {steps.map((s, i) => (
                <li key={i} className={i === 0 && answered !== null ? "done" : undefined}>
                  <span>{i + 1}</span>{s}
                </li>
              ))}
            </ol>
            <div className="cta-row">
              <a className="btn btn--primary" href="/ai-counsellor/">{a.ctaLabel} <svg className="ico"><use href="#i-arrow" /></svg></a>
              <p className="no-email"><svg className="ico"><use href="#i-eyeoff" /></svg>{a.noEmailText}</p>
              <p className="caption">{a.caption}</p>
            </div>
          </div>

          <div className="card demo">
            <div className="demo__bar"><span>AI Counsellor</span><span className="demo__count">Question 1 of 6</span></div>
            <div className="demo__body">
              <div className="progress" aria-hidden="true"><i style={{ width: answered !== null ? `${100 / 6}%` : "4%" }} /></div>
              <h3 id="atlas-demo-q">What&apos;s your current situation?</h3>
              <div className="opts" role="radiogroup" aria-labelledby="atlas-demo-q">
                {OPTIONS.map((opt, i) => (
                  <button
                    key={opt}
                    type="button"
                    className="opt"
                    role="radio"
                    aria-checked={answered === i}
                    tabIndex={answered === i ? 0 : -1}
                    onClick={() => setAnswered(i)}
                  >
                    <span className="radio" />{opt}
                  </button>
                ))}
              </div>
              <div className={`demo__next${answered !== null ? " show" : ""}`} aria-live="polite">
                <p><b>One down, five to go.</b> Next: how much time you can give to study each week.</p>
                <a className="btn btn--primary btn--sm" href="/ai-counsellor/">Continue in the AI Counsellor <svg className="ico"><use href="#i-arrow" /></svg></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
