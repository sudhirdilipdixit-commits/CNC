"use client";

import { useState } from "react";
import "./atlas-theme.css";
import AtlasIcons from "./AtlasIcons";
import Header from "./sections/Header";
import Footer from "./sections/Footer";
import MobileExtras from "./sections/MobileExtras";
import AtlasHomeSections from "./AtlasHomeSections";
import type { AtlasBlogPost, HomepageAtlasData } from "./types";

// Standalone /design-preview/home sandbox: same content sections as the
// real homepage, but with its own header/footer and the placeholder-content
// "review markers" toggle, for reviewing the design independent of the
// real site layout.
export default function AtlasHomeClient({
  data,
  posts,
}: {
  data: HomepageAtlasData | null;
  posts: AtlasBlogPost[];
}) {
  const [markersOn, setMarkersOn] = useState(true);

  return (
    <div className="atlas-theme">
      <AtlasIcons />
      <a className="skip" href="#atlas-main">Skip to content</a>

      <Header />
      <AtlasHomeSections data={data} posts={posts} markersOff={!markersOn} />
      <Footer />
      <MobileExtras markersOn={markersOn} onToggleMarkers={() => setMarkersOn((v) => !v)} />
    </div>
  );
}
