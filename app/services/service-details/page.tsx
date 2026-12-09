import ServiceDetailHero from "@/components/services/ServiceDetailHero";
import ServiceDetailSection from "@/components/services/ServiceDetailSection";


export default function ServiceDetail() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ServiceDetailHero />
      <ServiceDetailSection />
    </div>
  );
}
