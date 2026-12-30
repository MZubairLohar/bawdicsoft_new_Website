"use client";

import { useState } from "react";
import { Segmented } from "@/components/visuals/parts";

/** Lets the visitor flip between how things are and how they could be. */
export default function BeforeAfter({ items }: { items: { before: string; after: string }[] }) {
  const [view, setView] = useState<"before" | "after">("before");
  return (
    <div>
      <Segmented
        label="Compare"
        dark
        value={view}
        onChange={setView}
        options={[
          { id: "before", label: "Today" },
          { id: "after", label: "With BawdicSoft" },
        ]}
      />
      <ul className="mt-8 border-t border-line" aria-live="polite">
        {items.map((item, index) => (
          <li key={item.before} className="grid min-h-[6.5rem] items-center border-b border-line py-5 sm:min-h-[7rem]">
            <span
              key={view}
              className={`swap-in type-title !text-[clamp(1.5rem,3vw,2.5rem)] ${view === "before" ? "!font-light text-ink-300" : ""}`}
              style={{ animationDelay: `${index * 70}ms` }}
            >
              {item[view]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
