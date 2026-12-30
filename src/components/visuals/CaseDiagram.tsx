"use client";

import { useState } from "react";
import type { CaseStudy } from "@/content/case-studies";
import { Box } from "./iso";
import { Segmented } from "./parts";

type Kind = CaseStudy["diagram"];
const grey = { top: "#5A626D", left: "#3B424B", right: "#292E35" };
const pale = { top: "#D8DCE1", left: "#A5ACB6", right: "#868E99" };
const blue = { top: "#1B55FF", left: "#0E3BC4", right: "#0B2E9B" };
const light = { top: "#8FB0FF", left: "#5F86EA", right: "#4169D2" };

/* Each story as a structure: how things stood, and how they stood afterwards. */
const scenes: Record<Kind, { before: React.ReactNode; after: React.ReactNode; captions: [string, string] }> = {
  team: {
    before: (
      <>
        {[0, 1, 2, 3, 4, 5].map((level) => (
          <Box key={level} at={[0, 0, level * 9]} size={[30, 30, 7]} {...grey} />
        ))}
        <Box at={[44, 4, 0]} size={[12, 12, 14]} {...pale} />
        <Box at={[44, 24, 0]} size={[12, 12, 14]} {...pale} />
      </>
    ),
    after: (
      <>
        {[0, 1, 2].map((level) => (
          <Box key={level} at={[0, 0, level * 9]} size={[30, 30, 7]} {...grey} />
        ))}
        <Box at={[44, -16, 0]} size={[12, 12, 22]} {...blue} />
        <Box at={[44, 4, 0]} size={[12, 12, 14]} {...pale} />
        <Box at={[44, 24, 0]} size={[12, 12, 14]} {...pale} />
        <Box at={[44, 44, 0]} size={[12, 12, 22]} {...blue} />
        <Box at={[62, 14, 0]} size={[12, 12, 22]} {...blue} />
      </>
    ),
    captions: ["A backlog growing faster than the in-house team could clear it.", "Senior engineers joined the same team, and the backlog came down."],
  },
  modernise: {
    before: <Box at={[0, 0, 0]} size={[62, 62, 34]} {...grey} />,
    after: (
      <>
        {[0, 1, 2].flatMap((x) =>
          [0, 1, 2].map((y) => {
            const active = (x + y) % 3 === 0;
            return <Box key={`${x}${y}`} at={[x * 23, y * 23, 0]} size={[17, 17, active ? 30 : 18]} {...(active ? blue : light)} />;
          }),
        )}
      </>
    ),
    captions: ["One large system. A change anywhere touched everything.", "Separate services that can be tested, scaled and released alone."],
  },
  automation: {
    before: (
      <>
        {[[2, 0, 0], [30, 4, 0], [10, 22, 0], [44, 26, 0], [0, 46, 0], [30, 48, 0], [54, 2, 0]].map(([x, y], index) => (
          <Box key={index} at={[x, y, (index % 3) * 6]} size={[18, 13, 3]} {...(index % 2 ? grey : pale)} />
        ))}
      </>
    ),
    after: (
      <>
        {[0, 1, 2].map((index) => (
          <Box key={`in${index}`} at={[-26 + index * 2, 20, 6 + index * 6]} size={[16, 13, 3]} {...pale} />
        ))}
        <Box at={[12, 8, 0]} size={[30, 36, 28]} {...blue} />
        {[0, 1, 2, 3, 4].map((index) => (
          <Box key={`out${index}`} at={[56, 18, index * 5]} size={[18, 15, 3.4]} {...light} />
        ))}
      </>
    ),
    captions: ["Documents and data moved by hand, each in its own way.", "One workflow sorts, processes and files them the same way each time."],
  },
  infrastructure: {
    before: <Box at={[0, 0, 0]} size={[56, 56, 5]} {...grey} />,
    after: (
      <>
        <Box at={[0, 0, 0]} size={[56, 56, 5]} {...grey} />
        <Box at={[4, 4, 15]} size={[48, 48, 5]} {...pale} />
        <Box at={[8, 8, 30]} size={[40, 40, 5]} {...light} />
        <Box at={[14, 14, 45]} size={[28, 28, 9]} {...blue} />
      </>
    ),
    captions: ["A requirement: secure foundations that could be maintained for years.", "Documentation, monitoring and back end, supporting audit-ready contracts."],
  },
};

const views: Record<Kind, string> = {
  team: "-62 -66 140 126",
  modernise: "-66 -44 132 124",
  automation: "-74 -50 146 122",
  infrastructure: "-60 -66 120 130",
};

export function CaseScene({ kind, state = "after", className = "" }: { kind: Kind; state?: "before" | "after"; className?: string }) {
  return (
    <svg viewBox={views[kind]} className={className} aria-hidden="true">
      {scenes[kind][state]}
    </svg>
  );
}

export default function CaseDiagram({ kind }: { kind: Kind }) {
  const [state, setState] = useState<"before" | "after">("before");
  return (
    <figure className="on-dark rounded-[4px] bg-ink-900 p-6 text-fg sm:p-10">
      <Segmented
        label="Show the system"
        dark
        value={state}
        onChange={setState}
        options={[
          { id: "before", label: "Before" },
          { id: "after", label: "After" },
        ]}
      />
      <div key={state} className="swap-in py-6">
        <CaseScene kind={kind} state={state} className="mx-auto h-[clamp(15rem,34vw,25rem)] w-full" />
      </div>
      <figcaption className="type-sub min-h-[4.5rem] max-w-[34rem]" aria-live="polite">
        {scenes[kind].captions[state === "before" ? 0 : 1]}
      </figcaption>
    </figure>
  );
}
