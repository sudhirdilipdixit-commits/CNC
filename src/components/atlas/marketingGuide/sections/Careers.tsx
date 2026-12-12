import { ROLES } from "../marketingGuideData";

export default function Careers({ stopNumber }: { stopNumber: number }) {
  return (
    <section className="section careers" id="careers" aria-labelledby="car-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="car-heading">Six roads out of a Marketing MBA.</h2>
          <p>Each role family values different skills. Knowing which one you want before you enrol helps you pick electives and a capstone that point there.</p>
        </div>
        <ul className="role-grid">
          {ROLES.map((r) => (
            <li key={r.title} className={`card role${r.hot ? " role--hot" : ""}`}>
              <div className="role__head">
                <span className="icon-tile" style={r.color ? { background: r.color } : undefined}><svg className="ico"><use href={`#${r.icon}`} /></svg></span>
                <h3>{r.title}</h3>
              </div>
              <p>{r.body}</p>
              {r.hot && (
                <span className="hot"><svg className="ico" style={{ width: ".85rem", height: ".85rem" }}><use href="#i-trend" /></svg>{r.hotLabel}</span>
              )}
              <p className="who">Hires {r.whoNoAt ? "" : "at "}<b>{r.who}</b></p>
            </li>
          ))}
        </ul>
        <div className="card callout">
          <span className="icon-tile" style={{ background: "var(--yellow)" }}><svg className="ico"><use href="#i-trend" /></svg></span>
          <p><b>Research says:</b> students who aimed for product marketing saw 40–60% faster salary growth in years two to four than the Marketing average. <span className="flag" title="Internal alumni tracking, unpublished. Needs sample size and method before launch.">Verify</span></p>
        </div>
      </div>
    </section>
  );
}
