"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ServiceScene from "@/components/visuals/ServiceScene";
import { servicePath, servicesIn, type DisciplineId } from "@/content/services";
import { Arrow } from "../Button";
import { AddButton } from "./plan";

/* The chosen panel always contrasts with its section. */
const looks = {
  ai: { scene: "paper", rest: "on-paper bg-paper-deep", lit: "on-volt", fill: "bg-volt" },
  blockchain: { scene: "ink", rest: "on-dark bg-ink-800", lit: "on-volt", fill: "bg-volt" },
  saas: { scene: "volt", rest: "on-volt bg-volt-deep", lit: "on-dark", fill: "bg-ink-950" },
} as const;

type Form = "tall" | "wide" | "small";

/* Each discipline has its own arrangement on large screens. Reading order never changes. */
const plans: Record<DisciplineId, { grid: string; cells: [string, Form][] }> = {
  ai: {
    grid: "lg:grid-rows-[20rem_minmax(23rem,auto)]",
    cells: [["lg:col-span-6 lg:row-span-2", "tall"], ["lg:col-span-6", "wide"], ["lg:col-span-3", "small"], ["lg:col-span-3", "small"]],
  },
  blockchain: {
    grid: "lg:grid-rows-[minmax(26rem,auto)_20rem]",
    cells: [["lg:col-span-8", "wide"], ["lg:col-span-4", "small"], ["lg:col-span-5", "wide"], ["lg:col-span-7", "wide"]],
  },
  saas: {
    grid: "lg:grid-rows-[minmax(26rem,auto)_minmax(22rem,auto)]",
    cells: [["lg:col-span-12", "wide"], ["lg:col-span-4", "small"], ["lg:col-span-4", "small"], ["lg:col-span-4", "small"]],
  },
};

const sceneAt: Record<Form, string> = {
  tall: "h-52 sm:h-60 lg:h-auto lg:min-h-[19rem] lg:flex-1",
  wide: "h-52 sm:h-60 lg:absolute lg:inset-y-4 lg:right-0 lg:h-[calc(100%-2rem)] lg:w-[56%]",
  small: "h-52 sm:h-60 lg:h-auto lg:min-h-[9rem] lg:flex-1",
};

/** Four living panels. Pointing at one, reaching it by keyboard or swiping to it lights it up. */
export default function Panels({ discipline }: { discipline: DisciplineId }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const look = looks[discipline];
  const plan = plans[discipline];

  // On phones the panels sit in a row that swipes. The one in the middle is lit.
  useEffect(() => {
    const row = list.current;
    if (!row) return;
    const watch = new IntersectionObserver(
      (entries) => {
        if (row.scrollWidth <= row.clientWidth) return;
        for (const entry of entries) if (entry.isIntersecting) setActive([...row.children].indexOf(entry.target));
      },
      { root: row, rootMargin: "0px -45% 0px -45%" },
    );
    for (const panel of row.children) watch.observe(panel);
    return () => watch.disconnect();
  }, []);

  return (
    <ul
      ref={list}
      className={`no-scrollbar relative -mx-[clamp(1.25rem,4.2vw,3.5rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[clamp(1.25rem,4.2vw,3.5rem)] [scroll-padding-inline:clamp(1.25rem,4.2vw,3.5rem)] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-12 ${plan.grid}`}
    >
      {servicesIn(discipline).map((service, index) => {
        const lit = index === active;
        const [cell, form] = plan.cells[index];
        const lead = index === 0;
        return (
          <li
            key={service.slug}
            id={`panel-${service.slug}`}
            data-panel={lit ? "lit" : "rest"}
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
            onFocus={() => setActive(index)}
            className={`panel edge group relative flex w-[82vw] max-w-[24rem] flex-none snap-center flex-col overflow-hidden rounded-[10px] text-fg md:w-auto md:max-w-none ${look.rest} ${lit ? look.lit : ""} ${cell}`}
          >
            <span aria-hidden="true" className={`panel-fill ${look.fill}`} />
            <ServiceScene slug={service.slug} on={look.scene} lit={lit} className={`relative w-full ${sceneAt[form]}`} />

            <div className={`relative mt-auto flex flex-col p-5 sm:p-6 ${lead ? "lg:p-8" : ""} ${form === "wide" ? "lg:h-full lg:w-[52%]" : ""}`}>
              <h3 className={lead ? "type-title !text-[clamp(1.625rem,3vw,2.75rem)]" : "type-sub"}>
                {/* The whole panel is the link. The add button sits above it. */}
                <Link href={servicePath(service)} className="outline-offset-4 before:absolute before:inset-0 before:content-[''] lg:before:-inset-[100vmax]">
                  {service.name}
                </Link>
              </h3>
              <p className={`mt-2 ${lead ? "max-w-[32rem] text-[1.0625rem]" : "max-w-[20rem]"} leading-snug text-muted`}>{lead ? service.intro : service.menu}</p>
              {lead && (
                <ul className={`mt-5 hidden gap-x-8 border-t border-line lg:grid ${form === "tall" ? "lg:grid-cols-2" : ""}`}>
                  {service.included.map((item) => (
                    <li key={item} className="border-b border-line py-2 text-[0.9688rem] leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              <div className={`mt-5 flex items-center justify-between gap-3 ${form === "wide" ? "lg:mt-auto lg:justify-start lg:pt-5" : ""}`}>
                <AddButton service={service} />
                <span aria-hidden="true" className="panel-go">
                  <Arrow />
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
