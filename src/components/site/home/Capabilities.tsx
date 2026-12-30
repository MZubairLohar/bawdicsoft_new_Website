"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ServiceScene from "@/components/visuals/ServiceScene";
import { disciplines, servicePath, services, servicesIn, type DisciplineId } from "@/content/services";
import { Arrow } from "../Button";
import { useIdea } from "../idea";
import DemoStage, { preloadDemo } from "./DemoStage";

/* The demonstration each discipline opens with. */
const first: Record<DisciplineId, string> = { ai: "agents", blockchain: "token", saas: "dashboard" };

export default function Capabilities() {
  const [active, setActive] = useState<DisciplineId>("ai");
  const [slug, setSlug] = useState(first.ai);
  const tabs = useRef<HTMLDivElement>(null);
  const discipline = disciplines.find((item) => item.id === active)!;
  const options = servicesIn(active);
  const service = options.find((item) => item.slug === slug)!;

  /* The visitor's idea opens the demo it needs, here or from the hero. */
  const { idea, matches, demo, setDemo } = useIdea();
  const suggested = demo ?? matches[0]?.slug;
  useEffect(() => {
    const match = services.find((item) => item.slug === suggested);
    if (!match) return;
    setActive(match.discipline);
    setSlug(match.slug);
    setDemo(null);
  }, [suggested, setDemo]);
  const fits = matches.some((item) => item.slug === slug);

  const choose = (id: DisciplineId) => {
    setActive(id);
    setSlug(first[id]);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = disciplines.findIndex((item) => item.id === active);
    const next = (index + step + disciplines.length) % disciplines.length;
    choose(disciplines[next].id);
    tabs.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next].focus();
  };

  return (
    <section id="demos" data-nav="Our services" className="on-paper section-tight scroll-mt-[calc(var(--header-h)-1rem)] bg-paper">
      <div className="wrap">
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <h2 className="type-title">
            <span className="block">Three disciplines.</span> <span className="block">One accountable team.</span>
          </h2>
          <p className="type-lead">{fits ? `Opened for “${idea.trim()}”. All twelve demos work, so try the others too.` : "Twelve services, and a small working demo of each. Pick one and try it."}</p>
        </div>

        <div ref={tabs} role="tablist" aria-label="Capabilities" onKeyDown={onKeyDown} className="mt-10 grid border-t border-ink-900 md:grid-cols-3">
          {disciplines.map((item) => (
            <button
              key={item.id}
              id={`tab-${item.id}`}
              role="tab"
              type="button"
              aria-selected={active === item.id}
              aria-controls="capability-panel"
              tabIndex={active === item.id ? 0 : -1}
              onClick={() => choose(item.id)}
              className={`relative border-b border-line py-4 text-left md:border-b-0 md:py-5 md:pr-6 ${active === item.id ? "" : "text-muted hover:text-fg"}`}
            >
              <span
                className={`absolute left-0 top-0 h-[5px] w-full origin-left bg-volt transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${active === item.id ? "scale-x-100" : "scale-x-0"}`}
              />
              <span className="type-sub block transition-colors">{item.name}</span>
            </button>
          ))}
        </div>

        <div id="capability-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-6 grid gap-x-12 gap-y-8 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div key={active} className="swap-in">
            <p className="text-muted">{discipline.line}</p>
            <div role="group" aria-label={`${discipline.short} demos`} className="mt-4 grid grid-cols-2 gap-2.5">
              {options.map((item) => {
                const chosen = item.slug === slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    aria-pressed={chosen}
                    onClick={() => setSlug(item.slug)}
                    onPointerEnter={() => preloadDemo(item.slug)}
                    data-panel={chosen ? "lit" : "rest"}
                    className={`panel edge relative flex flex-col overflow-hidden rounded-[8px] text-left text-fg ${chosen ? "on-volt" : "on-paper"} bg-paper-deep`}
                  >
                    <span aria-hidden="true" className="panel-fill bg-volt" />
                    <ServiceScene slug={item.slug} on="paper" lit={chosen} className="relative mt-2 h-28 w-full sm:h-40 lg:h-[7.25rem]" />
                    <span className="relative flex min-h-[3.75rem] items-end p-3.5 pt-1.5 font-semibold leading-tight">{item.name}</span>
                  </button>
                );
              })}
            </div>
            <Link href={servicePath(service)} className="link mt-6 inline-flex items-center gap-2">
              More about {service.name.replace(/^(?!AI|SaaS|DeFi)./, (letter) => letter.toLowerCase())} <Arrow />
            </Link>
          </div>
          <DemoStage slug={slug} />
        </div>
      </div>
    </section>
  );
}
