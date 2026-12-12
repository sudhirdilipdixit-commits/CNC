"use client";

import { useEffect, useRef, useState } from "react";
import { SAL, SAL_LEVEL_SUB, SAL_LEVELS, SAL_MODE_COLORS, SAL_MODE_NAMES, SAL_NOTES } from "../marketingGuideData";
import { band, lpa, salaryX, SAL_TICKS } from "../marketingGuideLogic";

const MODE_SEG: { label: string; modeIndex: 0 | 1 | 2; color: string }[] = [
  { label: "Online / Distance", modeIndex: 0, color: "var(--l-online)" },
  { label: "Executive, Tier 2", modeIndex: 2, color: "#c7ead5" },
  { label: "Executive, Tier 1", modeIndex: 1, color: "var(--l-exec)" },
];

export default function Salary({ stopNumber }: { stopNumber: number }) {
  const [salMode, setSalMode] = useState<0 | 1 | 2>(0);
  const [tableOpen, setTableOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState<number | null>(null);
  const [flip, setFlip] = useState<boolean[]>(() => SAL_LEVELS.map(() => false));
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const valueRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    function computeFlip() {
      setFlip(
        SAL_LEVELS.map((_, i) => {
          const bar = barRefs.current[i];
          const value = valueRefs.current[i];
          const track = bar?.parentElement;
          if (!bar || !value || !track) return false;
          const range = SAL[salMode][i];
          const hi = range[1] == null ? 150 : range[1];
          const tw = track.offsetWidth;
          return (salaryX(hi) / 100) * tw + value.offsetWidth + 10 > tw;
        })
      );
    }
    computeFlip();
    window.addEventListener("resize", computeFlip);
    return () => window.removeEventListener("resize", computeFlip);
  }, [salMode]);

  return (
    <section className="section sal calm" id="salary" aria-labelledby="sal-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="sal-heading">What it pays, by experience.</h2>
          <p>Salary bands in India for 2026–27. Pick a mode to see how the range moves. Location, employer and domain can shift these by 30–60%.</p>
        </div>
        <div className="card panel">
          <div className="sal__controls">
            <div className="seg" role="radiogroup" aria-label="Programme type">
              {MODE_SEG.map((m) => (
                <button
                  key={m.modeIndex}
                  type="button"
                  role="radio"
                  aria-checked={salMode === m.modeIndex}
                  tabIndex={salMode === m.modeIndex ? 0 : -1}
                  style={{ "--c": m.color } as React.CSSProperties}
                  onClick={() => { setTipIndex(null); setSalMode(m.modeIndex); }}
                  onKeyDown={(e) => {
                    const i = MODE_SEG.findIndex((x) => x.modeIndex === m.modeIndex);
                    let j = -1;
                    if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % MODE_SEG.length;
                    if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + MODE_SEG.length) % MODE_SEG.length;
                    if (j === -1) return;
                    e.preventDefault();
                    setTipIndex(null); setSalMode(MODE_SEG[j].modeIndex);
                  }}
                >
                  <i aria-hidden="true" />{m.label}
                </button>
              ))}
            </div>
            <button type="button" className="text-link viewtoggle" aria-expanded={tableOpen} aria-controls="sal-table" onClick={() => setTableOpen((o) => !o)}>
              {tableOpen ? "Hide table" : "Show all as a table"}
            </button>
          </div>

          <div className="chart" id="sal-chart" aria-describedby="sal-desc">
            <p className="sr-only" id="sal-desc">Annual salary ranges in lakh rupees per year by years of experience, drawn on a logarithmic scale. The full data is available as a table.</p>
            <div>
              {SAL_LEVELS.map((level, i) => {
                const range = SAL[salMode][i];
                const hi = range[1] == null ? 150 : range[1];
                const left = salaryX(range[0]);
                const width = salaryX(hi) - left;
                const open = range[1] == null;
                return (
                  <div className="chart__row" key={level}>
                    <div className="chart__lbl"><b>{level}</b>{SAL_LEVEL_SUB[i]}</div>
                    <div className="sal-track">
                      {SAL_TICKS.map((t) => <span key={t} className="grid-l" style={{ left: `${salaryX(t)}%` }} />)}
                      <span
                        className={`bar${flip[i] ? " flip" : ""}`}
                        tabIndex={0}
                        ref={(el) => { barRefs.current[i] = el; }}
                        style={{
                          left: `${left}%`,
                          width: `${width}%`,
                          background: open ? `linear-gradient(90deg,${SAL_MODE_COLORS[salMode]} 55%, transparent)` : SAL_MODE_COLORS[salMode],
                        }}
                        aria-label={`${level}, ${SAL_MODE_NAMES[salMode]}: ${band(range)}`}
                        onMouseEnter={() => setTipIndex(i)}
                        onFocus={() => setTipIndex(i)}
                        onMouseLeave={() => setTipIndex(null)}
                        onBlur={() => setTipIndex(null)}
                      >
                        <span className="bar__v" ref={(el) => { valueRefs.current[i] = el; }}>{band(range)}</span>
                      </span>
                      {tipIndex === i && (
                        <div className="tip show" role="status" style={{ left: `${(left + salaryX(hi)) / 2}%`, transform: "translateX(-50%)" }}>
                          <b>{band(range)}</b>{level} · {SAL_MODE_NAMES[salMode]}
                          {salMode !== 0 && <><br />Online / Distance: {band(SAL[0][i])}</>}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="sal-axis">
              {SAL_TICKS.map((t) => <span key={t} style={{ left: `${salaryX(t)}%` }}>{lpa(t)}{t < 100 ? " L" : ""}</span>)}
            </div>
            <p className="axis-note"><span>₹ lakh per year (LPA). Log scale, so each step doubles.</span><span>Hover or focus a bar for detail.</span></p>
          </div>

          <div className="sal-table" id="sal-table" hidden={!tableOpen}>
            <table>
              <caption className="sr-only">Marketing MBA salary bands 2026–27, LPA</caption>
              <thead><tr><th scope="col">Experience</th><th scope="col" className={salMode === 0 ? "on" : undefined}>Online / Distance</th><th scope="col" className={salMode === 2 ? "on" : undefined}>Executive, Tier 2</th><th scope="col" className={salMode === 1 ? "on" : undefined}>Executive, Tier 1</th></tr></thead>
              <tbody>
                {SAL_LEVELS.map((level, i) => (
                  <tr key={level}>
                    <th scope="row">{level}</th>
                    <td className={salMode === 0 ? "on" : undefined}>{band(SAL[0][i])}</td>
                    <td className={salMode === 2 ? "on" : undefined}>{band(SAL[2][i])}</td>
                    <td className={salMode === 1 ? "on" : undefined}>{band(SAL[1][i])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="sal-notes">
            {SAL_NOTES.map((n) => <li key={n.value}><b>{n.value}</b>{n.label}</li>)}
          </ul>
          <p className="src">Sources: CollegeNCourses counsellor tracking, AmbitionBox, Naukri JobSpeak Q3 2025, LinkedIn Salary India 2025. <span className="flag" title="Refresh with 2026 data before launch.">2025 data</span></p>
        </div>
      </div>
    </section>
  );
}
