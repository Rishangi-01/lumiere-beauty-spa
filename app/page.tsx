import Image from "next/image";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import AboutSection from "@/components/home/AboutSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TeamSection from "@/components/home/TeamSection";
import AppointmentSection from "@/components/home/AppointmentSection";
import BlogSection from "@/components/home/BlogSection";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <TeamSection />
      <AppointmentSection />
      <BlogSection />
    </div>
  );
}
