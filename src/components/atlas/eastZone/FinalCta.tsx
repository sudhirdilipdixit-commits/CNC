"use client";

import LeadCTAButton from "@/components/forms/LeadCTAButton";
import { CITIES, WA_LINK } from "./eastZoneData";

export default function FinalCta({ city }: { city: string }) {
  const cityLabel = city && CITIES[city] ? CITIES[city].n : "the East";

  return (
    <section className="final final--solo" aria-labelledby="final-h">
      <svg className="rose" viewBox="0 0 200 200" aria-hidden="true">
        <g fill="none" stroke="#142b4a" strokeWidth={3}>
          <circle cx={100} cy={100} r={92} />
          <circle cx={100} cy={100} r={70} />
        </g>
        <path d="M100 4 116 100 100 196 84 100Z" fill="#142b4a" />
        <path d="M4 100 100 84 196 100 100 116Z" fill="#142b4a" opacity={0.6} />
      </svg>
      <div className="wrap">
        <div>
          <span className="eyebrow">
            <i style={{ background: "var(--paper)" }} />
            January 2027 session
          </span>
          <h2 id="final-h" style={{ marginTop: "0.9rem" }}>
            Your MBA from {cityLabel} starts with one call.
          </h2>
          <p>
            Leave your details. In 30 minutes you&apos;ll know which three universities fit your budget, exactly what
            each costs, and where you&apos;d write your exams.
          </p>
          <div className="callrow">
            <LeadCTAButton label="Get Free Counselling" className="btn btn--ink btn--lg" source="east-zone-final-cta" />
            <a className="btn btn--lg" href={WA_LINK} target="_blank" rel="noopener">
              <svg className="ico">
                <use href="#i-wa" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
