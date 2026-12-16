"use client";

import { useMemo, useState, useCallback } from "react";
import AtlasIcons from "@/components/atlas/AtlasIcons";
import "./mba-marketing-theme.css";
import Header from "@/components/layout/Header";
import LeadModal from "@/components/forms/LeadModal";
import Hero from "./Hero";
import UniMarquee from "./UniMarquee";
import Picks from "./Picks";
import Finder from "./Finder";
import Explorer from "./Explorer";
import MidCta from "./MidCta";
import WhyUs from "./WhyUs";
import Outcomes from "./Outcomes";
import Faq, { type FaqItem } from "./Faq";
import FinalCta from "./FinalCta";
import Footer from "@/components/layout/Footer";
import MobileBar from "./MobileBar";
import { buildUniverse, type CourseCardItem } from "./mbaMarketingLogic";

export interface MbaMarketingClientProps {
  courseItems: CourseCardItem[];
  faqs: FaqItem[];
}

export default function MbaMarketingClient({ courseItems, faqs }: MbaMarketingClientProps) {
  const universe = useMemo(() => buildUniverse(courseItems), [courseItems]);
  const [headerModalOpen, setHeaderModalOpen] = useState(false);
  const openHeaderLeadForm = useCallback(() => setHeaderModalOpen(true), []);

  return (
    <div className="atlas-theme mba-marketing-page">
      <AtlasIcons />
      <Header onOpenLeadForm={openHeaderLeadForm} />
      <LeadModal open={headerModalOpen} onClose={() => setHeaderModalOpen(false)} source="mba-marketing-header" />
      <main id="top">
        <Hero />
        <UniMarquee />
        <Picks universe={universe} />
        <Finder universe={universe} />
        <Explorer universe={universe} />
        <MidCta />
        <WhyUs />
        <Outcomes />
        <Faq faqs={faqs} />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
    </div>
  );
}
