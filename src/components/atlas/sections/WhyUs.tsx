import type { HomepageAtlasData } from "../types";

export default function WhyUs({ data, stopNumber }: { data: HomepageAtlasData["whyUs"]; stopNumber: number }) {
  const rows = data?.rows ?? [];
  return (
    <section className="section why" id="why-us" aria-labelledby="why-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="prog-head">
          <div className="section-head"><h2 id="why-heading">{data?.heading}</h2></div>
          <span className="flag" title="Generalised competitor statements need legal review.">Comparison pending legal review</span>
        </div>
        <div className="metro-wrap">
          <div className="metro__lines" aria-hidden="true">
            <span className="line-badge line-badge--them">Typical aggregator</span><span />
            <span className="line-badge line-badge--us">CollegeNCourses</span>
          </div>
          <ol className="metro" aria-label="How CollegeNCourses compares with a typical aggregator">
            {rows.map((r) => (
              <li className="metro__row" key={r._key}>
                <span className="m-label">{r.label}</span>
                <span className="m-them"><span className="sr-only">Typical aggregator: </span>{r.aggregatorValue}</span>
                <span className="m-us"><span className="sr-only">CollegeNCourses: </span>{r.ourValue}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
