import LeadCTAButton from "@/components/forms/LeadCTAButton";
import { PICKS, WA_LINK } from "./mbaMarketingData";
import { inr, perMonth } from "./mbaMarketingLogic";

export default function Picks() {
  return (
    <section className="section" id="picks" aria-labelledby="picks-h">
      <div className="wrap">
        <div className="section-head section-head--row">
          <div>
            <span className="eyebrow">
              <i />
              Counsellors&apos; shortlist
            </span>
            <h2 id="picks-h">Six universities students ask us about most.</h2>
            <p>
              Well-known names across budgets. Fees are total programme fees; monthly figures spread the fee over 24
              months to help you compare.
            </p>
          </div>
          <a className="text-link" href="#explore">
            See all universities
            <svg className="ico">
              <use href="#i-arrow" />
            </svg>
          </a>
        </div>
        <ul className="mba-picks">
          {PICKS.map((p) => (
            <li className="card mba-pick" key={p.abbr} style={{ "--pc": p.pastelVar } as React.CSSProperties}>
              <div className="mba-pick__top">
                <span className="chip">
                  {p.mode} {p.programme}
                </span>
                <span className="chip chip--ink">{p.tag}</span>
              </div>
              <div className="mba-pick__body">
                <div className="mba-pick__head">
                  <span className="mba-mono" data-l={p.abbr.length} aria-hidden="true">
                    {p.abbr}
                  </span>
                  <div>
                    <h3>{p.name}</h3>
                    <p className="prog-name">
                      {p.mode} {p.programme} in Marketing
                    </p>
                  </div>
                </div>
                <div className="mba-fee">
                  <div>
                    <small>Total programme fee</small>
                    <b>{inr(p.fee)}</b>
                  </div>
                  <div className="emi">
                    <strong>&asymp; {perMonth(p.fee)}/mo</strong>over 24 months
                  </div>
                </div>
                <dl className="mba-facts">
                  <div>
                    <dt>Duration</dt>
                    <dd>2 years</dd>
                  </div>
                  <div>
                    <dt>Eligibility</dt>
                    <dd>Grad, 50%</dd>
                  </div>
                  <div>
                    <dt>Approval</dt>
                    <dd>We verify</dd>
                  </div>
                </dl>
                <p className="mba-pick__why">{p.why}</p>
                <div className="mba-pick__cta">
                  <LeadCTAButton label="Get Free Counselling" className="btn btn--primary" source={`mba-marketing-pick-${p.abbr}`} />
                  <a
                    className="btn"
                    href={`${WA_LINK}?text=${encodeURIComponent(
                      `Hi, please share details of ${p.name} ${p.mode} ${p.programme} in Marketing.`
                    )}`}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Ask about ${p.abbr} on WhatsApp`}
                  >
                    <svg className="ico">
                      <use href="#i-wa" />
                    </svg>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
