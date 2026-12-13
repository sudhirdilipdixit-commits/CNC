import LeadCTAButton from "@/components/forms/LeadCTAButton";

export default function FinalCta() {
  return (
    <section className="final" aria-labelledby="final-heading">
      <div className="wrap">
        <div>
          <h2 id="final-heading">Still deciding?</h2>
          <p>Reading helps. A 30-minute call with a senior counsellor helps faster. Free, with no obligation.</p>
        </div>
        <div className="final__side">
          <div className="people">
            <span className="faces" aria-hidden="true">
              <span className="face" style={{ background: "var(--p-grad)" }}>
                <svg viewBox="0 0 40 40" fill="currentColor"><circle cx="20" cy="15" r="8" /><path d="M4 40c0-9 7-15 16-15s16 6 16 15Z" /></svg>
              </span>
              <span className="face" style={{ background: "var(--p-biz)" }}>
                <svg viewBox="0 0 40 40" fill="currentColor"><circle cx="20" cy="15" r="8" /><path d="M4 40c0-9 7-15 16-15s16 6 16 15Z" /></svg>
              </span>
              <span className="face" style={{ background: "var(--p-unsure)" }}>
                <svg viewBox="0 0 40 40" fill="currentColor"><circle cx="20" cy="15" r="8" /><path d="M4 40c0-9 7-15 16-15s16 6 16 15Z" /></svg>
              </span>
            </span>
            <p>Senior counsellors, ready to call you</p>
          </div>
          <LeadCTAButton label="Get Free Guidance" source="blog-final-cta" className="btn btn--ink" />
        </div>
      </div>
    </section>
  );
}
