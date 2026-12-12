"use client";

import { useMemo, useState } from "react";
import type { SpecCard } from "../../specializationsGuideTypes";
import { FAM_LABEL, SPEC_ICON } from "../../specializationsGuideDefaults";
import { demandLabel, formatSalaryRange } from "../../specializationsGuideFormat";

type FamilyFilter = "all" | SpecCard["family"];
type SortKey = "pop" | "sal" | "dem";

const BADGE_LABEL: Record<string, string> = {
  mostChosen: "Most chosen",
  highestPay: "Highest entry pay",
  fastestGrowing: "Fastest growing",
};

function Meter({ pips }: { pips: number }) {
  return (
    <span className="meter" role="img" aria-label={`Demand ${pips} of 5`}>
      {Array.from({ length: 5 }, (_, i) => <i key={i} className={i < pips ? "on" : undefined} />)}
    </span>
  );
}

export default function Grid({ specializations, stopNumber }: { specializations: SpecCard[]; stopNumber: number }) {
  const [filter, setFilter] = useState<FamilyFilter>("all");
  const [sort, setSort] = useState<SortKey>("pop");
  const [compared, setCompared] = useState<string[]>([]);
  const [trayOpen, setTrayOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const familyCounts = useMemo(() => {
    const map = new Map<string, number>();
    specializations.forEach((s) => map.set(s.family, (map.get(s.family) ?? 0) + 1));
    return map;
  }, [specializations]);

  const filtered = useMemo(
    () => (filter === "all" ? specializations : specializations.filter((s) => s.family === filter)),
    [specializations, filter]
  );

  const sorted = useMemo(() => {
    const arr = [...filtered];
    if (sort === "sal") arr.sort((a, b) => b.salaryMaxLakh - a.salaryMaxLakh);
    else if (sort === "dem") arr.sort((a, b) => b.demandScore - a.demandScore);
    return arr; // "pop" keeps the editor's own array order
  }, [filtered, sort]);

  function toggleCompare(specId: string) {
    setCompared((prev) => {
      if (prev.includes(specId)) return prev.filter((id) => id !== specId);
      if (prev.length >= 3) { setToast("You can compare up to 3. Untick one first."); setTimeout(() => setToast(null), 2600); return prev; }
      return [...prev, specId];
    });
  }

  const comparedCards = compared.map((id) => specializations.find((s) => s.specId === id)).filter((s): s is SpecCard => !!s);

  return (
    <>
      <section className="section all" id="all" aria-labelledby="all-heading">
        <div className="wrap">
          <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
          <div className="prog-head">
            <div className="section-head">
              <h2 id="all-heading">Compare. Then explore.</h2>
              <p>Every specialization in one place, described for what it actually is. Filter by career region, sort by what matters to you, and tick up to three to compare side by side.</p>
            </div>
            <p className="caption" style={{ maxWidth: "18rem" }}>
              Salaries are indicative post-MBA CTC for 0–5 years&rsquo; experience, 2025–26 hiring.{" "}
              <span className="flag" title="Needs one cited source for all ranges (e.g. partner placement reports, Naukri/AmbitionBox).">Verify</span>
            </p>
          </div>

          <div className="toolbar">
            <div className="filters" role="group" aria-label="Filter by career region">
              <button type="button" data-f="all" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
                All <span className="n">{specializations.length}</span>
              </button>
              {(["growth", "money", "data", "ops", "people"] as const).map((fkey) => (
                <button
                  key={fkey}
                  type="button"
                  aria-pressed={filter === fkey}
                  onClick={() => setFilter((f) => (f === fkey ? "all" : fkey))}
                  style={{ "--c": `var(--f-${fkey})`, "--t": `var(--t-${fkey})` } as React.CSSProperties}
                >
                  <span className="dotc" aria-hidden="true" />{FAM_LABEL[fkey]} <span className="n">{familyCounts.get(fkey) ?? 0}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="result-row">
            <p className="result-line" aria-live="polite">
              {filter === "all" ? <>Showing <b>all {specializations.length}</b> specializations</> : (
                <>Showing <b>{sorted.length}</b> in {FAM_LABEL[filter]} · <button type="button" className="text-link" style={{ minHeight: 0, fontSize: "inherit" }} onClick={() => setFilter("all")}>Show all {specializations.length}</button></>
              )}
            </p>
            <label className="sort">Sort by
              <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                <option value="pop">Most chosen</option>
                <option value="sal">Highest salary</option>
                <option value="dem">Fastest growing</option>
              </select>
            </label>
          </div>

          <ul className="spec-grid">
            {sorted.map((s) => {
              const badgeLabel = s.badge && s.badge !== "none" ? BADGE_LABEL[s.badge] : null;
              return (
                <li key={s.specId}>
                  <article className="card sz hit" id={`spec-${s.specId}`} style={{ "--c": `var(--f-${s.family})`, "--t": `var(--t-${s.family})` } as React.CSSProperties}>
                    <div className="sz__head">
                      <div className="left"><span className="icon-tile"><svg className="ico"><use href={`#${SPEC_ICON[s.specId]}`} /></svg></span><span className="fam">{FAM_LABEL[s.family]}</span></div>
                      <button type="button" className="compare-toggle" aria-pressed={compared.includes(s.specId)} onClick={(e) => { e.preventDefault(); toggleCompare(s.specId); }}>
                        <span className="box"><svg className="ico"><use href="#i-check" /></svg></span>Compare<span className="sr-only"> {s.name}</span>
                      </button>
                    </div>
                    <div className="sz__body">
                      <h3><a href={`/specializations-guide/${s.routeSlug}/`}>{s.name}</a></h3>
                      {badgeLabel && (
                        <>
                          <span className={`badge${s.badge !== "mostChosen" ? " badge--rise" : ""}`}>{badgeLabel}</span>{" "}
                          {s.badgeNeedsVerification && <span className="flag" title="Needs a source before launch.">Source needed</span>}
                        </>
                      )}
                      <p className="desc">{s.description}</p>
                      <dl className="facts">
                        <div><dt>Post-MBA salary</dt><dd>{formatSalaryRange(s.salaryMinLakh, s.salaryMaxLakh)} {s.salaryNeedsVerification && <span className="flag" title="Confirm source and experience band.">Verify</span>}</dd></div>
                        <div><dt>Demand</dt><dd><Meter pips={s.demandPips} /> <span className="sr-only">{demandLabel(s.demandPips)}</span></dd></div>
                        <div><dt>Best for</dt><dd>{s.bestFor}</dd></div>
                      </dl>
                      {!!s.roles?.length && (
                        <ul className="roles" aria-label="Typical roles">{s.roles.map((r) => <li key={r}>{r}</li>)}</ul>
                      )}
                      <span className="go" aria-hidden="true">Explore {s.name} <svg className="ico"><use href="#i-arrow" /></svg></span>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
          <p className="grid-note"><svg className="ico" style={{ width: "1rem", height: "1rem" }}><use href="#i-help" /></svg>Can&rsquo;t decide between two? Tick <b style={{ color: "var(--navy)" }}>Compare</b> on each card. Your shortlist opens at the bottom of the screen.</p>
        </div>
      </section>

      <div className="tray" role="region" aria-label="Compare specializations" hidden={compared.length === 0}>
        <div className="tray__bar">
          <p><b>{compared.length}</b> of 3 selected</p>
          <button type="button" className="tray__clear" onClick={() => setCompared([])}>Clear</button>
          <button type="button" className="btn btn--primary btn--sm" disabled={compared.length < 2} aria-expanded={trayOpen} onClick={() => setTrayOpen((o) => !o)}>
            {trayOpen ? "Hide" : compared.length < 2 ? "Pick one more" : "Compare"}
          </button>
        </div>
        {trayOpen && (
          <div className="tray__table">
            <div className="tray__scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Detail</span></th>
                    {comparedCards.map((s) => (
                      <th key={s.specId} scope="col" data-f={s.family} style={{ "--c": `var(--f-${s.family})` } as React.CSSProperties}>{s.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Region</th>{comparedCards.map((s) => <td key={s.specId}>{FAM_LABEL[s.family]}</td>)}</tr>
                  <tr><th scope="row">Salary</th>{comparedCards.map((s) => <td key={s.specId}>{formatSalaryRange(s.salaryMinLakh, s.salaryMaxLakh)}</td>)}</tr>
                  <tr><th scope="row">Demand</th>{comparedCards.map((s) => <td key={s.specId}><Meter pips={s.demandPips} /> {demandLabel(s.demandPips)}</td>)}</tr>
                  <tr><th scope="row">Best for</th>{comparedCards.map((s) => <td key={s.specId}>{s.bestFor}</td>)}</tr>
                  <tr><th scope="row">Typical roles</th>{comparedCards.map((s) => <td key={s.specId}>{s.roles?.map((r, i) => <span key={r}>{i > 0 && <br />}{r}</span>)}</td>)}</tr>
                </tbody>
              </table>
            </div>
            <div className="tray__cta"><span>Still torn? A counsellor can weigh these against your CV.</span><a className="btn btn--sm" href="/contact/#enquiry">Talk it through, free</a></div>
          </div>
        )}
      </div>
      <div className="toast" role="status" style={{ opacity: toast ? 1 : 0 }}>{toast}</div>
    </>
  );
}
