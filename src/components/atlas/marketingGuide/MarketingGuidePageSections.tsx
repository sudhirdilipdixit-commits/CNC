"use client";

import { useRef } from "react";
import "../atlas-theme.css";
import { useScrollRoute } from "../useScrollRoute";
import Hero from "./sections/Hero";
import Chapters from "./sections/Chapters";
import Brief from "./sections/Brief";
import WhatItIs from "./sections/WhatItIs";
import Fits from "./sections/Fits";
import Curriculum from "./sections/Curriculum";
import Careers from "./sections/Careers";
import Salary from "./sections/Salary";
import Top10 from "./sections/Top10";
import FeesModes from "./sections/FeesModes";
import Quiz from "./sections/Quiz";
import Faq from "./sections/Faq";
import GoDeeper from "./sections/GoDeeper";
import FinalCta from "./sections/FinalCta";

export default function MarketingGuidePageSections() {
  const mainRef = useRef<HTMLElement>(null);
  const { trailRef, underRef, inkRef, routeSvgRef } = useScrollRoute(mainRef);

  return (
    <div className="atlas-theme specialization-detail-page">
      <main id="atlas-main" ref={mainRef}>
        <svg className="route" ref={routeSvgRef} aria-hidden="true" focusable="false">
          <path className="trail" ref={trailRef} />
          <path className="ink-under" ref={underRef} />
          <path className="ink" ref={inkRef} />
        </svg>
        <Hero />
        <Chapters />
        <Brief stopNumber={1} />
        <WhatItIs stopNumber={2} />
        <Fits stopNumber={3} />
        <Curriculum stopNumber={4} />
        <Careers stopNumber={5} />
        <Salary stopNumber={6} />
        <Top10 stopNumber={7} />
        <FeesModes stopNumber={8} />
        <Quiz stopNumber={9} />
        <Faq stopNumber={10} />
        <GoDeeper />
        <FinalCta stopNumber={11} />
      </main>
    </div>
  );
}
