"use client";

import { useRef } from "react";
import "./atlas-theme.css";
import Hero from "./sections/programs/Hero";
import Routes from "./sections/programs/Routes";
import Costs from "./sections/programs/Costs";
import Compare from "./sections/programs/Compare";
import Situations from "./sections/programs/Situations";
import Universities from "./sections/programs/Universities";
import Verify from "./sections/programs/Verify";
import Faq from "./sections/programs/Faq";
import FinalCta from "./sections/programs/FinalCta";
import { useScrollRoute } from "./useScrollRoute";
import { DEFAULT_STUDY_MODES } from "./programsDefaults";
import type { ProgramsPageData, StudyMode } from "./programsTypes";

/**
 * The /programs/ page's content sections (hero through final CTA). The real
 * site layout (src/app/(site)/layout.tsx) already supplies the shared
 * header/footer/mobile bar/lead modal/icon sprite, same as the homepage's
 * AtlasHomeSections — this component renders only the page body.
 */
export default function ProgramsPageSections({
  data,
  studyModes,
}: {
  data: ProgramsPageData | null;
  studyModes: StudyMode[];
}) {
  const mainRef = useRef<HTMLElement>(null);
  const { trailRef, underRef, inkRef, routeSvgRef } = useScrollRoute(mainRef);
  const d = data ?? {};
  const modes = studyModes.length ? studyModes : DEFAULT_STUDY_MODES;

  return (
    <div className="atlas-theme programs-page">
      <main id="atlas-main" ref={mainRef}>
        <svg className="route" ref={routeSvgRef} aria-hidden="true" focusable="false">
          <path className="trail" ref={trailRef} />
          <path className="ink-under" ref={underRef} />
          <path className="ink" ref={inkRef} />
        </svg>

        <Hero hero={d.hero} studyModes={modes} />
        <Routes data={d.routes} studyModes={modes} stopNumber={1} />
        <Costs data={d.costs} studyModes={modes} stopNumber={2} />
        <Compare data={d.compare} studyModes={modes} stopNumber={3} />
        <Situations data={d.situations} stopNumber={4} />
        <Universities data={d.universities} stopNumber={5} />
        <Verify data={d.verify} stopNumber={6} />
        <Faq data={d.faq} stopNumber={7} />
        <FinalCta data={d.finalCta} stopNumber={8} />
      </main>
    </div>
  );
}
