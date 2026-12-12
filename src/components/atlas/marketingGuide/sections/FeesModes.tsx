import { DECIDE_ROWS, MODE_CARDS } from "../marketingGuideData";

export default function FeesModes({ stopNumber }: { stopNumber: number }) {
  return (
    <section className="section fees-modes calm" id="fees" aria-labelledby="fees-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="fees-heading">Same specialization, three price tags.</h2>
          <p>The mode changes what you pay, how you learn and how much placement help you get. Most working professionals pay for Distance and Online from salary, at roughly ₹6,000–8,000 a month.</p>
        </div>
        <ul className="modes-grid">
          {MODE_CARDS.map((m) => (
            <li key={m.key} className="card modecard" style={{ "--c": m.color, "--t": m.tint } as React.CSSProperties}>
              <div className="modecard__top"><h3>{m.title}</h3><span className="roundel" aria-hidden="true">{m.roundel}</span></div>
              <p className="price">{m.price}<small>{m.priceNote}</small>{m.needsVerification && <span className="flag" title={m.verifyTitle}>Verify range</span>}</p>
              <dl>
                {m.rows.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
              </dl>
            </li>
          ))}
        </ul>

        <div className="decide">
          <h3>Which one, for your situation</h3>
          <ul className="decide__rows">
            {DECIDE_ROWS.map((row) => (
              <li key={row.situation}>
                <b>{row.situation}</b>
                <span className="ans">
                  {row.prefix}
                  {row.modes.map((m, i) => (
                    <span key={m.label}>{i > 0 ? row.between : ""}<span className={`mode-pill ${m.cls}`}>{m.label}</span></span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="quote-stat">
          <b>34%</b>
          <div>
            <p>of students who chose Distance told us in follow-up calls they would have paid ₹50,000–80,000 more for live Online classes. If you can stretch, it is usually worth it.</p>
            <span className="flag" style={{ background: "#fff" }} title="Internal follow-up calls; add sample size.">Verify</span>
          </div>
        </div>
        <div className="mode-cta cta-row">
          <a className="btn btn--primary" href="/blog/choosing-the-right-mba-mode/">Choosing the right Mode <svg className="ico"><use href="#i-arrow" /></svg></a>
          <p>Our guide to Online, Distance and Executive, side by side.</p>
        </div>
      </div>
    </section>
  );
}
