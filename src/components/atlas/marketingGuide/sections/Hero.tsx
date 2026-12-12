"use client";

import { useEffect, useRef, useState } from "react";
import { FIT_BG_OPTIONS, FIT_BUD_OPTIONS, FIT_EXP_OPTIONS, FIT_ROUTES, KPIS } from "../marketingGuideData";
import { decideFit, fitSalaryBand, type FitAnswers } from "../marketingGuideLogic";

function handleArrowNav(e: React.KeyboardEvent, index: number, count: number, onSelect: (i: number) => void) {
  const { key } = e;
  let j: number | null = null;
  if (key === "ArrowRight" || key === "ArrowDown") j = (index + 1) % count;
  if (key === "ArrowLeft" || key === "ArrowUp") j = (index - 1 + count) % count;
  if (j === null) return;
  e.preventDefault();
  onSelect(j);
}

function ChoiceGroup({
  legendId, legend, wide, options, value, onChange,
}: {
  legendId: string;
  legend: string;
  wide?: boolean;
  options: { label: string; value: string; icon?: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <h2 className="q-legend" id={legendId}>{legend}</h2>
      <div className={`choices${wide ? "" : " choices--3"}`} role="radiogroup" aria-labelledby={legendId}>
        {options.map((o, i) => {
          const checked = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              className="choice"
              role="radio"
              aria-checked={checked}
              tabIndex={checked ? 0 : -1}
              onClick={() => onChange(o.value)}
              onKeyDown={(e) => handleArrowNav(e, i, options.length, (j) => onChange(options[j].value))}
            >
              {o.icon && <span className="dot"><svg className="ico"><use href={`#${o.icon}`} /></svg></span>}
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero() {
  const [fit, setFit] = useState<FitAnswers>({ bg: "mkt", exp: 1, bud: "mid" });
  const ticketRef = useRef<HTMLDivElement>(null);

  const decision = decideFit(fit);
  const route = FIT_ROUTES[decision.routeKey];
  const salBand = fitSalaryBand(fit);
  const fitLabel = decision.fit === 3 ? "Strong fit" : "Good fit, with a caveat";

  useEffect(() => {
    const el = ticketRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.classList.remove("swap");
    void el.offsetWidth;
    if (!reduce) el.classList.add("swap");
  }, [fit.bg, fit.exp, fit.bud]);

  return (
    <section className="hero hero--mk" id="top" aria-labelledby="hero-heading">
      <div className="wrap">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/specializations-guide/">Specializations</a></li>
              <li aria-current="page">Marketing</li>
            </ol>
          </nav>
          <p className="chip hero__tag"><i aria-hidden="true" />Specialization guide · 2026–27 admissions</p>
          <h1 id="hero-heading"><span>MBA in Marketing.</span> <span><span className="hl">The honest guide.</span></span></h1>
          <p className="hero__sub">Fees, salaries, curriculum and the ten programmes worth a look, across Online, Distance and Executive modes. Written by counsellors, with salary data from 412 alumni. No paid rankings.</p>
          <p className="verified">
            <svg className="ico"><use href="#i-badge" /></svg>Last verified <b>15 Dec 2025</b> · Reviewed by a senior counsellor{" "}
            <span className="flag" title="Next scheduled review was 15 Jun 2026 and is overdue. Refresh fees and salary bands before launch.">Review overdue</span>
          </p>
          <div className="hero__ctas">
            <a className="btn btn--primary" href="/contact/#enquiry">Get Free Counselling <svg className="ico"><use href="#i-arrow" /></svg></a>
            <a className="btn" href="#top10">See the top 10 Universities</a>
          </div>
          <ul className="kpis" aria-label="Key numbers">
            {KPIS.map((k) => (
              <li key={k.label}>
                <b>{k.value}</b><span>{k.label}</span>{" "}
                {k.needsVerification && <span className="flag" title={k.verifyTitle}>Verify</span>}
              </li>
            ))}
          </ul>
        </div>

        <div className="card fit" id="fit">
          <div className="fit__bar">
            <span><svg className="ico"><use href="#i-compass" /></svg>Is marketing your road?</span>
            <span className="demo__count">3 questions</span>
          </div>
          <div className="fit__body">
            <ChoiceGroup legendId="q-bg" legend="Where are you coming from?" wide options={FIT_BG_OPTIONS} value={fit.bg} onChange={(v) => setFit((f) => ({ ...f, bg: v as FitAnswers["bg"] }))} />
            <ChoiceGroup legendId="q-exp" legend="Years of work experience" options={FIT_EXP_OPTIONS} value={String(fit.exp)} onChange={(v) => setFit((f) => ({ ...f, exp: Number(v) as FitAnswers["exp"] }))} />
            <ChoiceGroup legendId="q-bud" legend="Total budget" options={FIT_BUD_OPTIONS} value={fit.bud} onChange={(v) => setFit((f) => ({ ...f, bud: v as FitAnswers["bud"] }))} />

            <div className="ticket" id="ticket" ref={ticketRef} aria-live="polite" style={{ "--t": route.t } as React.CSSProperties}>
              <div className="ticket__top">
                <div><p className="ticket__k">Your best route</p><h3>{route.name}</h3></div>
                <span className="fitmeter">
                  <i aria-hidden="true">{[0, 1, 2].map((k) => <b key={k} className={k < decision.fit ? "on" : undefined} />)}</i>
                  <span>{fitLabel}</span>
                </span>
              </div>
              <dl className="ticket__facts">
                <div><dt>Typical fees</dt><dd>{route.fee}</dd></div>
                <div><dt>Salary band after</dt><dd>{salBand}</dd></div>
              </dl>
              <div className="ticket__foot">
                <p className="ticket__why">{decision.why}</p>
                <ul className="ticket__picks" aria-label="Programmes to shortlist">
                  {decision.picks.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <div className="ticket__ctas">
                  <a className="btn btn--ink btn--sm" href="/contact/#enquiry">Shortlist with a counsellor <svg className="ico"><use href="#i-arrow" /></svg></a>
                  <a className="text-link" href="#top10">Compare all 10</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
