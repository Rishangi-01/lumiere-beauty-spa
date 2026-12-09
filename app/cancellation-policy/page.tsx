import CancellationPolicyHero from "@/components/cancellation-policy/CancellationPolicyHero";
import CancellationPolicySec from "@/components/cancellation-policy/CancellationPolicySec";


export default function CancellationPolicy() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <CancellationPolicyHero />
      <CancellationPolicySec />
    </div>
  );
}
