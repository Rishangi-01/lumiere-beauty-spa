import PrivacyPolicyHero from "@/components/privacy-policy/PrivacyPolicyHero";
import PrivacyPolicySection from "@/components/privacy-policy/PrivacyPolicySection";


export default function PrivacyPolicy() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <PrivacyPolicyHero />
      <PrivacyPolicySection />
    </div>
  );
}
