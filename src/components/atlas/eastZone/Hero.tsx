"use client";

import { useEffect, useState } from "react";
import { useLeadForm } from "@/components/forms/useLeadForm";
import LeadFormFields from "@/components/forms/LeadFormFields";
import { CITIES, HERO_CITIES } from "./eastZoneData";
import { perMonth, type TopTenEntry } from "./eastZoneLogic";

interface HeroProps {
  topTen: TopTenEntry[];
  city: string;
  onCityChange: (city: string) => void;
}

export default function Hero({ topTen, city, onCityChange }: HeroProps) {
  const [swap, setSwap] = useState(false);
  const form = useLeadForm({ source: "east-zone-hero", active: true });

  useEffect(() => {
    setSwap(true);
    const t = setTimeout(() => setSwap(false), 500);
    return () => clearTimeout(t);
  }, [city]);

  const placeLabel = city && CITIES[city] ? CITIES[city].n : "East India";
  const lowestFee = topTen.length
    ? Math.min(...topTen.map((t) => t.university.feeAmount ?? Infinity).filter((n) => Number.isFinite(n)))
    : undefined;

  return (
    <section className="hero" aria-labelledby="h1">
      <div className="wrap">
        <div className="hero__intro">
          <p className="crumbs">
            <span>Distance &amp; Online MBA</span>
            <span aria-hidden="true">&rsaquo;</span>
            <b>East Zone</b>
            <span aria-hidden="true">&rsaquo;</span>
            <span>2026&ndash;27 rankings</span>
          </p>
          <h1 id="h1">
            Top 10 Distance MBA universities for students in{" "}
            <mark className={swap ? "swap" : ""}>{placeLabel}</mark>.
          </h1>
          <p className="hero__sub">
            Ranked and compared on <b>fee, approvals and study mode</b>, so you can earn your MBA without leaving your
            job or your city. Tell us your budget and a counsellor sends you <b>the 3 that fit</b>, free.
          </p>
          <div className="city-pick" role="radiogroup" aria-label="Where are you studying from?">
            <span>
              <svg className="ico">
                <use href="#i-pin" />
              </svg>
              I&apos;m in:
            </span>
            {HERO_CITIES.map((c) => (
              <button
                key={c}
                type="button"
                className="pill"
                role="radio"
                aria-checked={city === c}
                onClick={() => onCityChange(c)}
              >
                {CITIES[c].n}
              </button>
            ))}
            <button
              type="button"
              className="pill"
              role="radio"
              aria-checked={city === "other"}
              onClick={() => onCityChange("other")}
            >
              Elsewhere
            </button>
          </div>
        </div>

        <div className="hero__details">
          <ul className="ticks">
            <li>
              <span className="tick">
                <svg className="ico">
                  <use href="#i-check" />
                </svg>
              </span>
              Fees from &#8377;54,000 total, or about &#8377;2,250 a month
            </li>
            <li>
              <span className="tick">
                <svg className="ico">
                  <use href="#i-check" />
                </svg>
              </span>
              East-based names like Sikkim Manipal, Utkal &amp; Sambalpur, plus top online universities
            </li>
            <li>
              <span className="tick">
                <svg className="ico">
                  <use href="#i-check" />
                </svg>
              </span>
              We confirm approval and exam mode for your intake before you pay
            </li>
          </ul>
          <div className="stats" role="list">
            <div className="stat" role="listitem">
              <b>{topTen.length || 10}</b>
              <span>universities ranked for the East</span>
            </div>
            <div className="stat" role="listitem">
              <b>{lowestFee ? perMonth(lowestFee) : "₹2,250"}</b>
              <span>a month, lowest in our Top 10</span>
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
          <div className="proof">
            <div className="faces" aria-hidden="true">
              <span className="face" style={{ background: "var(--p-grad)" }}>
                RB
              </span>
              <span className="face" style={{ background: "var(--p-biz)" }}>
                SM
              </span>
              <span className="face" style={{ background: "var(--east)" }}>
                AP
              </span>
              <span className="face" style={{ background: "var(--p-pro)" }}>
                +
              </span>
            </div>
            <p>
              <b>1 lakh+ students have used CollegeNCourses</b>
              <br />
              to compare universities over 6+ years.
            </p>
          </div>
        </div>

        <div className="lead card enq">
          <div className="enq__head">
            <h2>Enquire Now</h2>
            <p>Free. Takes 2 minutes.</p>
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
