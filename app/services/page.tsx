import ServiceHero from "@/components/services/ServiceHero";
import ServicesSection from "@/components/services/ServicesSection";


export default function Services() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ServiceHero />
      <ServicesSection />
    </div>
  );
}
