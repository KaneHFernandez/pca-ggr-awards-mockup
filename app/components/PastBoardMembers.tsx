import { boardRoles } from "../data/board";
import type { Award } from "../data/awards";
import AwardsAccordion from "./AwardsAccordion";

/** Board roles in the same shape as awards, so they share the accordion. */
const roles: Award[] = boardRoles.map((role) => ({
  title: role.title,
  columns: ["Year", "Name"],
  rows: role.members.map(({ year, name }) => [year, name]),
}));

export default function PastBoardMembers() {
  return (
    <section aria-labelledby="past-board-members" className="flex w-full flex-col items-center">
      <h2
        id="past-board-members"
        className="font-display text-center text-5xl font-bold md:text-[64px]"
      >
        Past Board Members
      </h2>
      <AwardsAccordion items={roles} id="board" listLabel="office holders" />
    </section>
  );
}
