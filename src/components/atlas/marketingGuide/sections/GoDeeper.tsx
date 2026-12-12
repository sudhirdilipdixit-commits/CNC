import { DEEP_LINKS } from "../marketingGuideData";

export default function GoDeeper() {
  return (
    <section className="deeper" aria-labelledby="deep-heading">
      <div className="wrap">
        <h2 id="deep-heading">Go deeper</h2>
        <ul className="deep-grid">
          {DEEP_LINKS.map((d) => (
            <li key={d.href}>
              <a className="card deep hit" href={d.href} style={{ "--c": d.color } as React.CSSProperties}>
                <span className="icon-tile"><svg className="ico"><use href={`#${d.icon}`} /></svg></span>
                <span><small>{d.kicker}</small><b>{d.label}</b></span>
                <svg className="ico"><use href="#i-arrow" /></svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
