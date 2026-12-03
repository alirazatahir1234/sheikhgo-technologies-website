import React from "react";
import HeroSection from "@/components/hero/HeroSection";
import StatsSection from "@/components/common/StatsSection";
import ServicesShowcase from "@/components/services/ServicesShowcase";
import SolutionsOverview from "@/components/products/SolutionsOverview";
import IndustriesSection from "@/components/industries/IndustriesSection";
import NexusShowcase from "@/components/products/NexusShowcase";
import TechStackSection from "@/components/common/TechStackSection";
import ProcessTimeline from "@/components/common/ProcessTimeline";
import AboutLeadershipSection from "@/components/common/AboutLeadershipSection";
import HomeContactSection from "@/components/common/HomeContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesShowcase />
      <SolutionsOverview />
      <IndustriesSection />
      <NexusShowcase />
      <TechStackSection />
      <ProcessTimeline />
      <AboutLeadershipSection />
      <HomeContactSection />
    </>
  );
}
