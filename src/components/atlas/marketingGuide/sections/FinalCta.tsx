export default function FinalCta({ stopNumber }: { stopNumber: number }) {
  return (
    <section className="final" aria-labelledby="final-heading">
      <div className="wrap">
        <span className="stop stop--flag" data-stop={stopNumber} data-name="Begin" aria-hidden="true">
          {stopNumber}
          <svg className="stop__flag" viewBox="0 0 24 24" width="22" height="22">
            <path d="M6 22V3" stroke="#142b4a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M6 3h13l-3.5 4.5L19 12H6Z" fill="#ffffff" stroke="#142b4a" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <h2 id="final-heading">Three programmes. One call.</h2>
          <p>Tell a senior counsellor your role, budget and timeline. You leave with a Marketing shortlist of three, and no obligation to pick any of them.</p>
        </div>
        <div className="final__side">
          <div className="people">
            <span className="faces" aria-hidden="true">
              <span className="face" style={{ background: "var(--p-grad)" }}><svg viewBox="0 0 40 40" fill="currentColor"><circle cx="20" cy="15" r="8" /><path d="M4 40c0-9 7-15 16-15s16 6 16 15Z" /></svg></span>
              <span className="face" style={{ background: "var(--p-biz)" }}><svg viewBox="0 0 40 40" fill="currentColor"><circle cx="20" cy="15" r="8" /><path d="M4 40c0-9 7-15 16-15s16 6 16 15Z" /></svg></span>
              <span className="face" style={{ background: "var(--p-unsure)" }}><svg viewBox="0 0 40 40" fill="currentColor"><circle cx="20" cy="15" r="8" /><path d="M4 40c0-9 7-15 16-15s16 6 16 15Z" /></svg></span>
            </span>
            <p>Senior counsellors, ready to call you<br /><span className="flag" style={{ background: "#fff" }} title="Replace with commissioned photos of real counsellors (names and roles).">Counsellor photos to be added</span></p>
          </div>
          <a className="btn btn--ink" href="/contact/#enquiry">Get My Free Shortlist <svg className="ico"><use href="#i-arrow" /></svg></a>
        </div>
      </div>
    </section>
  );
}
