"use client";

import { useMemo, useState } from "react";
import type { SpecCard, SpecializationsPageData } from "../../specializationsGuideTypes";
import { DEFAULT_SPECIALIZATIONS_PAGE, FAM_LABEL, SPEC_ICON } from "../../specializationsGuideDefaults";
import { demandLabel, formatSalaryRange, mapPositions, quadrantKeyFor, sideFor } from "../../specializationsGuideFormat";

const FAMILIES = ["growth", "money", "data", "ops", "people"] as const;

export default function CareerMap({
  data,
  specializations,
  stopNumber,
}: {
  data: SpecializationsPageData["careerMap"];
  specializations: SpecCard[];
  stopNumber: number;
}) {
  const d = data ?? {};
  const defaults = DEFAULT_SPECIALIZATIONS_PAGE.careerMap!;
  const heading = d.heading || defaults.heading;
  const subheading = d.subheading || defaults.subheading;
  const note = d.note || defaults.note;
  const noteNeedsVerification = d.noteNeedsVerification ?? defaults.noteNeedsVerification;
  const quads = {
    topLeft: d.topLeft ?? defaults.topLeft!,
    topRight: d.topRight ?? defaults.topRight!,
    bottomLeft: d.bottomLeft ?? defaults.bottomLeft!,
    bottomRight: d.bottomRight ?? defaults.bottomRight!,
  };

  const positions = useMemo(() => mapPositions(specializations), [specializations]);
  const [selectedId, setSelectedId] = useState<string>(specializations[3]?.specId ?? specializations[0]?.specId ?? "");
  const [highlighted, setHighlighted] = useState<string | null>(null);

  const selected = specializations.find((s) => s.specId === selectedId) ?? specializations[0];

  return (
    <section className="section mapsec" id="career-map" aria-labelledby="map-heading">
      <div className="wrap">
        <span className="stop right" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="map-heading">{heading}</h2>
          <p>{subheading}</p>
        </div>

        <div className="map-grid">
          <div className={`cmap${highlighted ? " dim" : ""}`}>
            <div className="cmap__plot">
              <div className="quad quad--tl"><span>{quads.topLeft.label}<small>{quads.topLeft.sub}</small></span></div>
              <div className="quad quad--tr"><span>{quads.topRight.label}<small>{quads.topRight.sub}</small></span></div>
              <div className="quad quad--bl"><span>{quads.bottomLeft.label}<small>{quads.bottomLeft.sub}</small></span></div>
              <div className="quad quad--br"><span>{quads.bottomRight.label}<small>{quads.bottomRight.sub}</small></span></div>
              {specializations.map((s, i) => {
                const pos = positions[s.specId];
                if (!pos) return null;
                const on = !highlighted || s.family === highlighted;
                return (
                  <button
                    key={s.specId}
                    type="button"
                    className={`pt${on ? " on" : ""}`}
                    data-side={sideFor(pos.left, i)}
                    style={{ left: `${pos.left}%`, top: `${pos.top}%`, "--c": `var(--f-${s.family})` } as React.CSSProperties}
                    aria-pressed={selectedId === s.specId}
                    aria-label={`${s.name}: ${formatSalaryRange(s.salaryMinLakh, s.salaryMaxLakh)}, ${demandLabel(s.demandPips).toLowerCase()} demand`}
                    onClick={() => { if (highlighted && !on) setHighlighted(null); setSelectedId(s.specId); }}
                  >
                    <i />
                    <b aria-hidden="true">{s.shortName || s.name}</b>
                  </button>
                );
              })}
              <div className="axis axis--x" aria-hidden="true"><span>Slower hiring</span><span>Demand growth &rarr;</span><span>Faster hiring</span></div>
              <div className="axis axis--y" aria-hidden="true"><span>Salary midpoint &rarr;</span></div>
            </div>
            <div className="cmap__legend" role="group" aria-label="Highlight a career region">
              {FAMILIES.map((fkey) => (
                <button
                  key={fkey}
                  type="button"
                  aria-pressed={highlighted === fkey}
                  style={{ "--c": `var(--f-${fkey})`, "--t": `var(--t-${fkey})` } as React.CSSProperties}
                  onClick={() => {
                    const turningOn = highlighted !== fkey;
                    setHighlighted(turningOn ? fkey : null);
                    if (turningOn) {
                      const first = specializations.find((s) => s.family === fkey);
                      if (first) setSelectedId(first.specId);
                    }
                  }}
                >
                  <span className="dotc" aria-hidden="true" />{FAM_LABEL[fkey]}
                </button>
              ))}
            </div>
          </div>

          {selected && (
            <div className="card pt-panel" aria-live="polite" style={{ "--c": `var(--f-${selected.family})`, "--t": `var(--t-${selected.family})` } as React.CSSProperties}>
              <div className="pt-panel__k"><span className="fam"><span className="dotc" style={{ "--c": `var(--f-${selected.family})` } as React.CSSProperties} />{FAM_LABEL[selected.family]}</span><span className="quadname">{(quads[quadrantKeyFor(selected)]).label}</span></div>
              <h3>{selected.name}</h3>
              <p>{selected.description}</p>
              <dl className="facts">
                <div><dt>Post-MBA salary</dt><dd>{formatSalaryRange(selected.salaryMinLakh, selected.salaryMaxLakh)}</dd></div>
                <div><dt>Demand</dt><dd>{demandLabel(selected.demandPips)}</dd></div>
              </dl>
              {!!selected.roles?.length && (
                <ul className="roles" aria-label="Typical roles">{selected.roles.map((r) => <li key={r}>{r}</li>)}</ul>
              )}
              <div className="pt-panel__ctas">
                <a className="btn btn--ink" href={`/specializations-guide/${selected.routeSlug}/`}>Explore {selected.name} <svg className="ico"><use href="#i-arrow" /></svg></a>
                <a className="btn" href="/contact/#enquiry"><svg className="ico"><use href={`#${SPEC_ICON[selected.specId]}`} /></svg>Talk to our Expert</a>
              </div>
            </div>
          )}
        </div>
        <p className="map-note">{note} {noteNeedsVerification && <span className="flag" title="Demand scores are an editorial read. Back them with one hiring-trend source before launch, or label as editorial.">Editorial, confirm method</span>}</p>
      </div>
    </section>
  );
}
