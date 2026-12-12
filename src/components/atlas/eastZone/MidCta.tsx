import LeadCTAButton from "@/components/forms/LeadCTAButton";
import { WA_LINK_SHORTLIST } from "./eastZoneData";

export default function MidCta() {
  return (
    <section className="mid on-navy" aria-labelledby="mid-h">
      <div className="wrap">
        <div>
          <h2 id="mid-h">
            Ten is still a lot. <em>Let us narrow it to three.</em>
          </h2>
          <p>One call with a counsellor who knows the East. One WhatsApp with your shortlist. No repeated sales calls.</p>
        </div>
        <div className="btns">
          <LeadCTAButton label="Get Free Counselling" className="btn btn--primary btn--lg" source="east-zone-mid-cta" />
          <a className="btn btn--lg" href={WA_LINK_SHORTLIST} target="_blank" rel="noopener">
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
