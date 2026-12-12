"use client";

import LeadCTAButton from "@/components/forms/LeadCTAButton";
import { CITIES, CITY_ORDER, LABEL, LINES } from "./eastZoneData";
import { feeShort, type EastZoneUniversity } from "./eastZoneLogic";

interface EastLineMapProps {
  universities: EastZoneUniversity[];
  city: string;
  onCityChange: (city: string) => void;
}

function seg(p: { x: number; y: number }, q: { x: number; y: number }) {
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  if (!dx || !dy) return `L${q.x} ${q.y}`;
  const d = Math.min(Math.abs(dx), Math.abs(dy));
  const mx = p.x + Math.sign(dx) * d;
  const my = p.y + Math.sign(dy) * d;
  return `L${mx} ${my} L${q.x} ${q.y}`;
}

function localUnis(cityId: string, universities: EastZoneUniversity[]) {
  const match = CITIES[cityId]?.matchCity;
  if (!match) return [];
  return universities.filter((u) => u.isEastZone && u.eastZoneCity?.includes(match));
}

export default function EastLineMap({ universities, city, onCityChange }: EastLineMapProps) {
  const onlineCount = universities.filter((u) => u.studyMode === "online").length;
  const current = city && CITIES[city] ? city : "";
  const C = current ? CITIES[current] : null;
  const local = current ? localUnis(current, universities) : [];

  return (
    <section className="section eline-sec" id="eline" aria-labelledby="eline-h">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">
            <i />
            The East Line
          </span>
          <h2 id="eline-h">Study from your own city. No move to Pune or Bengaluru.</h2>
          <p>
            Tap your station to see which universities are based nearby, what employers there hire for, and how
            you&apos;d study from home.
          </p>
        </div>
        <div className="eline-grid">
          <div className="card map-card">
            <svg viewBox="0 0 640 430" role="group" aria-label="Schematic map of cities in East India">
              {Object.values(LINES).map((L, li) => {
                const pts = L.pts.map((id) => CITIES[id]);
                const d =
                  "M" +
                  pts[0].x +
                  " " +
                  pts[0].y +
                  " " +
                  pts
                    .slice(1)
                    .map((q, i) => seg(pts[i], q))
                    .join(" ");
                return (
                  <g key={li}>
                    <path d={d} fill="none" stroke="#142b4a" strokeWidth={15} strokeLinejoin="round" strokeLinecap="round" />
                    <path d={d} fill="none" style={{ stroke: L.color }} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
                  </g>
                );
              })}
              <text x={24} y={410} style={{ font: "700 11px var(--body)", fill: "#555c6a", letterSpacing: "0.08em" }}>
                EAST LINE &middot; CNC
              </text>
              {CITY_ORDER.map((id) => {
                const cc = CITIES[id];
                const [lx, ly, an] = LABEL[id];
                const unis = localUnis(id, universities);
                const hasU = unis.length > 0;
                const inter = cc.lines.length > 1;
                const uName = hasU ? unis[0].universityName : "";
                return (
                  <g
                    key={id}
                    className={`stn${current === id ? " on" : ""}`}
                    tabIndex={0}
                    role="button"
                    aria-label={`${cc.n}, ${cc.st}${hasU ? `, ${uName} based here` : ""}`}
                    onClick={() => onCityChange(id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onCityChange(id);
                      }
                    }}
                  >
                    <circle className="halo" cx={cc.x} cy={cc.y} r={22} />
                    {hasU ? (
                      <>
                        <rect className="uni" x={cc.x - 11} y={cc.y - 11} width={22} height={22} rx={5} />
                        <circle className="dot" cx={cc.x} cy={cc.y} r={5} />
                      </>
                    ) : (
                      <circle className="dot" cx={cc.x} cy={cc.y} r={inter ? 10 : 8} />
                    )}
                    <text x={cc.x + lx} y={cc.y + ly} textAnchor={an}>
                      {cc.n}
                    </text>
                    {hasU && uName !== cc.n && (
                      <text className="sub" x={cc.x + lx} y={cc.y + ly + 13} textAnchor={an}>
                        {uName}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            <div className="map-legend" aria-hidden="true">
              <span>
                <i className="ln" style={{ background: "var(--line-a)" }} />
                Gangetic line
              </span>
              <span>
                <i className="ln" style={{ background: "var(--line-b)", boxShadow: "inset 0 0 0 1.5px var(--navy)" }} />
                Hills line
              </span>
              <span>
                <i className="ln" style={{ background: "var(--line-c)" }} />
                North-East line
              </span>
              <span>
                <i className="u" />
                University based here
              </span>
              <span>Schematic, not to scale</span>
            </div>
          </div>
          <div className="card stn-card" aria-live="polite">
            {C && (
              <div className="reveal-in">
                <p className="k">
                  <i />
                  {C.st}
                </p>
                <h3>{C.n}</h3>
                <p className="sector">{C.sector}</p>
                <h4>Universities based here</h4>
                <ul className="stn-unis">
                  {local.length ? (
                    local.map((u) => (
                      <li key={u._id}>
                        {u.universityName}
                        <span>{feeShort(u.feeAmount ?? 0)}</span>
                      </li>
                    ))
                  ) : (
                    <li className="none">
                      None of our 30 are based in {C.n}, so most students here pick an online MBA and study from
                      home.
                    </li>
                  )}
                </ul>
                <p className="also">Plus {onlineCount} online MBAs you can study from {C.n} with exams from home.</p>
                <LeadCTAButton
                  label="Send Me Full List"
                  className="btn btn--primary btn--block"
                  source={`east-zone-map-${current}`}
                />
              </div>
            )}
          </div>
        </div>
        <div className="stn-chips" role="radiogroup" aria-label="Choose your city">
          {CITY_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              className="pill"
              role="radio"
              aria-checked={current === id}
              onClick={() => onCityChange(id)}
            >
              {CITIES[id].n}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
