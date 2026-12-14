"use client";

import { useLeadForm } from "@/components/forms/useLeadForm";
import LeadFormFields from "@/components/forms/LeadFormFields";

export default function Hero() {
  const form = useLeadForm({ source: "mba-marketing-hero", active: true });

  return (
    <section className="hero" aria-labelledby="h1">
      <div className="wrap">
        <div className="hero__intro">
          <p className="crumbs">
            <span>Distance &amp; Online MBA</span>
            <span aria-hidden="true">&rsaquo;</span>
            <b>Marketing specialisation</b>
            <span aria-hidden="true">&rsaquo;</span>
            <span>India 2026&ndash;27</span>
          </p>
          <h1 id="h1">
            Best universities for a <mark>Distance MBA</mark> in Marketing, compared for you.
          </h1>
          <p className="hero__sub">
            We have put <b>India&apos;s top universities</b> side by side on fees, mode and eligibility. Tell us your
            budget and goal, and a real counsellor sends you <b>a shortlist of 3</b> that fits, free.
          </p>
        </div>
        <div className="hero__details">
          <ul className="ticks">
            <li>
              <span className="tick">
                <svg className="ico">
                  <use href="#i-check" />
                </svg>
              </span>
              Total fees from &#8377;12,010 to &#8377;4 lakh, shown upfront
            </li>
            <li>
              <span className="tick">
                <svg className="ico">
                  <use href="#i-check" />
                </svg>
              </span>
              We check each university&apos;s approval for your intake year
            </li>
            <li>
              <span className="tick">
                <svg className="ico">
                  <use href="#i-check" />
                </svg>
              </span>
              Help with forms, documents and EMI options, at no cost to you
            </li>
          </ul>
          <div className="stats" role="list">
            <div className="stat" role="listitem">
              <b>All</b>
              <span>top universities compared</span>
            </div>
            <div className="stat" role="listitem">
              <b>&#8377;12K</b>
              <span>lowest total fee</span>
            </div>
            <div className="stat" role="listitem">
              <b>2 yrs</b>
              <span>study while you work</span>
            </div>
            <div className="stat" role="listitem">
              <b>&#8377;0</b>
              <span>for counselling</span>
            </div>
          </div>
          <ol className="route-strip" aria-label="How it works">
            <li>
              <span className="stop-n">1</span>Share your goal &amp; budget
            </li>
            <li>
              <span className="stop-n">2</span>Get 3 universities that fit
            </li>
            <li>
              <span className="stop-n">3</span>Enrol with free admission help
            </li>
          </ol>
          <div className="proof">
            <div className="faces" aria-hidden="true">
              <span className="face" style={{ background: "var(--p-grad)" }}>
                SK
              </span>
              <span className="face" style={{ background: "var(--p-biz)" }}>
                AR
              </span>
              <span className="face" style={{ background: "var(--p-pro)" }}>
                NP
              </span>
              <span className="face" style={{ background: "var(--peach)" }}>
                +
              </span>
            </div>
            <p>
              <b>3,000+ students advised since 2016</b>
              <br />
              by counsellors, not call-centre scripts.
            </p>
          </div>
        </div>

        <div className="lead card enq" id="lead">
          <div className="enq__head">
            <h2>Enquire Now</h2>
            <p>Free counselling. Takes 2 minutes.</p>
          </div>
          <div className="enq__body">
            {form.duplicate ? (
              <div className="done reveal-in" aria-live="polite">
                <span className="done__icon">
                  <svg className="ico">
                    <use href="#i-check" />
                  </svg>
                </span>
                <h2 style={{ fontSize: "1.5rem" }}>Already received!</h2>
                <p>Your enquiry has already been received. A counsellor will be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={form.handleSubmit} noValidate>
                <LeadFormFields form={form} />
              </form>
            )}
            <p className="secure">
              <svg className="ico">
                <use href="#i-badge" />
              </svg>
              Your number is never sold or shared.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
