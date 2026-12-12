import LeadCTAButton from "@/components/forms/LeadCTAButton";
import type { FaqItem } from "./eastZoneLogic";

export default function Faq({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section className="section faq" aria-labelledby="faq-h">
      <div className="wrap grid">
        <div className="side-note">
          <span className="eyebrow">
            <i />
            FAQ
          </span>
          <h2
            id="faq-h"
            style={{ marginTop: "0.75rem", fontSize: "var(--fs-h2)", lineHeight: 1.04, fontWeight: 800, letterSpacing: "-0.03em" }}
          >
            Questions we hear from the East every day.
          </h2>
          <p>Still unsure? A 10-minute call usually settles it.</p>
          <LeadCTAButton label="Get Free Counselling" className="btn btn--primary" source="east-zone-faq" />
        </div>
        <div className="qa">
          {faqs.map((faq, i) => (
            <details name="east-zone-faq" key={faq._id} open={i === 0}>
              <summary>
                <h3>{faq.question}</h3>
                <span className="plus" aria-hidden="true">
                  <svg className="ico" style={{ width: "1rem", height: "1rem", strokeWidth: 3 }}>
                    <use href="#i-plus" />
                  </svg>
                </span>
              </summary>
              <div className="ans">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
