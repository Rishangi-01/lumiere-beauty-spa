import GetQuoteHero from "@/components/get-a-quote/GetQuoteHero";
import GetQuoteSection from "@/components/get-a-quote/GetQuoteSection";


export default function GetQuote() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <GetQuoteHero />
      <GetQuoteSection />
    </div>
  );
}
