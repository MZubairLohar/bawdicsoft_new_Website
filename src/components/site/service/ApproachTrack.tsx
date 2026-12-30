"use client";

import { useState } from "react";
import ProcessTrack from "../ProcessTrack";

/** Every step stays readable. The block only marks where you are. */
export default function ApproachTrack({ steps }: { steps: { title: string; text: string }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="mx-auto max-w-[68rem]">
      <div className="hidden lg:block">
        <ProcessTrack count={steps.length} active={active} onChange={setActive} light />
      </div>
      <ol className="grid gap-2 lg:mt-2 lg:grid-cols-4 lg:gap-0">
        {steps.map((step, index) => {
          const shown = index === active;
          return (
            <li key={step.title}>
              <button
                type="button"
                aria-pressed={shown}
                onClick={() => setActive(index)}
                className={`flex h-full w-full flex-col justify-start rounded-[4px] p-5 text-left transition-colors duration-300 lg:text-center ${shown ? "bg-ink-950 text-paper" : "hover:bg-ink-950/[0.06]"}`}
              >
                <span className="type-sub block">{step.title}</span>
                <span className={`mt-2 block leading-normal ${shown ? "text-ink-300" : "text-muted"}`}>{step.text}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
