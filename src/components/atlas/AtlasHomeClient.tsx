"use client";

import { useRef, useState } from "react";
import "./atlas-theme.css";
import AtlasIcons from "./AtlasIcons";
import Header from "./sections/Header";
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
import Footer from "./sections/Footer";
import MobileExtras from "./sections/MobileExtras";
import { useScrollRoute } from "./useScrollRoute";
import type { AtlasBlogPost, HomepageAtlasData } from "./types";

export default function AtlasHomeClient({
  data,
  posts,
}: {
  data: HomepageAtlasData | null;
  posts: AtlasBlogPost[];
}) {
  const [markersOn, setMarkersOn] = useState(true);
  const mainRef = useRef<HTMLElement>(null);
  const { trailRef, underRef, inkRef, routeSvgRef, scrollProgress } = useScrollRoute(mainRef);

  const d = data ?? {};

  return (
    <div className={`atlas-theme${markersOn ? "" : " markers-off"}`}>
      <AtlasIcons />
      <a className="skip" href="#atlas-main">Skip to content</a>

      <Header scrollProgress={scrollProgress} />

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

      <Footer />
      <MobileExtras markersOn={markersOn} onToggleMarkers={() => setMarkersOn((v) => !v)} />
    </div>
  );
}
