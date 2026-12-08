import type { ProgramsPageData, StudyMode } from "../../programsTypes";
import { DEFAULT_PROGRAMS_PAGE, MODE_ICON } from "../../programsDefaults";
import { formatFeeRange, formatDurationRange } from "../../programsFormat";

export default function Routes({
  data,
  studyModes,
  stopNumber,
}: {
  data: ProgramsPageData["routes"];
  studyModes: StudyMode[];
  stopNumber: number;
}) {
  const r = data ?? {};
  const defaults = DEFAULT_PROGRAMS_PAGE.routes!;
  const heading = r.heading || defaults.heading;
  const subheading = r.subheading || defaults.subheading;
  const feeCaption = r.feeCaption || defaults.feeCaption;
  const feeCaptionNeedsVerification = r.feeCaptionNeedsVerification ?? defaults.feeCaptionNeedsVerification;

  return (
    <section className="section routes" id="routes" aria-labelledby="routes-heading">
      <div className="wrap">
        <span className="stop" data-stop={stopNumber} aria-hidden="true">{stopNumber}</span>
        <div className="prog-head">
          <div className="section-head">
            <h2 id="routes-heading">{heading}</h2>
            <p>{subheading}</p>
          </div>
          <p className="caption" style={{ maxWidth: "17rem" }}>
            {feeCaption} {feeCaptionNeedsVerification && <span className="flag" title="Ranges from the live page. Re-confirm with partner fee sheets each intake.">Verify</span>}
          </p>
        </div>

        <ul className="mode-grid">
          {studyModes.map((m) => (
            <li id={`route-${m.modeKey}`} key={m._id}>
              <article className="card mode hit" style={{ "--c": `var(--l-${m.modeKey})`, "--t": `var(--t-${m.modeKey})` } as React.CSSProperties}>
                <div className="mode__head">
                  <span className="icon-tile"><svg className="ico"><use href={`#${MODE_ICON[m.modeKey]}`} /></svg></span>
                  <span className="roundel" aria-hidden="true">{m.code}</span>
                </div>
                <div className="mode__body">
                  <h3><a href={m.href}>{m.name}</a></h3>
                  <p className="best">{m.bestForShort}</p>
                  <dl className="facts">
                    <div><dt>Fees</dt><dd>{formatFeeRange(m.feeMin, m.feeMax)}</dd></div>
                    <div><dt>Duration</dt><dd>{formatDurationRange(m.durationMinMonths, m.durationMaxMonths)}</dd></div>
                    <div><dt>Campus</dt><dd>{m.campusText}</dd></div>
                  </dl>
                  <p className="approvals"><b>Approval:</b> {m.approvalBody}</p>
                  <span className="go">Explore {m.name} <svg className="ico"><use href="#i-arrow" /></svg></span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
