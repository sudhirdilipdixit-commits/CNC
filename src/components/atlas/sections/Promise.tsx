"use client";

import type { HomepageAtlasData } from "../types";

export default function Promise({ data, stopNumber }: { data: HomepageAtlasData["promise"]; stopNumber: number }) {
  const p = data ?? {};
  const steps = p.steps?.length ? p.steps : [];

  return (
    <section className="section promise" aria-labelledby="promise-heading">
      <div className="wrap bento">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="card bento__lead">
          <h2 id="promise-heading">{p.heading}</h2>
          <p>{p.body}</p>
        </div>
        <div className="card bento__commit on-navy">
          <h3>What you can count on</h3>
          <ul>
            {p.commitments?.map((c, i) => (
              <li key={i}>
                <span className="tick"><svg className="ico"><use href="#i-check" /></svg></span>
                <span>{c}<span className="flag" title="Confirm this claim before launch.">Pending verification</span></span>
              </li>
            ))}
          </ul>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li className="card" key={i}>
              <span className="k" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
