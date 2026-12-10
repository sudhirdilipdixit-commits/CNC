import type { SpecializationsPageData } from "../../specializationsGuideTypes";
import { DEFAULT_SPECIALIZATIONS_PAGE } from "../../specializationsGuideDefaults";

const TRACK_ICON = ["i-bot", "i-spark", "i-leaf"];
const TRACK_COLOR = ["var(--f-data)", "var(--yellow)", "var(--f-money)"];

export default function NewTracks({
  data,
  stopNumber,
}: {
  data: SpecializationsPageData["newTracks"];
  stopNumber: number;
}) {
  const d = data ?? {};
  const defaults = DEFAULT_SPECIALIZATIONS_PAGE.newTracks!;
  const chip = d.chip || defaults.chip;
  const heading = d.heading || defaults.heading;
  const subheading = d.subheading || defaults.subheading;
  const tracks = d.tracks?.length ? d.tracks : defaults.tracks!;
  const askHeading = d.askHeading || defaults.askHeading;
  const askBody = d.askBody || defaults.askBody;
  const askCtaLabel = d.askCtaLabel || defaults.askCtaLabel;

  return (
    <section className="section newtracks on-navy" id="new-2026" aria-labelledby="new-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="section-head">
          <p className="chip k">{chip}</p>
          <h2 id="new-heading" style={{ marginTop: "1rem" }}>{heading}</h2>
          <p>{subheading}</p>
        </div>
        <ul className="track-grid">
          {tracks.map((t, i) => (
            <li className="track" key={t.title} style={{ "--c": TRACK_COLOR[i % 3] } as React.CSSProperties}>
              <div className="track__works" aria-hidden="true" />
              <div className="track__body">
                <div className="track__top">
                  <span className="icon-tile" style={{ background: TRACK_COLOR[i % 3] }}><svg className="ico"><use href={`#${TRACK_ICON[i % 3]}`} /></svg></span>
                  <span className="status">{t.status}</span>
                </div>
                <h3>{t.title}</h3>
                <p>{t.description}</p>
                {!!t.whereItems?.length && (
                  <div className="where">
                    <b>{t.whereLabel}</b>
                    <ul>{t.whereItems.map((w) => <li key={w}>{w}</li>)}</ul>
                    {t.needsVerification && <span className="flag" style={{ marginTop: ".5rem" }} title="Confirm each university's current syllabus and dates.">Verify</span>}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className="ask">
          <span className="icon-tile"><svg className="ico"><use href="#i-help" /></svg></span>
          <div><h3>{askHeading}</h3><p>{askBody}</p></div>
          <a className="btn btn--primary btn--sm" href="/contact/#enquiry">{askCtaLabel}</a>
        </div>
      </div>
    </section>
  );
}
