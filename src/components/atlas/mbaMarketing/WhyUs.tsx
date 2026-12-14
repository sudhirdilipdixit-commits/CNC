import { METRO_ROWS } from "./mbaMarketingData";

export default function WhyUs() {
  return (
    <section className="section" aria-labelledby="why-h">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">
            <i />
            Why apply through us
          </span>
          <h2 id="why-h">Same universities. A much easier road.</h2>
          <p>Counselling with us is free for students. Here is what changes when a counsellor walks the route with you.</p>
        </div>
        <div className="metro-wrap">
          <div className="metro__lines" aria-hidden="true">
            <span className="line-badge line-badge--them">Doing it alone</span>
            <span />
            <span className="line-badge line-badge--us">With CollegeNCourses</span>
          </div>
          <ul className="metro">
            {METRO_ROWS.map((row) => (
              <li className="metro__row" key={row.label}>
                <span className="m-label">{row.label}</span>
                <span className="m-them">{row.them}</span>
                <span className="m-us">{row.us}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
