"use client";

import { useState } from "react";
import type { AtlasCourseCard, HomepageAtlasData } from "../types";
import { DEFAULT_COURSES } from "../defaults";

export default function Programmes({ data, stopNumber }: { data: HomepageAtlasData["programmes"]; stopNumber: number }) {
  const p = data ?? {};
  const courses = p.featuredCourses?.length ? p.featuredCourses : DEFAULT_COURSES;
  const usingDefaults = !p.featuredCourses?.length;
  const [chosen, setChosen] = useState<string[]>([]);

  function toggle(id: string) {
    setChosen((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev));
  }

  const chosenCards = chosen.map((id) => courses.find((c) => c._id === id)).filter(Boolean) as AtlasCourseCard[];
  const rows: [string, keyof AtlasCourseCard][] = [
    ["University", "universityName"],
    ["Duration", "duration"],
    ["Fees", "fees"],
    ["Eligibility", "eligibility"],
  ];

  return (
    <section className="section programmes" id="programmes" aria-labelledby="programmes-heading">
      <div className="wrap">
        <span className="stop right" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="prog-head">
          <div className="section-head">
            <h2 id="programmes-heading">{p.heading}</h2>
            <p>{p.subheading} {usingDefaults && <span className="flag" title="Default placeholder programmes — pick real ones in Sanity.">Verify</span>}</p>
          </div>
          <p className="caption" style={{ maxWidth: "17rem" }}>{p.caption}</p>
        </div>

        <ul className="prog-grid">
          {courses.map((c) => {
            const isChosen = chosen.includes(c._id);
            return (
              <li key={c._id}>
                <article className="card prog" aria-labelledby={`prog-${c._id}`}>
                  <div className="prog__top">
                    <ul className="prog__tags" aria-label="Programme type">
                      {c.badge && <li className="chip">{c.badge}</li>}
                    </ul>
                    <button
                      type="button"
                      className="compare-toggle"
                      aria-pressed={isChosen}
                      onClick={() => toggle(c._id)}
                    >
                      <span className="box"><svg className="ico"><use href="#i-check" /></svg></span>
                      Compare<span className="sr-only"> {c.courseName}</span>
                    </button>
                  </div>
                  <div className="prog__body">
                    <h3 id={`prog-${c._id}`}>{c.courseName}</h3>
                    <p className="uni">{c.universityName}</p>
                    <dl className="facts">
                      <div><dt>Duration</dt><dd>{c.duration || "—"}</dd></div>
                      <div><dt>Fees</dt><dd>{c.fees || "—"}</dd></div>
                    </dl>
                    {c.eligibility && <p className="eligibility"><b>Eligibility:</b> {c.eligibility}</p>}
                    {usingDefaults && <span className="flag" title="Placeholder data — pick a real course card in Sanity.">Programme data pending verification</span>}
                    <a className="btn btn--primary prog__cta" href="/contact/#enquiry">Get Details <svg className="ico"><use href="#i-arrow" /></svg></a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        <div className="prog-foot">
          <a className="btn" href={p.browseLinkUrl || "/programs/"}>{p.browseLinkLabel || "See all programmes on our portal"} <svg className="ico"><use href="#i-arrow" /></svg></a>
        </div>
      </div>

      <div className="tray on-navy" hidden={chosenCards.length === 0} role="region" aria-label="Programme comparison">
        <TrayBody cards={chosenCards} rows={rows} onClear={() => setChosen([])} />
      </div>
    </section>
  );
}

function TrayBody({
  cards,
  rows,
  onClear,
}: {
  cards: AtlasCourseCard[];
  rows: [string, keyof AtlasCourseCard][];
  onClear: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={open ? "open" : ""}>
      <div className="tray__bar">
        <p><b>{cards.length}</b> of 3 selected</p>
        <button type="button" className="btn btn--primary btn--sm" disabled={cards.length < 2} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {cards.length < 2 ? "Pick one more to compare" : open ? "Hide comparison" : "Compare side by side"}
        </button>
        <button type="button" className="btn btn--sm" aria-label="Clear comparison" style={{ padding: "0 .75rem" }} onClick={onClear}>
          <svg className="ico"><use href="#i-x" /></svg>
        </button>
      </div>
      {open && cards.length >= 2 && (
        <div className="tray__table" style={{ display: "block" }}>
          <div className="tray__scroll">
            <table>
              <thead><tr><td /> {cards.map((c) => <th scope="col" key={c._id}>{c.courseName}</th>)}</tr></thead>
              <tbody>
                {rows.map(([label, key]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {cards.map((c) => <td key={c._id}>{(c[key] as string) || "—"}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="tray__cta">
            <span>Illustrative data, pending verification.</span>
            <a className="btn btn--primary btn--sm" href="/contact/#enquiry">Discuss this shortlist with a counsellor</a>
          </div>
        </div>
      )}
    </div>
  );
}
