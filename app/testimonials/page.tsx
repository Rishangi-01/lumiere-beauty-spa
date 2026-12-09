import TestimonialHero from "@/components/testimonials/TestimonialHero";
import TestimonialSection from "@/components/testimonials/TestimonialSection";


export default function Testimonial() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TestimonialHero />
      <TestimonialSection />
    </div>
  );
}
