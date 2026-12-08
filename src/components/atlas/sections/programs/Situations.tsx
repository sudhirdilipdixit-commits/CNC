import type { ModeKey, ProgramsPageData } from "../../programsTypes";
import { DEFAULT_PROGRAMS_PAGE, MODE_NAME } from "../../programsDefaults";

const FALLBACK_KEYS: ModeKey[] = ["online"];

export default function Situations({
  data,
  stopNumber,
}: {
  data: ProgramsPageData["situations"];
  stopNumber: number;
}) {
  const s = data ?? {};
  const defaults = DEFAULT_PROGRAMS_PAGE.situations!;
  const heading = s.heading || defaults.heading;
  const items = s.items?.length ? s.items : defaults.items!;

  return (
    <section className="section situations" id="situations" aria-labelledby="sit-heading">
      <div className="wrap">
        <span className="stop right" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <h2 id="sit-heading">{heading}</h2>
          <p>Find the line that sounds most like you. It points you to the route that usually fits.</p>
        </div>
        <ul className="sits">
          {items.map((item, i) => {
            const keys = item.recommendedModeKeys?.length ? item.recommendedModeKeys : FALLBACK_KEYS;
            const label = keys.map((k) => MODE_NAME[k]).join(" or ") + " MBA";
            return (
              <li className="sit" key={i}>
                <p className="sit__q"><span>{item.prefix}</span>{item.question}</p>
                <span className="sit__rail" aria-hidden="true" />
                <a className="sit__a" href={`#route-${keys[0]}`}>
                  <span className="swatches" aria-hidden="true">
                    {keys.map((k) => <i className="swatch" key={k} style={{ "--c": `var(--l-${k})` } as React.CSSProperties} />)}
                  </span>
                  {label}
                  <svg className="ico"><use href="#i-arrow" /></svg>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="sits-foot">
          <a className="btn btn--primary" href="/contact/#enquiry">Get Free Guidance <svg className="ico"><use href="#i-arrow" /></svg></a>
          <p>Somewhere in between? A counsellor will help you weigh it up.</p>
        </div>
      </div>
    </section>
  );
}
