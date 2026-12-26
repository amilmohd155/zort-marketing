import {
  HeroSection,
  MarqueeSection,
  HowitWorksSection,
  WordBand,
  FeatureSection,
  Faq,
  Responsible,
  CTA,
  Support,
} from "@/sections";

export default function Home() {
  return (
    <main className="bg-background overflow-x-clip">
      <HeroSection />
      <MarqueeSection />
      <HowitWorksSection />
      <WordBand />
      <FeatureSection />
      <Faq />
      <Responsible />
      <CTA />
      <Support />
    </main>
  );
}
