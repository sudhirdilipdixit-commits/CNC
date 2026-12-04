import type { HomepageAtlasData } from "../types";

export default function FinalCta({ data, stopNumber }: { data: HomepageAtlasData["finalCta"]; stopNumber: number }) {
  const f = data ?? {};
  return (
    <section className="final" aria-labelledby="final-heading">
      <div className="wrap">
        <span className="stop stop--flag" data-stop={stopNumber} aria-hidden="true">
          {stopNumber}
          <svg className="stop__flag" viewBox="0 0 24 24" width={22} height={22}>
            <path d="M6 22V3" stroke="#142b4a" strokeWidth={2.5} strokeLinecap="round" />
            <path d="M6 3h13l-3.5 4.5L19 12H6Z" fill="#ffffff" stroke="#142b4a" strokeWidth={2} strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <h2 id="final-heading">{f.heading}</h2>
          <p>{f.subheading} <span className="flag" title="30-minute callback must be operationally guaranteed." style={{ background: "#fff" }}>Verify</span></p>
        </div>
        <div className="final__side">
          <div className="people">
            <span className="faces" aria-hidden="true">
              {["var(--p-grad)", "var(--p-biz)", "var(--p-unsure)"].map((c, i) => (
                <span className="face" style={{ background: c }} key={i}>
                  <svg viewBox="0 0 40 40" fill="currentColor"><circle cx={20} cy={15} r={8} /><path d="M4 40c0-9 7-15 16-15s16 6 16 15Z" /></svg>
                </span>
              ))}
            </span>
            <p>{f.counsellorNote}<br /><span className="flag" style={{ background: "#fff" }} title="Replace with commissioned photos of real counsellors (names and roles).">Counsellor photos to be added</span></p>
          </div>
          <a className="btn btn--ink" href="/contact/#enquiry">{f.ctaLabel} <svg className="ico"><use href="#i-arrow" /></svg></a>
        </div>
      </div>
    </section>
  );
}
