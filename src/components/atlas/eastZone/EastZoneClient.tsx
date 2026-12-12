"use client";

import { useState } from "react";
import "../atlas-theme.css";
import Hero from "./Hero";
import UniMarquee from "./UniMarquee";
import Top10 from "./Top10";
import MidCta from "./MidCta";
import EastLineMap from "./EastLineMap";
import Explorer from "./Explorer";
import WhyUs from "./WhyUs";
import Hubs from "./Hubs";
import Faq from "./Faq";
import FinalCta from "./FinalCta";
import EastZoneMobileBar from "./EastZoneMobileBar";
import type { EastZoneUniversity, FaqItem, TopTenEntry } from "./eastZoneLogic";

export interface EastZoneClientProps {
  topTen: TopTenEntry[];
  faqs: FaqItem[];
  universities: EastZoneUniversity[];
}

export default function EastZoneClient({ topTen, faqs, universities }: EastZoneClientProps) {
  const [city, setCity] = useState("kolkata");

  return (
    <div className="atlas-theme east-zone-page">
      <main id="atlas-main">
        <Hero topTen={topTen} city={city} onCityChange={setCity} />
        <UniMarquee universities={universities} />
        <Top10 topTen={topTen} />
        <MidCta />
        <EastLineMap universities={universities} city={city} onCityChange={setCity} />
        <Explorer universities={universities} />
        <WhyUs />
        <Hubs />
        <Faq faqs={faqs} />
        <FinalCta city={city} />
      </main>
      <EastZoneMobileBar />
    </div>
  );
}
