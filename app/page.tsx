import AwardsAccordion from "./components/AwardsAccordion";
import PastBoardMembers from "./components/PastBoardMembers";
import { awards } from "./data/awards";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center gap-2.5 px-6 py-24 text-foreground">
      <h1 className="font-display text-center text-5xl font-bold md:text-[64px]">PCA-GGR Awards</h1>
      <AwardsAccordion items={awards} id="award" />
      <div className="mt-24 flex w-full justify-center">
        <PastBoardMembers />
      </div>
    </main>
  );
}
