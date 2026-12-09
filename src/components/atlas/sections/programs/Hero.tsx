"use client";

import { useEffect, useRef, useState } from "react";
import type { ProgramsPageData, StudyMode } from "../../programsTypes";
import { DEFAULT_PROGRAMS_PAGE, PLAN, WHO_OPTIONS, BUDGET_OPTIONS, MODE_NAME, type Who, type Budget } from "../../programsDefaults";
import { formatFeeRange, formatDurationRange } from "../../programsFormat";

function handleKeyNav<T extends string>(
  e: React.KeyboardEvent,
  options: { value: T }[],
  current: T,
  setter: (v: T) => void
) {
  const idx = options.findIndex((o) => o.value === current);
  let j: number | null = null;
  if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (idx + 1) % options.length;
  if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (idx - 1 + options.length) % options.length;
  if (j === null) return;
  e.preventDefault();
  setter(options[j].value);
}

export default function Hero({
  hero,
  studyModes,
}: {
  hero: ProgramsPageData["hero"];
  studyModes: StudyMode[];
}) {
  const h = hero ?? {};
  const defaults = DEFAULT_PROGRAMS_PAGE.hero!;
  const stats = h.stats?.length ? h.stats : defaults.stats!;
  const headingPlain = h.headingPlain || defaults.headingPlain;
  const headingLined = h.headingLined || defaults.headingLined;
  const subheadline = h.subheadline || defaults.subheadline;

  const [who, setWho] = useState<Who>("work");
  const [budget, setBudget] = useState<Budget>("mid");
  const ticketRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const byKey = (key: string) => studyModes.find((m) => m.modeKey === key);
  const [recKey, altKey, why] = PLAN[who][budget];
  const rec = byKey(recKey);
  const alt = byKey(altKey);

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    const el = ticketRef.current;
    if (!el) return;
    el.classList.remove("swap");
    void el.offsetWidth;
    el.classList.add("swap");
  }, [who, budget]);

  if (!rec) return null;

  return (
    <section className="hero hero--sii" id="top" aria-labelledby="hero-heading">
      <div className="wrap">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li aria-current="page">Programs</li>
            </ol>
          </nav>
          <p className="chip hero__tag"><i aria-hidden="true" />Programs · 2026–27 admissions</p>
          <h1 id="hero-heading">
            <span>{headingPlain}</span> <span className="lined">{headingLined}</span>
            <span className="sr-only"> Compare online, distance and executive MBA programmes in India, 2026–27</span>
          </h1>
          <ul className="lines-legend" aria-label="Jump to a route">
            {studyModes.map((m) => (
              <li key={m.modeKey}>
                <a href={`#route-${m.modeKey}`} style={{ "--c": `var(--l-${m.modeKey})` } as React.CSSProperties}>
                  <i aria-hidden="true" />{MODE_NAME[m.modeKey]}
                </a>
              </li>
            ))}
          </ul>
          <p className="hero__sub">
            {subheadline}{" "}
            <span className="flag" title="Legal-parity claim needs a cited UGC regulation. Applies to approved online/distance programmes only.">Cite source</span>
          </p>
          <div className="hero__ctas">
            <a className="btn btn--primary" href="/contact/#enquiry">Get Free Guidance <svg className="ico"><use href="#i-arrow" /></svg></a>
            <a className="btn" href="#compare">Compare the three routes</a>
          </div>
          <p className="wa-line">
            <svg className="ico"><use href="#i-wa" /></svg>
            Prefer WhatsApp? <a href="https://wa.me/917350460393" target="_blank" rel="noopener">Message a counsellor</a>
          </p>
          <ul className="trust" aria-label="Trust indicators">
            {stats.map((s, i) => (
              <li key={i}>{s.text} {s.needsVerification && <span className="flag" title="Needs a source.">Verify</span>}</li>
            ))}
          </ul>
        </div>

        <div className="card planner" id="planner">
          <div className="planner__bar">
            <span><svg className="ico"><use href="#i-compass" /></svg>Plan your route</span>
            <span className="demo__count">2 questions</span>
          </div>
          <div className="planner__body">
            <div>
              <h2 className="pl-legend" id="pl-q1">Where are you today?</h2>
              <div className="choices choices--3 choices--stack" role="radiogroup" aria-labelledby="pl-q1" id="pl-who">
                {WHO_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="choice"
                    role="radio"
                    aria-checked={who === opt.value}
                    tabIndex={who === opt.value ? 0 : -1}
                    onClick={() => setWho(opt.value)}
                    onKeyDown={(e) => handleKeyNav(e, WHO_OPTIONS, who, setWho)}
                  >
                    <span className="dot"><svg className="ico"><use href={`#${opt.icon}`} /></svg></span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h2 className="pl-legend" id="pl-q2">Your total budget <small>whole programme</small></h2>
              <div className="choices choices--3" role="radiogroup" aria-labelledby="pl-q2" id="pl-bud">
                {BUDGET_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="choice"
                    role="radio"
                    aria-checked={budget === opt.value}
                    tabIndex={budget === opt.value ? 0 : -1}
                    onClick={() => setBudget(opt.value)}
                    onKeyDown={(e) => handleKeyNav(e, BUDGET_OPTIONS, budget, setBudget)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div
              className="ticket"
              id="ticket"
              ref={ticketRef}
              aria-live="polite"
              style={{ "--c": `var(--l-${rec.modeKey})`, "--t": `var(--t-${rec.modeKey})` } as React.CSSProperties}
            >
              <div className="ticket__top">
                <div><p className="ticket__k">Your route</p><h3>{rec.name}</h3></div>
                <span className="roundel" aria-hidden="true">{rec.code}</span>
              </div>
              <dl className="ticket__facts">
                <div><dt>Fees</dt><dd>{formatFeeRange(rec.feeMin, rec.feeMax)}</dd></div>
                <div><dt>Duration</dt><dd>{formatDurationRange(rec.durationMinMonths, rec.durationMaxMonths)}</dd></div>
                <div><dt>Campus</dt><dd>{rec.campusText}</dd></div>
              </dl>
              <div className="ticket__foot">
                <p className="ticket__why">{why}</p>
                {alt && <p className="ticket__alt">Also worth a look: <a href={`#route-${alt.modeKey}`}>{alt.name}</a></p>}
                <div className="ticket__ctas">
                  <a className="btn btn--ink btn--sm" href={rec.href}>Explore {rec.name} <svg className="ico"><use href="#i-arrow" /></svg></a>
                  <a className="text-link" href="/contact/#enquiry">Talk it through, free</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
