"use client";

import { useMemo, useState } from "react";
import LeadCTAButton from "@/components/forms/LeadCTAButton";
import {
  EXPLORER_MAX_FEE,
  EXPLORER_MIN_FEE,
  filterAndSortExplorer,
  inr,
  type ExplorerFilters,
  type ExplorerSort,
  type UniEntry,
} from "./mbaMarketingLogic";

const LIMIT = 8;
const MODES: { v: ExplorerFilters["mode"]; label: string }[] = [
  { v: "all", label: "All" },
  { v: "Distance", label: "Distance" },
  { v: "Online", label: "Online" },
];

export default function Explorer({ universe }: { universe: UniEntry[] }) {
  const [maxFee, setMaxFee] = useState(EXPLORER_MAX_FEE);
  const [mode, setMode] = useState<ExplorerFilters["mode"]>("all");
  const [sort, setSort] = useState<ExplorerSort>("pop");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => filterAndSortExplorer(universe, { maxFee, mode, sort }), [universe, maxFee, mode, sort]);
  const shown = showAll ? filtered : filtered.slice(0, LIMIT);
  const fillPct = ((maxFee - EXPLORER_MIN_FEE) / (EXPLORER_MAX_FEE - EXPLORER_MIN_FEE)) * 100;
  const filteredActive = maxFee < EXPLORER_MAX_FEE || mode !== "all";

  const reset = () => {
    setMaxFee(EXPLORER_MAX_FEE);
    setMode("all");
  };

  return (
    <section className="section explore" id="explore" aria-labelledby="explore-h">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">
            <i />
            All universities
          </span>
          <h2 id="explore-h">Compare all universities by budget and mode.</h2>
          <p>
            Drag the budget, pick a mode, and the list updates. Every programme here is 2 years and open to graduates
            of any stream with 50% marks.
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
                  {maxFee >= EXPLORER_MAX_FEE ? inr(EXPLORER_MAX_FEE) : inr(maxFee)}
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
                  step={5000}
                  value={maxFee}
                  onChange={(e) => setMaxFee(+e.target.value)}
                  aria-describedby="rangeEnds"
                />
              </div>
              <div className="range__ends" id="rangeEnds">
                <span>&#8377;15K</span>
                <span>&#8377;2L</span>
                <span>&#8377;4L</span>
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
            <p id="countLine">
              {filteredActive ? (
                <>
                  <b>{filtered.length}</b> {filtered.length === 1 ? "university matches" : "universities match"}
                </>
              ) : (
                <>
                  Showing <b>all universities</b>
                </>
              )}
            </p>
            <p className="disclaimer" style={{ margin: 0 }}>
              Tap <b>Get details</b> for free counselling, the full fee breakup and brochure.
            </p>
          </div>
          <ul className="list">
            {shown.length ? (
              shown.map((u) => (
                <li className="row" key={u.id}>
                  <div className="row__name">
                    <b>{u.name}</b>
                    <span>
                      <span className={`chip chip--${u.mode[0].toLowerCase()}`}>{u.mode}</span>
                      {u.programme} &middot; Marketing &middot; 2 yrs
                    </span>
                  </div>
                  <div className="row__fee">
                    <strong>{inr(u.fee)}</strong>
                    <span className="feebar" aria-hidden="true">
                      <i style={{ width: `${Math.max(4, u.fee / 4000)}%` }} />
                    </span>
                  </div>
                  <LeadCTAButton label="Get details" className="btn btn--sm" source={`mba-marketing-explorer-${u.id}`} />
                </li>
              ))
            ) : (
              <li className="empty">
                <p>
                  No universities under {inr(maxFee)} in {mode} mode.
                </p>
                <button className="btn btn--sm" type="button" style={{ marginTop: ".75rem" }} onClick={reset}>
                  Reset filters
                </button>
              </li>
            )}
          </ul>
          {filtered.length > LIMIT && (
            <div className="list-foot">
              <button className="btn" type="button" onClick={() => setShowAll((a) => !a)}>
                {showAll ? "Show fewer" : "Show all universities"}
              </button>
            </div>
          )}
          <p className="disclaimer">
            Fees are indicative total programme fees for 2026&ndash;27, taken from public sources, and can change.
            Confirm the latest fee, approval status and eligibility on the university&apos;s official website before
            paying. University names are trademarks of their owners and are used for identification only.
          </p>
        </div>
      </div>
    </section>
  );
}
