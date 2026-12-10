"use client";

import { useRef } from "react";
import "./atlas-theme.css";
import Hero from "./sections/specializations-guide/Hero";
import Grid from "./sections/specializations-guide/Grid";
import CareerMap from "./sections/specializations-guide/CareerMap";
import FiveQuestions from "./sections/specializations-guide/FiveQuestions";
import NewTracks from "./sections/specializations-guide/NewTracks";
import Faq from "./sections/specializations-guide/Faq";
import FinalCta from "./sections/specializations-guide/FinalCta";
import { useScrollRoute } from "./useScrollRoute";
import { DEFAULT_SPEC_CARDS } from "./specializationsGuideDefaults";
import type { SpecializationsPageData } from "./specializationsGuideTypes";

/**
 * The /specializations-guide/ page's content sections (hero through final
 * CTA). The real site layout (src/app/(site)/layout.tsx) already supplies
 * the shared header/footer/mobile bar/lead modal/icon sprite, same as the
 * homepage's AtlasHomeSections and the Programs page's ProgramsPageSections
 * — this component renders only the page body.
 */
export default function SpecializationsGuidePageSections({
  data,
}: {
  data: SpecializationsPageData | null;
}) {
  const mainRef = useRef<HTMLElement>(null);
  const { trailRef, underRef, inkRef, routeSvgRef } = useScrollRoute(mainRef);
  const d = data ?? {};
  const specializations = d.specializations?.length ? d.specializations : DEFAULT_SPEC_CARDS;

  return (
    <div className="atlas-theme specializations-guide-page">
      <main id="atlas-main" ref={mainRef}>
        <svg className="route" ref={routeSvgRef} aria-hidden="true" focusable="false">
          <path className="trail" ref={trailRef} />
          <path className="ink-under" ref={underRef} />
          <path className="ink" ref={inkRef} />
        </svg>

        <Hero hero={d.hero} specializations={specializations} />
        <Grid specializations={specializations} stopNumber={1} />
        <CareerMap data={d.careerMap} specializations={specializations} stopNumber={2} />
        <FiveQuestions data={d.fiveQuestions} specializations={specializations} stopNumber={3} />
        <NewTracks data={d.newTracks} stopNumber={4} />
        <Faq data={d.faq} stopNumber={5} />
        <FinalCta data={d.finalCta} stopNumber={6} />
      </main>
    </div>
  );
}
