import { DETOUR_LINKS, PERSONAS } from "../marketingGuideData";

export default function Fits({ stopNumber }: { stopNumber: number }) {
  return (
    <section className="section fits" id="fits" aria-labelledby="fits-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="fits-heading">Three people this is built for.</h2>
          <p>Most of the students we guide into Marketing look like one of these. If none sounds like you, read the box below before you pay a fee.</p>
        </div>
        <ul className="persona-grid">
          {PERSONAS.map((p) => (
            <li key={p.letter} className="card persona" style={{ "--c": p.color } as React.CSSProperties}>
              <div className="persona__k">
                <span className="letter">{p.letter}</span>
                <span className="icon-tile"><svg className="ico"><use href={`#${p.icon}`} /></svg></span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <p className="rec">Best route {p.modes.map((m) => <span key={m.label} className={`mode-pill ${m.cls}`}>{m.label}</span>)}</p>
            </li>
          ))}
        </ul>

        <div className="detour">
          <div>
            <h3><svg className="ico"><use href="#i-alert" /></svg>Take a different road if&hellip;</h3>
            <p>Choosing Marketing because it &ldquo;seems easier&rdquo; is the most common reason students stall. These signs point elsewhere.</p>
          </div>
          <div>
            <ul>
              {DETOUR_LINKS.map((d) => (
                <li key={d.href}><b>{d.body}</b><a href={d.href}>{d.label}</a></li>
              ))}
            </ul>
            <div className="detour__cta cta-row">
              <a className="btn btn--ink btn--sm" href="/contact/#enquiry">Talk to our Expert <svg className="ico"><use href="#i-arrow" /></svg></a>
              <p>Not sure Marketing is right for you? A 15-minute call will tell you.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
