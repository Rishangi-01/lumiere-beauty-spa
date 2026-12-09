import AboutHero from "@/components/about/AboutHero";
import AboutSection from "@/components/about/AboutSection";
import PricingSection from "@/components/about/PricingSection";
import QualityServices from "@/components/about/QualityServices";


export default function About() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <AboutHero />
      <AboutSection />
      <QualityServices />
      <PricingSection />
    </div>
  );
}
