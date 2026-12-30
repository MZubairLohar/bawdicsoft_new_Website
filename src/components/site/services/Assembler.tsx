"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Box, iso } from "@/components/visuals/iso";
import { projects } from "@/content/projects";
import { disciplines, servicesIn, type DisciplineId, type Service } from "@/content/services";
import { Arrow } from "../Button";
import { usePlan } from "./plan";

const faces: Record<DisciplineId, [string, string, string]> = {
  ai: ["#8FB0FF", "#5F86EA", "#4169D2"],
  blockchain: ["#F3F1EC", "#B9B4A8", "#8F8A7E"],
  saas: ["#1B55FF", "#0E3BC4", "#0B2E9B"],
};

const starters = [
  { name: "AI product", slugs: ["mvp", "custom", "dashboard"] },
  { name: "Token launch", slugs: ["token", "contracts", "wallet"] },
  { name: "Mobile business", slugs: ["mobile", "web", "agents"] },
];

/** Each chosen service becomes a layer. Layers get thinner as the stack grows, so it always fits. */
function Stack({ plan }: { plan: Service[] }) {
  const step = Math.min(17, 88 / Math.max(plan.length, 1));
  const thick = step * 0.62;
  return (
    <svg viewBox="-62 -90 190 158" className="w-full" aria-hidden="true">
      <Box at={[0, 0, 0]} size={[62, 62, 3]} top="#292E35" left="#1C2025" right="#14171B" />
      {plan.map((service, index) => {
        const z = 6 + index * step;
        const [x, y] = iso(56, 6, z + thick / 2);
        const [top, left, right] = faces[service.discipline];
        return (
          <g key={service.slug} className="layer-drop">
            <Box at={[6, 6, z]} size={[50, 50, thick]} top={top} left={left} right={right} />
            <path d={`M${x + 2} ${y}h12`} stroke="#868E99" strokeWidth=".6" />
            <text x={x + 17} y={y + 2} fontSize={plan.length > 9 ? 5 : 6} fontWeight="600" fill="#F3F1EC">
              {service.name}
            </text>
          </g>
        );
      })}
      {!plan.length && (
        <path d="M0 -4L43.3 21V-4L0 -29L-43.3 -4V21L0 46L43.3 21M0 46V21M-43.3 -4L0 21L43.3 -4" fill="none" stroke="#5A626D" strokeWidth=".7" strokeDasharray="2.5 2.5" />
      )}
    </svg>
  );
}

/** The project of ours that shares the most with the plan. */
function closest(plan: Service[]) {
  let best = { score: 0, slug: "" };
  for (const project of projects) {
    const score = plan.reduce((sum, service) => sum + (service.related.includes(project.slug) ? 2 : 0) + (project.service.href.endsWith(`/${service.slug}`) ? 1 : 0), 0);
    if (score > best.score) best = { score, slug: project.slug };
  }
  return projects.find((project) => project.slug === best.slug);
}

export default function Assembler() {
  const { chosen, setChosen, toggle, plan, send } = usePlan();
  const section = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [pastTop, setPastTop] = useState(false);
  const similar = closest(plan);
  const spans = disciplines.filter((discipline) => plan.some((service) => service.discipline === discipline.id));

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.12 });
    if (section.current) observer.observe(section.current);
    // The opening section already marks what was added.
    const onScroll = () => setPastTop(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const summary = !plan.length
    ? "Nothing added yet."
    : spans.length > 1
      ? `${plan.length} services across ${spans.length} disciplines. One team can cover all of it.`
      : `${plan.length} ${plan.length === 1 ? "service" : "services"} in ${spans[0].name}.`;

  return (
    <>
      <section ref={section} id="assemble" className="on-dark section-tight scroll-mt-[var(--header-h)] overflow-hidden bg-ink-900 text-fg">
        <div className="wrap">
          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <h2 className="type-title">Assemble your project</h2>
            <p className="type-lead">Most products need more than one service. Stack up what yours needs and send us the plan.</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-muted">Start from</span>
            {starters.map((starter) => (
              <button key={starter.name} type="button" onClick={() => setChosen(starter.slugs)} className="choice">
                {starter.name}
              </button>
            ))}
            {plan.length > 0 && (
              <button type="button" onClick={() => setChosen([])} className="link ml-2 min-h-11">
                Clear
              </button>
            )}
          </div>

          <div className="mt-8 grid items-start gap-x-12 gap-y-8 lg:grid-cols-[1.15fr_1fr]">
            <div className="grid gap-6">
              {disciplines.map((discipline) => (
                <fieldset key={discipline.id} className="border-t border-line pt-4">
                  <legend className="float-left mb-3 flex w-full items-center gap-2.5 font-semibold">
                    <span aria-hidden="true" className="h-3 w-3 rounded-[2px]" style={{ background: faces[discipline.id][0] }} />
                    {discipline.name}
                  </legend>
                  <div className="clear-both grid gap-2 min-[480px]:grid-cols-2">
                    {servicesIn(discipline.id).map((service) => {
                      const added = chosen.includes(service.slug);
                      return (
                        <label
                          key={service.slug}
                          className={`flex min-h-[3.25rem] cursor-pointer items-center justify-between gap-3 rounded-[4px] border px-4 py-2 font-semibold leading-tight transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-volt-light ${
                            added ? "border-paper bg-paper text-ink-900" : "border-white/20 hover:border-white/60"
                          }`}
                        >
                          <input type="checkbox" checked={added} onChange={() => toggle(service.slug)} className="sr-only" />
                          {service.name}
                          <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 flex-none transition-transform duration-300 ${added ? "rotate-45" : ""}`} stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                            <path d="M8 1.5v13M1.5 8h13" />
                          </svg>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            <div>
              <Stack plan={plan} />
              <div className="border-t border-line pt-5">
                <p className="type-sub" aria-live="polite">
                  {summary}
                </p>
                <p className="mt-2 min-h-[1.6em] text-muted">
                  {similar ? (
                    <>
                      Closest to our work on{" "}
                      <Link href={`/portfolio/${similar.slug}`} className="link">
                        {similar.name}
                      </Link>
                    </>
                  ) : (
                    "Add a service, or start from an example."
                  )}
                </p>
                <button type="button" onClick={send} disabled={!plan.length} className="btn btn-primary mt-5 disabled:!cursor-not-allowed">
                  <span>Send this plan</span>
                  <span className="btn-arrow">
                    <Arrow />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Follows the visitor once something is added, and steps aside for the assembler itself. */}
      {plan.length > 0 && pastTop && !inView && (
        <a href="#assemble" className="plan-bar swap-in fixed bottom-4 left-1/2 z-40 flex min-h-14 items-center gap-4 rounded-[4px] bg-paper-bright py-2 pl-5 pr-2 font-semibold text-ink-900 shadow-[0_18px_50px_-10px_rgba(0,0,0,.6)] ring-1 ring-ink-900/15">
          <span className="num">
            {plan.length} {plan.length === 1 ? "service" : "services"} in your project
          </span>
          <span className="flex min-h-10 items-center gap-2 rounded-[3px] bg-volt px-3.5 text-white">
            Review <Arrow />
          </span>
        </a>
      )}
    </>
  );
}
