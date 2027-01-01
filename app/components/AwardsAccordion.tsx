"use client";

import { useState, type CSSProperties } from "react";
import type { Award } from "../data/awards";
import { useScrollAnchor } from "../lib/useScrollAnchor";
import ToggleIcon from "./ToggleIcon";

const COLUMN_COUNT = 3;

/** Pads a row to three cells so every table shares the same three-column grid on desktop. */
const toThreeColumns = (cells: string[]) =>
  [...cells, ...Array(COLUMN_COUNT).fill("")].slice(0, COLUMN_COUNT);

/**
 * Year-and-name lists (board roles, most awards) use a compact two-part row and
 * fold into side-by-side columns instead of one very tall column. Lists with an
 * event or a reason column keep the table so each row stays readable.
 */
const shouldFold = (award: Award) => award.columns.length === 2;

/** Names per group; groups stack and flow across like newspaper columns. */
const ROWS_PER_GROUP = 10;

/**
 * Reads top to bottom, then left to right: groups of 10 fill the first column
 * downward before moving to the next. Four columns on desktop, two on tablets,
 * one on phones.
 */
function FoldedList({ rows }: { rows: string[][] }) {
  const groups: string[][][] = [];
  for (let i = 0; i < rows.length; i += ROWS_PER_GROUP) {
    groups.push(rows.slice(i, i + ROWS_PER_GROUP));
  }

  // How many groups each column holds at each layout width.
  const layout = {
    "--groups-sm": Math.ceil(groups.length / 2),
    "--groups-lg": Math.ceil(groups.length / 4),
  } as CSSProperties;

  return (
    <div
      style={layout}
      className="grid grid-cols-1 gap-x-12 gap-y-4 px-6 pt-6 pb-4 text-xs opacity-65 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-[repeat(var(--groups-sm),auto)] md:px-12 lg:grid-cols-4 lg:grid-rows-[repeat(var(--groups-lg),auto)]"
    >
      {groups.map((group, g) => (
        <ul key={g} className="flex flex-col">
          {group.map(([year, name], i) => (
            <li key={i} className="flex gap-4 pb-4">
              <span className="w-8 shrink-0 tabular-nums">{year}</span>
              <span>{name}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

const cellClass =
  "align-top pr-6 first:pl-6 first:whitespace-nowrap empty:hidden md:pr-0 md:first:pl-12 md:last:pr-12 md:empty:table-cell";

type AccordionProps = {
  items: Award[];
  /** Prefix for element ids, unique per accordion on the page. */
  id: string;
  /** What the rows list, for screen readers: "recipients", "office holders". */
  listLabel?: string;
};

/**
 * Click-to-open list of sections (awards, board roles). One section is open at
 * a time and the first starts open.
 */
export default function AwardsAccordion({
  items,
  id,
  listLabel = "recipients",
}: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const holdOnScreen = useScrollAnchor();

  /** Opens (or closes) a section, keeping its heading where the reader clicked it. */
  const toggle = (index: number, element: HTMLElement) => {
    holdOnScreen(element);
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className="flex w-full max-w-[1248px] flex-col pt-12 [overflow-anchor:none]">
      {items.map((award, index) => {
        const isOpen = index === openIndex;
        const panelId = `${id}-panel-${index}`;

        return (
          <section key={award.title}>
            <h2>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={(event) =>
                  toggle(index, event.currentTarget.parentElement!)
                }
                className={`group relative -mx-6 flex w-[calc(100%+3rem)] cursor-pointer flex-col gap-3 py-6 pr-16 pl-6 text-left transition-colors duration-300 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:flex-row md:items-start md:justify-between md:gap-12 ${
                  isOpen ? "bg-black/4" : "hover:bg-black/4"
                }`}
              >
                <span className="text-2xl font-bold uppercase">
                  {award.title}
                </span>
                {award.description && (
                  <span className="text-xs font-normal md:w-[492px] md:shrink-0">
                    {award.description}
                  </span>
                )}
                <ToggleIcon open={isOpen} className="absolute! top-8 right-6" />
              </button>
            </h2>

            <div
              id={panelId}
              role="region"
              aria-label={`${award.title} ${listLabel}`}
              inert={!isOpen}
              // Lighter than the header hover tint; bleeds past the column like the hover does.
              className={`-mx-6 grid w-[calc(100%+3rem)] bg-black/[0.0225] transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden px-6">
                {shouldFold(award) ? (
                  <FoldedList rows={award.rows} />
                ) : (
                  <table className="w-full table-auto md:table-fixed border-separate border-spacing-y-4 pt-2 pb-8 text-xs">
                    {/* Column titles only when there is more than a year and a name. */}
                    {award.columns.length === 3 && (
                      <thead>
                        <tr>
                          {toThreeColumns(award.columns).map((heading, i) => (
                            <th
                              key={i}
                              scope="col"
                              className={`text-left font-normal ${cellClass}`}
                            >
                              {heading}
                            </th>
                          ))}
                        </tr>
                      </thead>
                    )}
                    <tbody className="opacity-65">
                      {award.rows.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                          {toThreeColumns(row).map((cell, i) => (
                            <td key={i} className={cellClass}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
