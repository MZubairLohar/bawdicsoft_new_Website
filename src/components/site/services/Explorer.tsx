"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import BlockField from "@/components/visuals/BlockField";
import { disciplines, servicePath, services, servicesIn } from "@/content/services";
import { Arrow } from "../Button";
import { AddButton, usePlan } from "./plan";

/** One service from each discipline, shown in turn when the page opens. */
const opening = ["chat", "token", "mobile"];

export default function Explorer() {
  const [slug, setSlug] = useState(opening[0]);
  const [touched, setTouched] = useState(false);
  const intent = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { chosen } = usePlan();
  const service = services.find((item) => item.slug === slug)!;

  /* Plays once and rests, or stops as soon as the visitor chooses. */
  useEffect(() => {
    const next = opening[opening.indexOf(slug) + 1];
    if (touched || !next || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setSlug(next), 2800);
    return () => clearTimeout(timer);
  }, [slug, touched]);

  const pick = (next: string) => {
    clearTimeout(intent.current);
    setTouched(true);
    setSlug(next);
  };

  return (
    <section data-hero="dark" className="on-dark relative overflow-hidden bg-ink-950 text-fg">
      <div className="explorer-field">
        <BlockField shape={slug} zoom={0.98} />
      </div>

      <div className="wrap pointer-events-none relative flex flex-col pt-[calc(var(--header-h)+clamp(2rem,3.4vw,3.75rem))] lg:min-h-[min(100svh,62rem)] [&_:is(a,button)]:pointer-events-auto">
        <h1 className="type-hero lg:!text-[clamp(3.25rem,5.6vw,5.75rem)]">
          <span className="block font-light text-[#C3C8CF]">Twelve things</span>
          <span className="block font-bold">we build well.</span>
        </h1>

        <div className="order-3 mt-5 min-h-[16.5rem] sm:min-h-[12.5rem] max-w-[30rem] lg:order-none lg:mt-9" aria-live={touched ? "polite" : "off"}>
          <div key={slug} className="swap-in">
            <p className="type-title !text-[clamp(1.625rem,2.5vw,2.25rem)]">{service.name}</p>
            <p className="mt-2.5 text-[1.0938rem] text-muted">{service.intro}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link href={servicePath(service)} className="inline-flex min-h-11 items-center gap-2.5 rounded-[4px] bg-volt px-4 font-semibold text-white transition-colors hover:bg-volt-deep">
                See this service <Arrow />
              </Link>
              <AddButton service={service} />
            </div>
          </div>
        </div>

        <div className="order-2 h-[17rem] sm:h-[25rem] lg:order-none lg:h-auto lg:flex-1" />

        <div className="hero-foot order-4 mt-8 grid gap-x-10 gap-y-6 border-t border-line bg-ink-950 pb-9 pt-6 md:grid-cols-3">
          {disciplines.map((discipline) => (
            <div key={discipline.id}>
              <h2 className="text-muted">{discipline.name}</h2>
              <ul className="mt-2 grid gap-x-4 min-[430px]:grid-cols-2 md:grid-cols-1">
                {servicesIn(discipline.id).map((item) => {
                  const shown = item.slug === slug;
                  return (
                    <li key={item.slug}>
                      <button
                        type="button"
                        aria-pressed={shown}
                        onClick={() => pick(item.slug)}
                        onPointerEnter={(event) => {
                          if (event.pointerType !== "mouse") return;
                          clearTimeout(intent.current);
                          intent.current = setTimeout(() => pick(item.slug), 90);
                        }}
                        onPointerLeave={() => clearTimeout(intent.current)}
                        className={`flex min-h-10 w-full items-center text-left text-[1.125rem] leading-tight tracking-[-0.012em] transition-colors ${shown ? "font-semibold text-fg" : "text-[#C3C8CF] hover:text-fg"}`}
                      >
                        <span aria-hidden="true" className={`h-2.5 flex-none bg-volt transition-[width,margin] duration-300 ${shown ? "mr-3 w-5" : "w-0"}`} />
                        {item.name}
                        {chosen.includes(item.slug) && <span className="ml-2.5 rounded-[3px] bg-white px-1.5 text-[0.8125rem] font-semibold leading-5 text-ink-900">Added</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
