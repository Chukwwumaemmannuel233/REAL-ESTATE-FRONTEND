"use client";

import HeroSection from "./HeroSection";
import FeaturedProperties from "./FeaturedProperties";
import MarketAndServices from "./MarketAndServices";
import ClosingSection from "./ClosingSection";
import ScrollToTopButton from "./ScrollToTopButton";

export default function HomePage() {
  return (
    <main className="overflow-x-hidden bg-[var(--background)] text-[var(--foreground)]">
      <HeroSection />
      <FeaturedProperties />
      <MarketAndServices />
      <ClosingSection />
      <ScrollToTopButton />
    </main>
  );
}
