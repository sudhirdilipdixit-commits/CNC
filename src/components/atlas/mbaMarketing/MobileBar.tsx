"use client";

import LeadCTAButton from "@/components/forms/LeadCTAButton";
import { PHONE_TEL, WA_LINK } from "./mbaMarketingData";

export default function MobileBar() {
  return (
    <>
      <div className="mbar-space" />
      <nav className="mbar" aria-label="Quick actions">
        <a className="ic" href={PHONE_TEL} aria-label="Call a counsellor">
          <svg className="ico">
            <use href="#i-phone" />
          </svg>
        </a>
        <a className="ic wa" href={WA_LINK} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <svg className="ico">
            <use href="#i-wa" />
          </svg>
        </a>
        <LeadCTAButton label="Free Counselling" className="go" source="mba-marketing-mbar" />
      </nav>
      <div className="wa-float">
        <span>Questions? Chat with a counsellor</span>
        <a href={WA_LINK} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <svg className="ico">
            <use href="#i-wa" />
          </svg>
        </a>
      </div>
    </>
  );
}
