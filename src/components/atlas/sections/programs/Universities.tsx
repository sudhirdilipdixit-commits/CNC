"use client";

import { useState } from "react";
import type { ProgramsPageData } from "../../programsTypes";
import { DEFAULT_PROGRAMS_PAGE, MODE_NAME } from "../../programsDefaults";

const VERIFIED_LABEL = "Verified on UGC-DEB list · Jul 2026";
const GRID_STEP = 28;
const GRID_MAX = 580;

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
}

export default function Universities({
  data,
  stopNumber,
}: {
  data: ProgramsPageData["universities"];
  stopNumber: number;
}) {
  const u = data ?? {};
  const defaults = DEFAULT_PROGRAMS_PAGE.universities!;
  const heading = u.heading || defaults.heading;
  const cities = u.cities?.length ? u.cities : defaults.cities!;

  const [selected, setSelected] = useState(() => Math.min(4, cities.length - 1));
  const [animate, setAnimate] = useState(false);
  const city = cities[selected];

  function pick(i: number) {
    setSelected(i);
    setAnimate(true);
  }

  const dots: number[] = [];
  for (let v = 20; v <= GRID_MAX; v += GRID_STEP) dots.push(v);

  return (
    <section className="section unis" id="universities" aria-labelledby="unis-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="unis-heading">{heading}</h2>
          <p>Ten universities, from Punjab to Karnataka. Every one checked against the UGC-DEB list as of July 2026. <span className="flag" title="Re-check before each intake; approvals are granted per academic year.">Re-verify each intake</span></p>
        </div>

        <div className="unis__grid">
          <div className="netmap">
            <svg viewBox="0 0 560 600" aria-hidden="true" focusable="false">
              <rect width="560" height="600" fill="#fffdf6" />
              <g fill="#142b4a" fillOpacity=".13">
                {dots.map((x) => dots.map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r={1.6} />))}
              </g>
              <path d="M150 90 H270 L370 190 V480 L330 520 H190" fill="none" stroke="#142b4a" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M150 90 H270 L370 190 V480 L330 520 H190" fill="none" stroke="#f4c542" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M110 370 H150 L200 420 H370" fill="none" stroke="#142b4a" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M110 370 H150 L200 420 H370" fill="none" stroke="#8db8f2" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
              <g transform="translate(150 112)"><rect width="150" height="24" rx="12" fill="#fff" stroke="#142b4a" strokeWidth={2} /><rect x={8} y={8} width={20} height={8} rx={4} fill="#f4c542" stroke="#142b4a" strokeWidth={1.5} /><text x={36} y={16.5} className="lbl-line">North–South line</text></g>
              <g transform="translate(40 318)"><rect width="100" height="24" rx="12" fill="#fff" stroke="#142b4a" strokeWidth={2} /><rect x={8} y={8} width={20} height={8} rx={4} fill="#8db8f2" stroke="#142b4a" strokeWidth={1.5} /><text x={36} y={16.5} className="lbl-line">West line</text></g>
              <g transform="translate(490 290)"><circle r={24} fill="#fff" stroke="#142b4a" strokeWidth={2} /><path d="M0 -19 5 0h-10Z" fill="#142b4a" /><path d="M0 19 -5 0h10Z" fill="#fff" stroke="#142b4a" strokeWidth={1.5} /><text y={-30} textAnchor="middle" className="lbl-line">N</text></g>
            </svg>
            <div id="stations">
              {cities.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  className={`stn${(c.universities?.length ?? 0) > 1 ? " ix" : ""}`}
                  data-side={c.side}
                  style={{ left: `${(c.x / 560) * 100}%`, top: `${(c.y / 600) * 100}%` }}
                  aria-pressed={selected === i}
                  aria-label={`${c.name}, ${c.universities?.length ?? 0} ${(c.universities?.length ?? 0) > 1 ? "universities" : "university"}`}
                  onClick={() => pick(i)}
                >
                  <i /><b>{c.name}</b>
                </button>
              ))}
            </div>
            <div className="netmap__legend" aria-hidden="true"><span><i />One university</span><span><i className="ix" />Two universities</span></div>
            <p className="netmap__note">Schematic. Not to scale.</p>
          </div>

          <div
            className={`card stn-panel${animate ? " swap" : ""}`}
            id="stn-panel"
            aria-live="polite"
            onAnimationEnd={() => setAnimate(false)}
          >
            {city && (
              <>
                <p className="stn-panel__k">
                  <span>Station {selected + 1} of {cities.length}</span>
                  <span>{city.universities?.length ?? 0} {(city.universities?.length ?? 0) > 1 ? "universities" : "university"}</span>
                </p>
                <h3>{city.name}</h3>
                <p>{city.region}</p>
                {city.universities?.map((uni) => (
                  <div className="uni-card" key={uni.name}>
                    <div><h4>{uni.name}</h4><p className="sub">{uni.shortName}</p></div>
                    <div className="row">
                      {uni.modeKeys?.map((k) => (
                        <span className="mchip" key={k} style={{ "--c": `var(--l-${k})` } as React.CSSProperties}><i />{MODE_NAME[k]}</span>
                      ))}
                      <span className="flag" title="Confirm which modes are on our platform for this partner.">Confirm modes</span>
                      {uni.flag && <span className="flag">{uni.flag}</span>}
                    </div>
                    <p className="ok"><i><svg className="ico"><use href="#i-check" /></svg></i>{VERIFIED_LABEL}</p>
                    <a className="text-link" href={`/universities/${slugify(uni.name)}/`}>Compare programmes <svg className="ico"><use href="#i-arrow" /></svg></a>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
