"use client";

import { useRef } from "react";
import "./atlas-theme.css";
import Hero from "./sections/Hero";
import Promise from "./sections/Promise";
import Programmes from "./sections/Programmes";
import Budget from "./sections/Budget";
import AiCounsellor from "./sections/AiCounsellor";
import Testimonials from "./sections/Testimonials";
import WhyUs from "./sections/WhyUs";
import Blog from "./sections/Blog";
import Faq from "./sections/Faq";
import FinalCta from "./sections/FinalCta";
import { useScrollRoute } from "./useScrollRoute";
import type { AtlasBlogPost, HomepageAtlasData } from "./types";

/**
 * Just the Atlas homepage's content sections (hero through final CTA),
 * for embedding inside the real site layout, which already supplies the
 * header/footer/mobile bar site-wide. /design-preview/home instead uses
 * AtlasHomeClient, which wraps these same sections with its own
 * header/footer for a standalone, non-indexed preview.
 */
export default function AtlasHomeSections({
  data,
  posts,
  markersOff = true,
}: {
  data: HomepageAtlasData | null;
  posts: AtlasBlogPost[];
  markersOff?: boolean;
}) {
  const mainRef = useRef<HTMLElement>(null);
  const { trailRef, underRef, inkRef, routeSvgRef } = useScrollRoute(mainRef);
  const d = data ?? {};

  return (
    // The atlas-theme stylesheet positions .stop markers and the header's
    // top progress bar relative to `.atlas-theme main > section > .wrap`
    // specifically (see atlas-theme.css) — that selector needs .atlas-theme
    // on an ancestor of a real <main>, not merged onto the same element.
    <div className={`atlas-theme${markersOff ? " markers-off" : ""}`}>
      <main id="atlas-main" ref={mainRef}>
        <svg className="route" ref={routeSvgRef} aria-hidden="true" focusable="false">
          <path className="trail" ref={trailRef} />
          <path className="ink-under" ref={underRef} />
          <path className="ink" ref={inkRef} />
        </svg>

        <Hero hero={d.hero} paths={d.paths} />
        <Promise data={d.promise} stopNumber={1} />
        <Programmes data={d.programmes} stopNumber={2} />
        <Budget data={d.budget} stopNumber={3} />
        <AiCounsellor data={d.aiCounsellor} stopNumber={4} />
        <Testimonials data={d.testimonials} stopNumber={5} />
        <Blog data={d.blog} posts={posts} stopNumber={6} />
        <WhyUs data={d.whyUs} stopNumber={7} />
        <Faq data={d.faq} stopNumber={8} />
        <FinalCta data={d.finalCta} stopNumber={9} />
      </main>
    </div>
  );
}
