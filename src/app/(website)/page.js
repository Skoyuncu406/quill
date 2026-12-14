import HeroSection from "@/components/sections/HeroSection";

import FeaturedCollections from "@/components/sections/FeaturedCollections";

import SectionReveal from "@/components/animations/SectionReveal";

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}

      <HeroSection />

      {/* FEATURED COLLECTIONS */}

      <SectionReveal duration={1.8} distance={45} start="top 88%">
        <FeaturedCollections />
      </SectionReveal>
    </>
  );
}
