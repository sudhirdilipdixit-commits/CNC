"use client";

import { useMemo, useState } from "react";
import type { HomepageAtlasData } from "../types";
import { BUDGET_ICON_MAP } from "../defaults";

function inr(n: number) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}
function money(v: number) {
  return v < 100000 ? inr(v) : "₹" + +(v / 100000).toFixed(2) + " lakh";
}

export default function Budget({ data, stopNumber }: { data: HomepageAtlasData["budget"]; stopNumber: number }) {
  const b = data ?? {};
  const sliderMin = b.sliderMin ?? 50000;
  const sliderMax = b.sliderMax ?? 650000;
  const sliderStep = b.sliderStep ?? 10000;
  const specs = b.specializations ?? [];
  const [value, setValue] = useState(200000);

  const fitCount = useMemo(() => specs.filter((s) => value >= (s.minFee ?? 0)).length, [specs, value]);
  const pct = ((value - sliderMin) / (sliderMax - sliderMin)) * 100;
  const mainstreamLeftPct = b.mainstreamMin != null ? ((b.mainstreamMin - sliderMin) / (sliderMax - sliderMin)) * 100 : 16.67;
  const mainstreamWidthPct = b.mainstreamMin != null && b.mainstreamMax != null
    ? ((b.mainstreamMax - b.mainstreamMin) / (sliderMax - sliderMin)) * 100
    : 16.67;

  return (
    <section className="section fees" id="fees" aria-labelledby="fees-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="fees-heading">{b.heading}</h2>
          <p>{b.subheading}</p>
        </div>
        <div className="card calm budget">
          <div className="budget__top">
            <div>
              <label htmlFor="atlas-budget" className="budget__label">Your total budget</label>
              <output htmlFor="atlas-budget" className="budget__value">{money(value)}</output>
            </div>
            <p className="budget__emi">About <b>{inr(Math.round(value / 24 / 100) * 100)}</b> a month over 24 months, before interest</p>
          </div>
          <div className="slider" style={{ "--p": `${pct}%` } as React.CSSProperties}>
            <div className="slider__track" aria-hidden="true">
              <span className="slider__band" style={{ left: `${mainstreamLeftPct}%`, width: `${mainstreamWidthPct}%` }} title="Mainstream band">
                <i>{b.mainstreamLabel}</i>
              </span>
              <span className="slider__fill" />
            </div>
            <input
              type="range"
              id="atlas-budget"
              min={sliderMin}
              max={sliderMax}
              step={sliderStep}
              value={value}
              aria-valuetext={money(value)}
              aria-describedby="atlas-budget-fit"
              onChange={(e) => setValue(+e.target.value)}
            />
          </div>
          <div className="slider__ends" aria-hidden="true"><span>{inr(sliderMin)}</span><span>{money(sliderMax)}</span></div>
          <p className="budget__fit" id="atlas-budget-fit" aria-live="polite">
            {fitCount === 0 ? (
              <>No specialization starts this low. Entry-level general MBAs from state universities start around <b>₹50,000</b>.</>
            ) : (
              <><b>{fitCount} of {specs.length}</b> specializations have programmes within {money(value)}.</>
            )}
          </p>
          <ul className="specs" aria-label="Specializations and fee ranges">
            {specs.map((s) => {
              const state = value >= (s.maxFee ?? 0) ? "fits" : value >= (s.minFee ?? 0) ? "partial" : "above";
              const label = state === "fits" ? "All programmes fit" : state === "partial" ? "Some programmes fit" : "Above your budget";
              return (
                <li key={s._key}>
                  <a className="spec" href={s.linkHref || "#"} data-state={state} style={{ "--c": "var(--p-grad)" } as React.CSSProperties}>
                    <span className="spec__icon"><svg className="ico"><use href={`#${BUDGET_ICON_MAP[s.icon || "mega"]}`} /></svg></span>
                    <span className="spec__name">{s.name}</span>
                    <span className="spec__fee">
                      {s.minFee != null && s.maxFee != null ? `${money(s.minFee)}–${money(s.maxFee).replace("₹", "")}` : ""}
                      {s.isPlaceholder && <span className="flag" title="Placeholder range — replace with verified fees.">Placeholder fee</span>}
                    </span>
                    <span className="spec__state">{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="caption budget__note">{b.note}</p>
        </div>
      </div>
    </section>
  );
}
