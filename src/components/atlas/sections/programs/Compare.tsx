"use client";

import { useState } from "react";
import type { ModeKey, ProgramsPageData, StudyMode } from "../../programsTypes";
import { DEFAULT_PROGRAMS_PAGE, MODE_NAME } from "../../programsDefaults";
import { formatDurationRange, formatFeeRange } from "../../programsFormat";

export default function Compare({
  data,
  studyModes,
  stopNumber,
}: {
  data: ProgramsPageData["compare"];
  studyModes: StudyMode[];
  stopNumber: number;
}) {
  const c = data ?? {};
  const defaults = DEFAULT_PROGRAMS_PAGE.compare!;
  const heading = c.heading || defaults.heading;
  const subheading = c.subheading || defaults.subheading;
  const note = c.note || defaults.note;

  const [focus, setFocus] = useState<ModeKey | null>(null);

  return (
    <section className="section compare" id="compare" aria-labelledby="compare-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="compare-heading">{heading}</h2>
          <p>{subheading}</p>
        </div>
        <div className="focus" role="group" aria-label="Highlight a route">
          <span>Highlight</span>
          {studyModes.map((m) => (
            <button
              key={m.modeKey}
              type="button"
              aria-pressed={focus === m.modeKey}
              style={{ "--c": `var(--l-${m.modeKey})`, "--t": `var(--t-${m.modeKey})` } as React.CSSProperties}
              onClick={() => setFocus((f) => (f === m.modeKey ? null : m.modeKey))}
            >
              <i className="swatch" aria-hidden="true" />{MODE_NAME[m.modeKey]}
            </button>
          ))}
        </div>
        <div className="cmp-wrap" tabIndex={0} role="region" aria-labelledby="compare-heading">
          <table className="cmp" id="cmp" data-focus={focus ?? undefined}>
            <caption className="sr-only">Comparison of Online, Distance and Executive MBA in India</caption>
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Criteria</span></th>
                {studyModes.map((m) => (
                  <th key={m.modeKey} scope="col" data-m={m.modeKey} style={{ "--c": `var(--l-${m.modeKey})`, "--t": `var(--t-${m.modeKey})` } as React.CSSProperties}>
                    {m.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Duration</th>
                {studyModes.map((m) => (
                  <td key={m.modeKey} data-m={m.modeKey} style={{ "--t": `var(--t-${m.modeKey})` } as React.CSSProperties}>
                    <b>{formatDurationRange(m.durationMinMonths, m.durationMaxMonths)}</b>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Fee range</th>
                {studyModes.map((m) => (
                  <td key={m.modeKey} data-m={m.modeKey} style={{ "--t": `var(--t-${m.modeKey})` } as React.CSSProperties}>
                    <b>{formatFeeRange(m.feeMin, m.feeMax)}</b>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Campus attendance</th>
                {studyModes.map((m) => (
                  <td key={m.modeKey} data-m={m.modeKey} style={{ "--t": `var(--t-${m.modeKey})` } as React.CSSProperties}>
                    {m.compareCampusText}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">How you learn</th>
                {studyModes.map((m) => (
                  <td key={m.modeKey} data-m={m.modeKey} style={{ "--t": `var(--t-${m.modeKey})` } as React.CSSProperties}>
                    <b>{m.howYouLearnTitle}</b><br />{m.howYouLearnDetail}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Work while studying</th>
                {studyModes.map((m) => (
                  <td key={m.modeKey} data-m={m.modeKey} style={{ "--t": `var(--t-${m.modeKey})` } as React.CSSProperties}>
                    <span className="yn"><i><svg className="ico"><use href="#i-check" /></svg></i>{m.workWhileStudyingLabel}</span>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Work experience needed</th>
                {studyModes.map((m) => (
                  <td key={m.modeKey} data-m={m.modeKey} style={{ "--t": `var(--t-${m.modeKey})` } as React.CSSProperties}>
                    {m.workExperienceNeededStatus === "partial" ? (
                      <span className="yn part"><i><svg className="ico"><use href="#i-briefcase" /></svg></i>{m.workExperienceNeededLabel}</span>
                    ) : (
                      m.workExperienceNeededLabel
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Regulatory approval</th>
                {studyModes.map((m) => (
                  <td key={m.modeKey} data-m={m.modeKey} style={{ "--t": `var(--t-${m.modeKey})` } as React.CSSProperties}>
                    {m.approvalBody}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Best for</th>
                {studyModes.map((m) => (
                  <td key={m.modeKey} data-m={m.modeKey} style={{ "--t": `var(--t-${m.modeKey})` } as React.CSSProperties}>
                    {m.bestForCompare}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="cmp-note">
          <span className="scroll-hint"><svg className="ico" style={{ width: "1rem", height: "1rem" }}><use href="#i-arrow" /></svg>Scroll the table sideways</span>
          <span>{note} <span className="flag" title="Same source as the route cards.">Verify</span></span>
        </p>
      </div>
    </section>
  );
}
