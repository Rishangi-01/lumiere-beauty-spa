import CareerDetailsHero from "@/components/career/CareerDetailsHero";
import CareerDetailsSec from "@/components/career/CareerDetailsSec";

export default function CareerDetails() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <CareerDetailsHero />
      <CareerDetailsSec />
    </div>
  );
}
