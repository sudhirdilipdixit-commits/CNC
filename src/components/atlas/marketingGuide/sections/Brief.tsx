import { QUICK_FACTS, SECTORS, TAKEAWAYS } from "../marketingGuideData";

export default function Brief({ stopNumber }: { stopNumber: number }) {
  return (
    <section className="section brief" id="brief" aria-labelledby="brief-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="brief-heading">The whole guide in 90 seconds.</h2>
          <p>A Marketing MBA teaches you how customers decide, and how to price, position, sell and communicate to them. Here is what matters before you read further.</p>
        </div>
        <div className="bento">
          <div className="card bento__lead">
            <h3>Six takeaways</h3>
            <ol className="takeaways">
              {TAKEAWAYS.map((t, i) => (
                <li key={i}>
                  <span className="k" style={{ "--c": t.color } as React.CSSProperties}>{i + 1}</span>
                  <p dangerouslySetInnerHTML={{ __html: t.html }} />
                  {t.needsVerification && <span className="flag" title={t.verifyTitle}>Verify</span>}
                </li>
              ))}
            </ol>
          </div>
          <div className="card bento__commit">
            <h3>Quick facts</h3>
            <dl className="qfacts">
              {QUICK_FACTS.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
              ))}
            </dl>
            <div className="commit-note">
              <p>Not sure it fits you? Three questions give you a route, a salary band and two programmes to shortlist.</p>
              <a className="btn btn--primary btn--sm" href="#fit">Take the fit check <svg className="ico"><use href="#i-arrow" /></svg></a>
            </div>
          </div>
          <div className="card sectors">
            <h3>Who hires, by sector</h3>
            <ul>
              {SECTORS.map((s) => (
                <li key={s.label}>
                  <span className="icon-tile" style={{ background: s.color }}><svg className="ico"><use href={`#${s.icon}`} /></svg></span>
                  <div><b>{s.label}</b><span>{s.value}</span></div>
                </li>
              ))}
            </ul>
            <div className="sectors__cta cta-row">
              <a className="btn btn--ink btn--sm" href="/contact/#enquiry">Talk to our Expert <svg className="ico"><use href="#i-arrow" /></svg></a>
              <p>Ask which employers hire from the programme you&rsquo;re considering.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
