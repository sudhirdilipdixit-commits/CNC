"use client";

import { useEffect, useMemo, useState } from "react";
import LeadCTAButton from "@/components/forms/LeadCTAButton";
import { MODE_LABEL, cityShort, feeShort, inr, perMonth, sortTopTen, type LbSort, type TopTenEntry } from "./eastZoneLogic";

const SORTS: { v: LbSort; label: string }[] = [
  { v: "rank", label: "Our ranking" },
  { v: "fee", label: "Lowest fee" },
  { v: "east", label: "East-based first" },
  { v: "online", label: "Live online first" },
];

export default function Top10({ topTen }: { topTen: TopTenEntry[] }) {
  const [sort, setSort] = useState<LbSort>("rank");
  const [cmp, setCmp] = useState<Set<string>>(new Set());
  const [showCompare, setShowCompare] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const ranked = useMemo(
    () => topTen.map((t, i) => ({ ...t, rank: i + 1 })),
    [topTen]
  );
  const rows = useMemo(() => sortTopTen(ranked, sort), [ranked, sort]);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const toggleCompare = (id: string, checked: boolean) => {
    setCmp((prev) => {
      if (checked && prev.size >= 3) {
        flash("You can compare up to 3 at a time.");
        return prev;
      }
      const next = new Set(prev);
      checked ? next.add(id) : next.delete(id);
      return next;
    });
  };

  const clearCompare = () => {
    setCmp(new Set());
    setShowCompare(false);
  };

  const closeCompare = () => setShowCompare(false);

  useEffect(() => {
    if (!showCompare) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCompare();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [showCompare]);

  const compareList = useMemo(
    () => ranked.filter((r) => cmp.has(r.university._id)).map((r) => r.university),
    [ranked, cmp]
  );

  const openCompare = () => {
    if (cmp.size < 2) {
      flash("Pick at least 2 universities to compare.");
      return;
    }
    setShowCompare(true);
  };

  const minFee = compareList.length ? Math.min(...compareList.map((u) => u.feeAmount ?? Infinity)) : 0;

  return (
    <section className="section top10" id="top10" aria-labelledby="top10-h">
      <div className="wrap">
        <div className="section-head section-head--row">
          <div>
            <span className="eyebrow">
              <i />
              The East Zone Top 10 &middot; 2026&ndash;27
            </span>
            <h2 id="top10-h">Ten distance MBAs worth your shortlist.</h2>
            <p>
              A balanced ranking for working professionals in the East: well-known names across every budget, with
              the region&apos;s own universities marked. Fees are total programme fees.
            </p>
          </div>
          <a className="text-link" href="#explore">
            Compare all universities
            <svg className="ico">
              <use href="#i-arrow" />
            </svg>
          </a>
        </div>
        <p className="method">
          <b>How we ranked:</b>
          <span className="chip">Approval status</span>
          <span className="chip">Total fee</span>
          <span className="chip">Study mode</span>
          <span className="chip">Access from the East</span>
          <span className="chip">Student enquiries</span>
        </p>

        <div className="lb-bar">
          <div className="seg pills" role="radiogroup" aria-label="Sort the Top 10">
            <span className="lbl">Sort:</span>
            {SORTS.map((s) => (
              <button
                key={s.v}
                type="button"
                className="pill"
                role="radio"
                aria-checked={sort === s.v}
                onClick={() => setSort(s.v)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p style={{ fontSize: "0.8125rem", color: "var(--muted)", display: "flex", gap: "0.4rem", alignItems: "center" }}>
            <svg className="ico" style={{ width: "1rem", height: "1rem" }}>
              <use href="#i-scale" />
            </svg>
            Tick up to 3 to compare
          </p>
        </div>

        <ol className="lb">
          {rows.map((row) => {
            const u = row.university;
            const picked = cmp.has(u._id);
            const rankClass = sort === "rank" && row.rank <= 3 ? ` r${row.rank}` : "";
            return (
              <li key={u._id} className={`lb-card${rankClass}${picked ? " picked" : ""}`}>
                <div className="lb-top">
                  <span className="lb-rank" aria-label={`Rank ${row.rank}`}>
                    <b>{String(row.rank).padStart(2, "0")}</b>
                    {row.rank === 1 ? "Top pick" : ""}
                  </span>
                  <span className="lb-chips">
                    <span className="chip">{MODE_LABEL[u.studyMode ?? "distance"]}</span>
                    {u.isEastZone && <span className="chip">&#9733; {cityShort(u.eastZoneCity)}</span>}
                  </span>
                </div>
                <div className="lb-body">
                  <h3>{u.universityName}</h3>
                  <p className="lb-sub">
                    {u.isEastZone ? `${u.eastZoneCity} · ` : ""}2 yrs &middot;{" "}
                    {u.studyMode === "exec" ? "Work exp. usually needed" : "Graduates, 50%"}
                  </p>
                  <div className="lb-fee">
                    <div>
                      <small>Total fee from</small>
                      <b>{inr(u.feeAmount ?? 0)}</b>
                    </div>
                    <div className="emi">
                      <strong>&asymp; {perMonth(u.feeAmount ?? 0)}/mo</strong>over 24 months
                    </div>
                  </div>
                  <p className="lb-why">{row.why}</p>
                  <ul className="lb-acc" aria-label="Approvals as published">
                    {(u.approvedBy ?? []).map((a, i) => (
                      <li key={i}>{a.trim()}</li>
                    ))}
                  </ul>
                  <div className="lb-cta">
                    <LeadCTAButton label="Get fee breakup" className="btn btn--primary btn--sm" source={`east-zone-top10-${u._id}`} />
                    <label className="cmp">
                      <input
                        type="checkbox"
                        checked={picked}
                        onChange={(e) => toggleCompare(u._id, e.target.checked)}
                      />
                      Compare
                    </label>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="lb-foot">
          <p className="disclaimer" style={{ margin: 0, maxWidth: "44rem" }}>
            Fees are indicative 2026&ndash;27 totals from public sources and can change. Approvals are shown as
            published by each university; we re-check UGC-DEB status for your intake. University names are
            trademarks of their owners.
          </p>
          <LeadCTAButton label="Get Free Counselling" className="btn btn--primary" source="east-zone-top10-footer" />
        </div>
      </div>

      <div className={`tray${cmp.size > 0 ? " show" : ""}`} role="region" aria-label="Compare universities">
        <div className="tray__names">
          <b>{cmp.size === 1 ? "1 selected · pick 1 or 2 more" : `${cmp.size} selected`}</b>
          <span>{compareList.map((u) => u.universityName).join(" · ")}</span>
        </div>
        <button className="clr" type="button" onClick={clearCompare}>
          Clear
        </button>
        <button className="btn btn--primary btn--sm" type="button" onClick={openCompare}>
          <svg className="ico">
            <use href="#i-scale" />
          </svg>
          Compare
        </button>
      </div>

      <div className={`toast${toast ? " show" : ""}`} role="status">
        {toast}
      </div>

      {showCompare && compareList.length > 0 && (
        <div
          className="modal-backdrop open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cmpModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCompare();
          }}
        >
          <div className="modal cmp-modal" role="document">
            <div className="modal-header">
              <button type="button" className="modal-close" aria-label="Close" onClick={closeCompare}>
                &times;
              </button>
              <h2 id="cmpModalTitle">Compare universities</h2>
              <p>{compareList.length} selected</p>
            </div>
            <div className="modal-body">
              <div style={{ overflowX: "auto" }}>
                <table className="cmp-table">
                  <thead>
                    <tr>
                      <th scope="col" />
                      {compareList.map((u) => (
                        <th scope="col" key={u._id}>
                          {u.universityName}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Total fee</th>
                      {compareList.map((u) => (
                        <td key={u._id} className={u.feeAmount === minFee ? "best" : ""}>
                          {inr(u.feeAmount ?? 0)}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Per month</th>
                      {compareList.map((u) => (
                        <td key={u._id} className={u.feeAmount === minFee ? "best" : ""}>
                          {perMonth(u.feeAmount ?? 0)}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Mode</th>
                      {compareList.map((u) => (
                        <td key={u._id}>{MODE_LABEL[u.studyMode ?? "distance"]}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Based in</th>
                      {compareList.map((u) => (
                        <td key={u._id}>{u.isEastZone ? cityShort(u.eastZoneCity) : "Outside East"}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Approvals</th>
                      {compareList.map((u) => (
                        <td key={u._id} style={{ fontWeight: 600 }}>
                          {(u.approvedBy ?? []).map((a) => a.trim()).join(", ")}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop: "1.25rem" }}>
                <LeadCTAButton
                  label="Get Free Counselling on These"
                  className="btn btn--primary btn--block"
                  source="east-zone-top10-compare-modal"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
