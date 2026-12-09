"use client";

import { useMemo, useState } from "react";
import type { ProgramsPageData, StudyMode } from "../../programsTypes";
import { DEFAULT_PROGRAMS_PAGE } from "../../programsDefaults";
import { formatFeeTick, formatFeeWords } from "../../programsFormat";

type View = "fee" | "time";
const SCALE = {
  fee: { max: 1500000, ticks: [0, 500000, 1000000, 1500000] },
  time: { max: 36, ticks: [0, 12, 24, 36] },
};

export default function Costs({
  data,
  studyModes,
  stopNumber,
}: {
  data: ProgramsPageData["costs"];
  studyModes: StudyMode[];
  stopNumber: number;
}) {
  const c = data ?? {};
  const defaults = DEFAULT_PROGRAMS_PAGE.costs!;
  const heading = c.heading || defaults.heading;
  const subheading = c.subheading || defaults.subheading;
  const sliderMin = c.sliderMin ?? defaults.sliderMin!;
  const sliderMax = c.sliderMax ?? defaults.sliderMax!;
  const sliderStep = c.sliderStep ?? defaults.sliderStep!;
  const notes = c.notes?.length ? c.notes : defaults.notes!;

  const [view, setView] = useState<View>("fee");
  const [budget, setBudget] = useState(c.sliderDefault ?? defaults.sliderDefault!);

  const scale = SCALE[view];

  const rows = useMemo(() => studyModes.map((m) => {
    const v: [number, number] = view === "fee" ? [m.feeMin, m.feeMax] : [m.durationMinMonths, m.durationMaxMonths];
    const left = (v[0] / scale.max) * 100;
    const width = ((v[1] - v[0]) / scale.max) * 100;
    const end = left + width;
    const label = view === "fee"
      ? (v[0] === v[1] ? formatFeeTick(v[0]) : `${formatFeeTick(v[0])} – ${formatFeeTick(v[1])}`)
      : (v[0] === v[1] ? `${v[0]} months` : `${v[0]}–${v[1]} months`);
    const markerLeft = (budget / SCALE.fee.max) * 100;
    const state: "in" | "part" | "out" = budget >= m.feeMax ? "in" : budget >= m.feeMin ? "part" : "out";
    // Label sits after the bar, or flips before it once the bar nears the right edge
    // (otherwise it overlaps the "in budget" pill in the next column) — mirrors the prototype.
    const valStyle: React.CSSProperties = end > 72
      ? { left: "auto", right: `${100 - left}%`, paddingLeft: 0, paddingRight: ".5rem" }
      : { right: "auto", left: `calc(${v[0] === v[1] ? left : end}% + ${v[0] === v[1] ? "1.6rem" : "1.4rem"})`, paddingRight: 0, paddingLeft: ".25rem" };
    return { mode: m, left, width, label, markerLeft, state, valStyle };
  }), [studyModes, view, scale.max, budget]);

  const inCount = rows.filter((r) => r.state !== "out").length;

  return (
    <section className="section costs" id="costs" aria-labelledby="costs-heading">
      <div className="wrap">
        <span className="stop right" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="costs-heading">{heading}</h2>
          <p>{subheading}</p>
        </div>
        <div className="card calm panel">
          <div className="costs__bar">
            <div className="seg" role="radiogroup" aria-label="Show">
              <button type="button" role="radio" aria-checked={view === "fee"} tabIndex={view === "fee" ? 0 : -1} onClick={() => setView("fee")}>Fees</button>
              <button type="button" role="radio" aria-checked={view === "time"} tabIndex={view === "time" ? 0 : -1} onClick={() => setView("time")}>Duration</button>
            </div>
            <div className="bud" id="bud" hidden={view !== "fee"}>
              <div className="bud__row">
                <label htmlFor="budget">Your total budget</label>
                <output id="budget-out" htmlFor="budget">{formatFeeWords(budget)}</output>
              </div>
              <input
                type="range"
                id="budget"
                min={sliderMin}
                max={sliderMax}
                step={sliderStep}
                value={budget}
                aria-valuetext={formatFeeWords(budget)}
                aria-describedby="plot-fit"
                onChange={(e) => setBudget(+e.target.value)}
              />
            </div>
          </div>

          <div className="plot" id="plot" data-view={view}>
            {rows.map(({ mode: m, left, width, label, markerLeft, state, valStyle }) => (
              <div className="plot__row" key={m.modeKey} style={{ "--c": `var(--l-${m.modeKey})` } as React.CSSProperties}>
                <span className="plot__name"><i className="swatch" aria-hidden="true" />{m.name}</span>
                <span className="plot__track">
                  <span className="plot__bar" style={{ left: `${left}%`, width: `calc(${width}% + 0px)` }} />
                  <span className="plot__val" style={valStyle}>{label}</span>
                  <span className="plot__mk" style={{ left: `${markerLeft}%` }} />
                </span>
                <span className="plot__state" data-s={state}>
                  {state === "in" ? "All in budget" : state === "part" ? "Some in budget" : "Above budget"}
                </span>
              </div>
            ))}
            <div className="plot__axis" aria-hidden="true">
              <span />
              <span className="plot__ticks">
                {scale.ticks.map((t) => (
                  <span key={t} style={{ left: `${(t / scale.max) * 100}%` }}>
                    {view === "fee" ? formatFeeTick(t) : `${t} mo`}
                  </span>
                ))}
              </span>
              <span />
            </div>
          </div>
          <p className="plot__fit" id="plot-fit" aria-live="polite">
            {view === "fee"
              ? <><b>{inCount} of {rows.length} routes</b> have programmes within {formatFeeWords(budget)}.</>
              : <>Fastest: <b>Executive MBA, 12–18 months</b>. Online MBAs take <b>24 months</b>; distance can stretch to 36.</>}
          </p>

          <ul className="cost-notes">
            {notes.map((n, i) => (
              <li key={i}><b>{n.label}</b>{n.body} {n.needsVerification && <span className="flag" title="Confirm per partner before launch.">Verify</span>}</li>
            ))}
          </ul>
          <div className="costs__cta">
            <div>
              <h3>Want the exact fees for your shortlist?</h3>
              <p>Get a free fee breakdown, with EMI options, from the universities that fit your budget.</p>
            </div>
            <div className="costs__cta-btns">
              <a className="btn btn--primary" href="/contact/#enquiry">Get my fee breakdown <svg className="ico"><use href="#i-arrow" /></svg></a>
              <a className="text-link" href="https://wa.me/917350460393" target="_blank" rel="noopener"><svg className="ico"><use href="#i-wa" /></svg>Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
