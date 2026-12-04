"use client";

import { useState } from "react";
import type { HomepageAtlasData } from "../types";

const STAMP_COLORS = ["var(--p-grad)", "var(--p-biz)", "var(--peach)"];

export default function Testimonials({ data, stopNumber }: { data: HomepageAtlasData["testimonials"]; stopNumber: number }) {
  const items = data?.items ?? [];
  const [cur, setCur] = useState(0);
  const n = items.length;
  if (n === 0) return null;

  function go(i: number) {
    setCur(((i % n) + n) % n);
  }

  return (
    <section className="section voices" aria-labelledby="voices-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="voices__grid">
          <div className="voices__intro">
            <div className="section-head"><h2 id="voices-heading">{data?.heading}</h2></div>
            <ul className="picks" aria-label="Choose a postcard">
              {items.map((t, i) => (
                <li key={t._id}>
                  <button
                    type="button"
                    className="pick"
                    aria-current={cur === i}
                    style={{ "--c": STAMP_COLORS[i % STAMP_COLORS.length] } as React.CSSProperties}
                    onClick={() => go(i)}
                  >
                    <span className="pick__stamp" aria-hidden="true" />
                    <span className="pick__name">{t.name}</span>
                    <span className="pick__city">{t.city}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="deck-ctrl">
              <button type="button" className="deck-btn" aria-label="Previous postcard" onClick={() => go(cur - 1)}>
                <svg className="ico" style={{ transform: "scaleX(-1)" }}><use href="#i-arrow" /></svg>
              </button>
              <p className="deck-count" aria-hidden="true"><b>{String(cur + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}</p>
              <button type="button" className="deck-btn" aria-label="Next postcard" onClick={() => go(cur + 1)}>
                <svg className="ico"><use href="#i-arrow" /></svg>
              </button>
            </div>
          </div>
          <div className="deck" role="region" aria-roledescription="carousel" aria-label="Learner postcards">
            <p className="sr-only" aria-live="polite">Postcard {cur + 1} of {n}: {items[cur].name}</p>
            <div className="deck__stack">
              {items.map((t, i) => {
                const pos = (i - cur + n) % n;
                if (pos > 2) return null;
                return (
                  <figure
                    className="postcard"
                    key={t._id}
                    data-pos={pos}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${n}: ${t.name}`}
                    aria-hidden={pos !== 0}
                    inert={pos !== 0 ? true : undefined}
                  >
                    <blockquote className="postcard__msg"><p>{t.quote}</p></blockquote>
                    <figcaption className="postcard__addr">
                      <span className="stamp" style={{ "--c": STAMP_COLORS[i % STAMP_COLORS.length] } as React.CSSProperties} aria-hidden="true">
                        <b>{t.cohortYear}</b>cohort
                      </span>
                      <span className="postmark" aria-hidden="true">{t.city}</span>
                      <span className="addr-line"><strong>{t.name}</strong></span>
                      <span className="addr-line">{t.role}{t.city ? `, ${t.city}` : ""}</span>
                      <span className="addr-line">{t.programme}{t.cohortYear ? `, ${t.cohortYear} cohort` : ""}</span>
                      {!t.consentGiven && (
                        <span className="flag" title="Needs written consent and confirmation of employer, programme and cohort.">Pending verification &amp; consent</span>
                      )}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
