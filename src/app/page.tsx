import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Hero } from "@/components/sections/Hero";
import { ImpactMetrics } from "@/components/sections/ImpactMetrics";
import { MissionStrip } from "@/components/sections/MissionStrip";
import { FeaturedPrograms } from "@/components/sections/FeaturedPrograms";
import { FeaturedStories } from "@/components/sections/FeaturedStories";
import { Partners } from "@/components/sections/Partners";
import { Testimonials } from "@/components/sections/Testimonials";
import { GetHelpStrip } from "@/components/sections/GetHelpStrip";
import { DonateStrip } from "@/components/sections/DonateStrip";

export const metadata: Metadata = {
  title: "Bravehearts of Ethiopia Cancer Foundation — Fighting Cancer, Restoring Hope",
  description:
    "We provide free cancer screening, treatment support, and emotional care to thousands of patients and families across Ethiopia. Join us in the fight.",
};

export default function HomePage() {
  return (
    <PageWrapper noAnimation>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Impact Metrics */}
      <ImpactMetrics />

      {/* 3. Mission */}
      <MissionStrip />

      {/* 4. Programs */}
      <FeaturedPrograms />

      {/* 5. Stories */}
      <FeaturedStories />

      {/* 6. Partners */}
      <Partners />

      {/* 7. Testimonials */}
      <Testimonials />

      {/* 8. Get Help */}
      <GetHelpStrip />

      {/* 9. Donate */}
      <DonateStrip />
    </PageWrapper>
  );
}