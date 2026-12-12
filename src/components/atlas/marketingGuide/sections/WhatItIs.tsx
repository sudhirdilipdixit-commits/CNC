import { ISNT, MIX, MIX_KEY } from "../marketingGuideData";

export default function WhatItIs({ stopNumber }: { stopNumber: number }) {
  return (
    <section className="section what" id="what" aria-labelledby="what-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="what-heading">Less poster design, more spreadsheets.</h2>
          <p>Marketing is the discipline of understanding customers, then deciding positioning, pricing, distribution and communication. In 2026–27 it is mostly an analytical job.</p>
        </div>
        <div className="grid">
          <div className="card mix">
            <h3>What the work actually involves</h3>
            <p>Estimated mix of a marketing role, 2026–27 <span className="flag" title="Counsellor estimate, not a survey result. Label as estimate or cite a source.">Estimate</span></p>
            <div className="mixbar" role="img" aria-label="About 60 percent analytics, 25 percent strategy, 15 percent creative">
              {MIX.map((m, i) => (
                <span key={i} style={{ "--c": m.color, flex: m.pct, paddingLeft: i === MIX.length - 1 ? ".5rem" : undefined } as React.CSSProperties}>{m.pct}%</span>
              ))}
            </div>
            <ul className="mixkey">
              {MIX_KEY.map((m) => (
                <li key={m.title}>
                  <i style={{ "--c": m.color } as React.CSSProperties} />
                  <p><b>{m.title}</b>{m.body}</p>
                </li>
              ))}
            </ul>
            <p className="myth"><b>Myth:</b> &ldquo;Marketing is for creative people.&rdquo; In practice you will brief the creative work far more often than you make it. Comfort with numbers matters more than a portfolio.</p>
          </div>
          <ul className="isnt">
            {ISNT.map((item) => (
              <li key={item.title} className="card">
                <span className="tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
