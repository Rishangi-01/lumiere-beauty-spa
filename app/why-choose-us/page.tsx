import WhyChooseUsHero from "@/components/why-choose-us/WhyChooseUsHero";
import WhyChooseUsSec from "@/components/why-choose-us/WhyChooseUsSec";


export default function WhyChooseUs() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <WhyChooseUsHero />
      <WhyChooseUsSec />
    </div>
  );
}
