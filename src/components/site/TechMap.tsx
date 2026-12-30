"use client";

import { useState } from "react";
import { techGroups } from "@/content/company";
import { disciplines, type DisciplineId } from "@/content/services";

const y = (index: number, count: number) => ((index + 0.5) / count) * 100;

/** Shows which technologies each discipline draws on, and which are shared. */
export default function TechMap() {
  const [active, setActive] = useState<DisciplineId | null>("ai");

  return (
    <section data-nav="Technology" className="on-dark section bg-ink-900 text-fg">
      <div className="wrap">
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <h2 className="type-title">One stack, shared across the team.</h2>
          <p className="type-lead">The same foundations sit under all three disciplines. That is what lets one product use more than one of them.</p>
        </div>

        <div className="mt-12 grid gap-y-8 lg:grid-cols-[17rem_minmax(5rem,0.55fr)_2fr]">
          <div role="group" aria-label="Choose a discipline" className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:auto-rows-fr lg:grid-cols-1 lg:gap-0">
            {disciplines.map((discipline) => (
              <div key={discipline.id} className="flex items-center">
                <button
                  type="button"
                  aria-pressed={active === discipline.id}
                  onClick={() => setActive(active === discipline.id ? null : discipline.id)}
                  className={`w-full rounded border px-5 py-4 text-left text-[1.0625rem] font-semibold leading-tight transition-colors ${
                    active === discipline.id ? "border-volt bg-volt text-white" : "border-white/20 hover:border-white/60"
                  }`}
                >
                  {discipline.short}
                </button>
              </div>
            ))}
          </div>

          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden h-full w-full lg:block" aria-hidden="true">
            {disciplines.flatMap((discipline, from) =>
              techGroups.map((group, to) => {
                if (!(group.disciplines as readonly string[]).includes(discipline.id)) return null;
                const lit = active === discipline.id;
                return (
                  <path
                    key={`${discipline.id}-${group.name}`}
                    d={`M0 ${y(from, disciplines.length)}H22L78 ${y(to, techGroups.length)}H100`}
                    fill="none"
                    stroke={lit ? "#1B55FF" : "#3B424B"}
                    strokeWidth={lit ? 3 : 1}
                    vectorEffect="non-scaling-stroke"
                    className="transition-[stroke] duration-300"
                    style={{ opacity: active && !lit ? 0.45 : 1 }}
                  />
                );
              }),
            )}
          </svg>

          <dl className="grid lg:auto-rows-fr">
            {techGroups.map((group) => {
              const lit = !active || (group.disciplines as readonly string[]).includes(active);
              return (
                <div key={group.name} className={`flex flex-col justify-center border-t border-line py-6 transition-colors duration-300 last:border-b lg:min-h-[8.25rem] ${lit ? "" : "text-ink-400"}`}>
                  <dt className="text-[1.125rem] font-semibold">{group.name}</dt>
                  <dd className={`mt-1.5 ${lit ? "text-ink-300" : ""}`}>{group.items.join(", ")}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
