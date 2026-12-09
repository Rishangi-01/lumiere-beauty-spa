import TeamDetailsHero from "@/components/team/TeamDetailsHero";
import TeamDetailsSec from "@/components/team/TeamDetailsSec";


export default function TeamDetails() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TeamDetailsHero />
      <TeamDetailsSec />
    </div>
  );
}
