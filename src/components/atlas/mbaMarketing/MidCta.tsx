import LeadCTAButton from "@/components/forms/LeadCTAButton";
import { WA_LINK_MID } from "./mbaMarketingData";

export default function MidCta() {
  return (
    <section className="mid on-navy" aria-labelledby="mid-h">
      <div className="wrap">
        <div>
          <h2 id="mid-h">
            Seen enough options? <em>Let us narrow it to three.</em>
          </h2>
          <p>One call. One WhatsApp with your shortlist. No repeated sales calls.</p>
        </div>
        <div className="btns">
          <LeadCTAButton label="Get my free shortlist" className="btn btn--primary btn--lg" source="mba-marketing-mid-cta" />
          <a className="btn btn--lg" href={WA_LINK_MID} target="_blank" rel="noopener">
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
