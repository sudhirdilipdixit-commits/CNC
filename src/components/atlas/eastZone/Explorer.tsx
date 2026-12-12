"use client";

import { useMemo, useState } from "react";
import LeadCTAButton from "@/components/forms/LeadCTAButton";
import {
  EXPLORER_MAX_FEE,
  EXPLORER_MIN_FEE,
  MODE_LABEL,
  cityShort,
  filterAndSortExplorer,
  inr,
  type EastZoneUniversity,
  type ExplorerFilters,
  type ExplorerSort,
} from "./eastZoneLogic";

const LIMIT = 8;
const MODES: { v: ExplorerFilters["mode"]; label: string }[] = [
  { v: "all", label: "All" },
  { v: "distance", label: "Distance" },
  { v: "online", label: "Online" },
  { v: "exec", label: "Executive" },
];

export default function Explorer({ universities }: { universities: EastZoneUniversity[] }) {
  const [maxFee, setMaxFee] = useState(EXPLORER_MAX_FEE);
  const [mode, setMode] = useState<ExplorerFilters["mode"]>("all");
  const [eastOnly, setEastOnly] = useState(false);
  const [sort, setSort] = useState<ExplorerSort>("pop");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(
    () => filterAndSortExplorer(universities, { maxFee, mode, eastOnly, sort }),
    [universities, maxFee, mode, eastOnly, sort]
  );
  const shown = showAll ? filtered : filtered.slice(0, LIMIT);
  const fillPct = ((maxFee - EXPLORER_MIN_FEE) / (EXPLORER_MAX_FEE - EXPLORER_MIN_FEE)) * 100;

  const reset = () => {
    setMaxFee(EXPLORER_MAX_FEE);
    setMode("all");
    setEastOnly(false);
  };

  return (
    <section className="section explore" id="explore" aria-labelledby="explore-h">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">
            <i />
            All Universities
          </span>
          <h2 id="explore-h">Set your budget. See what fits.</h2>
          <p>
            Drag the budget, pick a mode, and the list updates. Every programme here is 2 years and open to
            graduates with 50% marks (executive programmes usually also need work experience).
          </p>
        </div>
        <div className="panel">
          <div className="controls">
            <div>
              <div className="budget__top">
                <label className="budget__label" htmlFor="budget">
                  Maximum total fee
                </label>
                <output className="budget__value" htmlFor="budget">
                  {maxFee >= EXPLORER_MAX_FEE ? "Any budget" : inr(maxFee)}
                </output>
              </div>
              <div className="range">
                <div className="range__track">
                  <span className="range__fill" style={{ "--p": `${fillPct}%` } as React.CSSProperties} />
                </div>
                <input
                  type="range"
                  id="budget"
                  min={EXPLORER_MIN_FEE}
                  max={EXPLORER_MAX_FEE}
                  step={10000}
                  value={maxFee}
                  onChange={(e) => setMaxFee(+e.target.value)}
                  aria-describedby="rangeEnds"
                />
              </div>
              <div className="range__ends" id="rangeEnds">
                <span>&#8377;50K</span>
                <span>&#8377;2.75L</span>
                <span>&#8377;5L+</span>
              </div>
            </div>
            <div className="ctl-row">
              <div className="seg pills" role="radiogroup" aria-label="Mode">
                {MODES.map((m) => (
                  <button
                    key={m.v}
                    type="button"
                    className="pill"
                    role="radio"
                    aria-checked={mode === m.v}
                    onClick={() => setMode(m.v)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <label className="cmp" style={{ minHeight: "2.5rem", borderRadius: "999px" }}>
                <input type="checkbox" checked={eastOnly} onChange={(e) => setEastOnly(e.target.checked)} />
                East-based only
              </label>
              <label className="sr-only" htmlFor="sort">
                Sort by
              </label>
              <select className="select" id="sort" value={sort} onChange={(e) => setSort(e.target.value as ExplorerSort)}>
                <option value="pop">Most enquired</option>
                <option value="asc">Fee: low to high</option>
                <option value="desc">Fee: high to low</option>
                <option value="az">Name: A to Z</option>
              </select>
            </div>
          </div>
          <div className="count">
            <p>
              Universities Matched: <b>{filtered.length}</b>
            </p>
            <p className="disclaimer" style={{ margin: 0 }}>
              Tap <b>Get details</b> for the full fee breakup and brochure.
            </p>
          </div>
          <ul className="list">
            {shown.length ? (
              shown.map((u) => (
                <li className="row" key={u._id}>
                  <div className="row__name">
                    <b>{u.universityName}</b>
                    <span>
                      <span className="chip">{MODE_LABEL[u.studyMode ?? "distance"]}</span>
                      {u.isEastZone && <span className="chip">&#9733; {cityShort(u.eastZoneCity)}</span>}
                      MBA &middot; 2 yrs
                    </span>
                  </div>
                  <div className="row__fee">
                    <strong>{inr(u.feeAmount ?? 0)}</strong>
                    <span className="feebar" aria-hidden="true">
                      <i style={{ width: `${Math.min(100, Math.max(4, ((u.feeAmount ?? 0) / EXPLORER_MAX_FEE) * 100))}%` }} />
                    </span>
                  </div>
                  <LeadCTAButton label="Get details" className="btn btn--sm" source={`east-zone-explorer-${u._id}`} />
                </li>
              ))
            ) : (
              <li className="empty">
                <p>No universities match these filters.</p>
                <button className="btn btn--sm" type="button" style={{ marginTop: ".75rem" }} onClick={reset}>
                  Reset filters
                </button>
              </li>
            )}
          </ul>
          {filtered.length > LIMIT && (
            <div className="list-foot">
              <button className="btn" type="button" onClick={() => setShowAll((a) => !a)}>
                {showAll ? "Show Fewer" : "Show All Universities"}
              </button>
            </div>
          )}
          <p className="disclaimer">
            Fees are indicative starting totals for 2026&ndash;27, taken from the CollegeNCourses listing, and can
            change. Confirm the latest fee, approval status and eligibility on the university&apos;s official website
            before paying.
          </p>
        </div>
      </div>
    </section>
  );
}
