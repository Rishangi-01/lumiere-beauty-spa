import WellnessHero from "@/components/wellness/WellnessHero";
import WellnessSection from "@/components/wellness/WellnessSection";

export default function Wellness() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <WellnessHero />
      <WellnessSection />
    </div>
  );
}
