import LeadCTAButton from "@/components/forms/LeadCTAButton";
import { WA_LINK } from "./mbaMarketingData";

export default function FinalCta() {
  return (
    <section className="final" aria-labelledby="final-h">
      <svg className="rose" viewBox="0 0 200 200" aria-hidden="true">
        <g fill="none" stroke="#142b4a" strokeWidth={3}>
          <circle cx={100} cy={100} r={92} />
          <circle cx={100} cy={100} r={70} />
        </g>
        <path d="M100 4 116 100 100 196 84 100Z" fill="#142b4a" />
        <path d="M4 100 100 84 196 100 100 116Z" fill="#142b4a" opacity={0.6} />
      </svg>
      <div className="wrap">
        <div>
          <span className="eyebrow">
            <i style={{ background: "var(--paper)" }} />
            January 2027 session
          </span>
          <h2 id="final-h" style={{ marginTop: ".9rem" }}>
            Your MBA in Marketing starts with one conversation.
          </h2>
          <p>
            Tell us your budget and goal. A counsellor will help you pick the right university, and show you exactly
            what it costs.
          </p>
        </div>
        <div className="final__cta">
          <LeadCTAButton label="Get Free Counselling" className="btn btn--ink btn--lg" source="mba-marketing-final-cta" />
          <a className="btn btn--lg" href={WA_LINK} target="_blank" rel="noopener">
            <svg className="ico">
              <use href="#i-wa" />
            </svg>
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
