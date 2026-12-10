"use client";

import { useEffect, useRef, useState } from "react";
import type { SpecCard, SpecializationsPageData } from "../../specializationsGuideTypes";
import {
  DEFAULT_SPECIALIZATIONS_PAGE,
  FAMILY_ORDER,
  FAM_ICON,
  FAM_LABEL,
  FINDER_STAGE_OPTIONS,
  PLAN,
  SPEC_ICON,
  type FinderFamily,
  type FinderStage,
} from "../../specializationsGuideDefaults";
import { demandLabel, formatSalaryRange } from "../../specializationsGuideFormat";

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
  specializations,
}: {
  hero: SpecializationsPageData["hero"];
  specializations: SpecCard[];
}) {
  const h = hero ?? {};
  const defaults = DEFAULT_SPECIALIZATIONS_PAGE.hero!;
  const eyebrow = h.eyebrow || defaults.eyebrow;
  const headingPlain = h.headingPlain || defaults.headingPlain;
  const headingLined = h.headingLined || defaults.headingLined;
  const subheadline = h.subheadline || defaults.subheadline;

  const byId = (id: string) => specializations.find((s) => s.specId === id);
  const familyOptions: { value: FinderFamily; label: string; icon: string }[] = [
    { value: "growth", label: "Persuading & building brands", icon: FAM_ICON.growth },
    { value: "money", label: "Money & markets", icon: FAM_ICON.money },
    { value: "data", label: "Data & technology", icon: FAM_ICON.data },
    { value: "ops", label: "Making things run", icon: FAM_ICON.ops },
    { value: "people", label: "People & the wider world", icon: FAM_ICON.people },
  ];

  const [fam, setFam] = useState<FinderFamily>("growth");
  const [stage, setStage] = useState<FinderStage>("same");
  const destRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const [pickId, altId, why] = PLAN[fam][stage];
  const pick = byId(pickId);
  const alt = byId(altId);

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    const el = destRef.current;
    if (!el) return;
    el.classList.remove("swap");
    void el.offsetWidth;
    el.classList.add("swap");
  }, [fam, stage]);

  const regionCounts = FAMILY_ORDER.map((fkey) => ({
    key: fkey,
    count: specializations.filter((s) => s.family === fkey).length,
  }));

  if (!pick) return null;

  return (
    <section className="hero hero--spec" id="top" aria-labelledby="hero-heading">
      <div className="wrap">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li aria-current="page">Specializations Guide</li>
            </ol>
          </nav>
          <p className="chip hero__tag"><i aria-hidden="true" />{eyebrow}</p>
          <h1 id="hero-heading">
            <span>{headingPlain}</span> <span className="lined">{headingLined}</span>
            <span className="sr-only"> Which MBA specialization is right for you?</span>
          </h1>
          <p className="hero__sub">{subheadline}</p>
          <ul className="regions" aria-label="Jump to a career region">
            {regionCounts.map((r) => (
              <li key={r.key}>
                <a href="#all" style={{ "--c": `var(--f-${r.key})` } as React.CSSProperties}>
                  <span className="dotc" aria-hidden="true" />{FAM_LABEL[r.key]} <small>{r.count}</small>
                </a>
              </li>
            ))}
          </ul>
          <div className="hero__ctas">
            <a className="btn btn--primary" href="#finder">Find my specialization <svg className="ico"><use href="#i-arrow" /></svg></a>
            <a className="btn" href="#all">Compare all {specializations.length}</a>
          </div>
          <p className="wa-line">
            <svg className="ico"><use href="#i-wa" /></svg>
            Rather talk it through? <a href="https://wa.me/917350460393" target="_blank" rel="noopener">Message a counsellor</a>
          </p>
        </div>

        <div className="card finder" id="finder">
          <div className="finder__bar"><span><svg className="ico"><use href="#i-compass" /></svg>Find your specialization</span><span className="demo__count">2 questions</span></div>
          <div className="finder__body">
            <div>
              <h2 className="pl-legend" id="fq1">What kind of work pulls you in?</h2>
              <div className="choices choices--wide" role="radiogroup" aria-labelledby="fq1" id="f-fam">
                {familyOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="choice"
                    role="radio"
                    aria-checked={fam === opt.value}
                    tabIndex={fam === opt.value ? 0 : -1}
                    onClick={() => setFam(opt.value)}
                    onKeyDown={(e) => handleKeyNav(e, familyOptions, fam, setFam)}
                    style={{ "--c": `var(--f-${opt.value})`, "--t": `var(--t-${opt.value})` } as React.CSSProperties}
                  >
                    <span className="dot"><svg className="ico"><use href={`#${opt.icon}`} /></svg></span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h2 className="pl-legend" id="fq2">Where are you today?</h2>
              <div className="choices choices--stage" role="radiogroup" aria-labelledby="fq2" id="f-stage">
                {FINDER_STAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="choice"
                    role="radio"
                    aria-checked={stage === opt.value}
                    tabIndex={stage === opt.value ? 0 : -1}
                    onClick={() => setStage(opt.value)}
                    onKeyDown={(e) => handleKeyNav(e, FINDER_STAGE_OPTIONS, stage, setStage)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div
              className="dest"
              id="dest"
              ref={destRef}
              aria-live="polite"
              style={{ "--c": `var(--f-${pick.family})`, "--t": `var(--t-${pick.family})` } as React.CSSProperties}
            >
              <div className="dest__top">
                <div><p className="dest__k">Your direction · {FAM_LABEL[pick.family]}</p><h3>{pick.name}</h3></div>
                <span className="roundel" aria-hidden="true"><svg className="ico"><use href={`#${SPEC_ICON[pick.specId]}`} /></svg></span>
              </div>
              <dl className="dest__facts">
                <div><dt>Post-MBA salary</dt><dd>{formatSalaryRange(pick.salaryMinLakh, pick.salaryMaxLakh)}</dd></div>
                <div><dt>Demand</dt><dd>{demandLabel(pick.demandPips)}</dd></div>
              </dl>
              <div className="dest__foot">
                <p className="dest__why">{why}</p>
                {alt && <p className="dest__alt">Also worth a look: <a href={`#spec-${alt.specId}`}>{alt.name}</a></p>}
                <div className="dest__ctas">
                  <a className="btn btn--ink btn--sm" href={`/specializations-guide/${pick.routeSlug}/`}>Explore {pick.name} <svg className="ico"><use href="#i-arrow" /></svg></a>
                  <a className="text-link" href="#career-map">See it on the map</a>
                </div>
              </div>
            </div>
            <p className="caption">A quick steer, not a verdict. For a fuller match, the <a className="text-link" style={{ minHeight: 0, fontSize: "inherit" }} href="/ai-counsellor/">AI Counsellor</a> asks 6 questions.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
