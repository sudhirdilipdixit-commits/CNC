"use client";

import { useMemo, useState } from "react";
import { MODE_LABEL, TOP10, type ProgMode } from "../marketingGuideData";
import { formatFee } from "../marketingGuideLogic";

type Filter = "all" | ProgMode;
type Sort = "rank" | "fee-asc" | "fee-desc";

const FILTERS: { key: Filter; label: string; color?: string; tint?: string }[] = [
  { key: "all", label: "All" },
  { key: "online", label: "Online", color: "var(--l-online)", tint: "var(--t-online)" },
  { key: "distance", label: "Distance", color: "var(--l-distance)", tint: "var(--t-distance)" },
  { key: "exec", label: "Executive", color: "var(--l-exec)", tint: "var(--t-exec)" },
];

export default function Top10({ stopNumber }: { stopNumber: number }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("rank");

  const list = useMemo(() => {
    const arr = [...TOP10];
    if (sort === "fee-asc") arr.sort((a, b) => a.feeLakh - b.feeLakh);
    else if (sort === "fee-desc") arr.sort((a, b) => b.feeLakh - a.feeLakh);
    else arr.sort((a, b) => a.rank - b.rank);
    return arr;
  }, [sort]);

  return (
    <section className="section top10" id="top10" aria-labelledby="t10-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="t10-head">
          <div className="section-head">
            <h2 id="t10-heading">Ten programmes worth a look.</h2>
            <p>Chosen on approvals, curriculum, fees and what our students tell us after enrolling. Filter by mode or sort by fee.</p>
          </div>
        </div>
        <div className="t10-tools">
          <div className="filters" role="group" aria-label="Filter by mode">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                style={f.color ? ({ "--c": f.color, "--t": f.tint } as React.CSSProperties) : undefined}
                onClick={() => setFilter(f.key)}
              >
                {f.color && <i aria-hidden="true" />}{f.label}
              </button>
            ))}
          </div>
          <label className="sorter">Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="rank">Our ranking</option>
              <option value="fee-asc">Fee, low to high</option>
              <option value="fee-desc">Fee, high to low</option>
            </select>
          </label>
        </div>
        <div className="t10">
          <div className="t10__scroll">
            <table>
              <caption className="sr-only">Top 10 Marketing MBA programmes, 2026–27</caption>
              <thead><tr><th scope="col">Programme</th><th scope="col">Mode</th><th scope="col">Duration</th><th scope="col">Total fee</th><th scope="col">Why it&rsquo;s here</th></tr></thead>
              <tbody>
                {list.map((p) => {
                  const ml = MODE_LABEL[p.mode];
                  const hidden = filter !== "all" && filter !== p.mode;
                  return (
                    <tr key={p.name} hidden={hidden}>
                      <th scope="row" className="prog-n"><b>{p.rank}. {p.name}</b><span>{p.university}</span></th>
                      <td><span className={`mode-pill ${ml.cls}`}>{ml.label}</span></td>
                      <td>{p.duration}</td>
                      <td className="fee">₹{formatFee(p.feeLakh)} L</td>
                      <td className="strength">{p.strength}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <div className="t10-foot">
          <span className="badge"><svg className="ico"><use href="#i-eyeoff" /></svg>Not paid or sponsored.</span>
          <span>Fees are total programme fees for 2026–27. <span className="flag" title="Fees carried over from the 2025 review. Confirm 2026–27 fees with each university before launch.">Verify</span></span>
        </div>
      </div>
    </section>
  );
}
