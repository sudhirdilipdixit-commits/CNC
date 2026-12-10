import type { SpecializationsPageData } from "../../specializationsGuideTypes";
import { DEFAULT_SPECIALIZATIONS_PAGE } from "../../specializationsGuideDefaults";

export default function FinalCta({
  data,
  stopNumber,
}: {
  data: SpecializationsPageData["finalCta"];
  stopNumber: number;
}) {
  const f = data ?? {};
  const defaults = DEFAULT_SPECIALIZATIONS_PAGE.finalCta!;
  const heading = f.heading || defaults.heading;
  const body = f.body || defaults.body;
  const counsellorNote = f.counsellorNote || defaults.counsellorNote;
  const counsellorNoteNeedsVerification = f.counsellorNoteNeedsVerification ?? defaults.counsellorNoteNeedsVerification;
  const primaryCtaLabel = f.primaryCtaLabel || defaults.primaryCtaLabel;
  const secondaryCtaLabel = f.secondaryCtaLabel || defaults.secondaryCtaLabel;

  return (
    <section className="final" aria-labelledby="final-heading">
      <div className="wrap">
        <span className="stop stop--flag" data-stop={stopNumber} aria-hidden="true">
          {stopNumber}
          <svg className="stop__flag" viewBox="0 0 24 24" width={22} height={22}>
            <path d="M6 22V3" stroke="#142b4a" strokeWidth={2.5} strokeLinecap="round" />
            <path d="M6 3h13l-3.5 4.5L19 12H6Z" fill="#ffffff" stroke="#142b4a" strokeWidth={2} strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <h2 id="final-heading">{heading}</h2>
          <p>{body}</p>
        </div>
        <div className="final__side">
          <div className="people">
            <span className="faces" aria-hidden="true">
              {["var(--p-grad)", "var(--p-biz)", "var(--p-unsure)"].map((c, i) => (
                <span className="face" style={{ background: c }} key={i}>
                  <svg viewBox="0 0 40 40" fill="currentColor"><circle cx={20} cy={15} r={8} /><path d="M4 40c0-9 7-15 16-15s16 6 16 15Z" /></svg>
                </span>
              ))}
            </span>
            <p>{counsellorNote}{counsellorNoteNeedsVerification && <><br /><span className="flag" style={{ background: "#fff" }} title="Replace with commissioned photos of real counsellors.">Counsellor photos to be added</span></>}</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: ".75rem" }}>
            <a className="btn btn--ink" href="/contact/#enquiry">{primaryCtaLabel} <svg className="ico"><use href="#i-arrow" /></svg></a>
            <a className="btn" style={{ background: "var(--p-unsure)" }} href="/ai-counsellor/"><svg className="ico"><use href="#i-spark" /></svg>{secondaryCtaLabel}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
