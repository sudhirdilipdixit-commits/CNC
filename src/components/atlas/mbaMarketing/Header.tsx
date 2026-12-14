"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import LeadCTAButton from "@/components/forms/LeadCTAButton";
import { PHONE_DISPLAY, PHONE_TEL } from "./mbaMarketingData";

export default function Header() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      ticking = false;
    }
    function onScrollThrottled() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(onScroll);
    }
    onScroll();
    window.addEventListener("scroll", onScrollThrottled, { passive: true });
    window.addEventListener("resize", onScrollThrottled);
    return () => {
      window.removeEventListener("scroll", onScrollThrottled);
      window.removeEventListener("resize", onScrollThrottled);
    };
  }, []);

  return (
    <header className="mba-header">
      <div className="wrap">
        <a href="#top" className="logo" aria-label="CollegeNCourses">
          <Image src="/logo.webp" alt="CollegeNCourses" width={472} height={165} priority style={{ width: "auto" }} />
        </a>
        <div className="mba-header-actions">
          <a className="mba-header-phone" href={PHONE_TEL}>
            <span className="ring">
              <svg className="ico">
                <use href="#i-phone" />
              </svg>
            </span>
            <span>
              <small>Free counselling, 9am–8pm</small>
              {PHONE_DISPLAY}
            </span>
          </a>
          <a className="mba-icon-btn call-sm" href={PHONE_TEL} aria-label="Call a counsellor">
            <svg className="ico">
              <use href="#i-phone" />
            </svg>
          </a>
          <LeadCTAButton label="Get Free Counselling" className="btn btn--primary btn--sm mba-header-cta" source="mba-marketing-header" />
        </div>
      </div>
      <div className="trip" aria-hidden="true">
        <i style={{ width: `${progress * 100}%` }} />
      </div>
    </header>
  );
}
