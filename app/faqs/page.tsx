import FaqSection from "@/components/faqs/FaqSection";
import FaqsHero from "@/components/faqs/FaqsHero";


export default function Faqs() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <FaqsHero />
      <FaqSection />
    </div>
  );
}
