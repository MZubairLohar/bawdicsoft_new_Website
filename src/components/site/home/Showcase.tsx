"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { featuredProjects } from "@/content/projects";
import { ButtonLink } from "../Button";
import { ProjectLinks, themeStyle } from "../ProjectPanel";

/** The whole width of the page takes on the chosen project's colours. */
export default function Showcase() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(0);
  const names = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const intent = useRef<ReturnType<typeof setTimeout>>(undefined);
  const project = featuredProjects[active];
  const last = featuredProjects.length - 1;

  const show = (index: number) => {
    clearTimeout(intent.current);
    if (index === active) return;
    setPrevious(active);
    setActive(index);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + last + 1) % (last + 1);
    show(next);
    names.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next].focus();
  };

  /* The screens turn to face the pointer. */
  const turn = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !stage.current) return;
    const box = stage.current.getBoundingClientRect();
    stage.current.style.setProperty("--px", String((event.clientX - box.left) / box.width - 0.5));
    stage.current.style.setProperty("--py", String((event.clientY - box.top) / box.height - 0.5));
  };
  const rest = () => {
    stage.current?.style.setProperty("--px", "0");
    stage.current?.style.setProperty("--py", "0");
  };

  return (
    <section data-nav="Our projects" className="showcase overflow-hidden" style={themeStyle(project)} onPointerMove={turn} onPointerLeave={rest}>
      <div className="wrap section-tight">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 lg:mb-10">
          <h2 className="type-title">Some of our projects</h2>
          <ButtonLink href="/portfolio" variant="line">
            All projects
          </ButtonLink>
        </div>

        <div className="grid gap-x-14 gap-y-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
          <div className="flex min-w-0 flex-col justify-between">
            <div
              ref={names}
              role="tablist"
              aria-label="Projects"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="no-scrollbar relative -mx-[clamp(1.25rem,4.2vw,3.5rem)] flex gap-6 overflow-x-auto px-[clamp(1.25rem,4.2vw,3.5rem)] py-1 lg:mx-0 lg:flex-col lg:items-start lg:gap-0 lg:overflow-visible lg:px-0"
            >
              {featuredProjects.map((item, index) => {
                const chosen = index === active;
                return (
                  <button
                    key={item.slug}
                    id={`project-tab-${index}`}
                    role="tab"
                    type="button"
                    aria-selected={chosen}
                    aria-controls="project-panel"
                    tabIndex={chosen ? 0 : -1}
                    onClick={(event) => {
                      show(index);
                      event.currentTarget.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
                    }}
                    onPointerEnter={(event) => {
                      if (event.pointerType !== "mouse") return;
                      clearTimeout(intent.current);
                      intent.current = setTimeout(() => show(index), 110);
                    }}
                    onPointerLeave={() => clearTimeout(intent.current)}
                    className={`flex flex-none items-center gap-0 whitespace-nowrap py-1 text-left text-[clamp(1.5rem,3.1vw,2.875rem)] leading-[1.12] tracking-[-0.04em] transition-colors duration-300 [font-stretch:110%] ${
                      chosen ? "font-semibold text-fg" : "font-light text-muted hover:text-fg"
                    }`}
                  >
                    <span aria-hidden="true" className={`hidden h-[0.36em] flex-none bg-[var(--accent)] transition-[width,margin] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] lg:block ${chosen ? "mr-4 w-9" : "w-0"}`} />
                    {item.name}
                  </button>
                );
              })}
            </div>

            <div id="project-panel" role="tabpanel" aria-labelledby={`project-tab-${active}`} className="mt-6 min-h-[11.5rem] lg:mt-8">
              <div key={project.slug} className="swap-in">
                <p className="font-semibold text-[color:var(--accent)]">{project.kind}</p>
                <p className="mb-5 mt-1.5 max-w-[29rem] text-[1.125rem] leading-normal">{project.summary}</p>
                <ProjectLinks project={project} />
              </div>
            </div>
          </div>

          <div ref={stage} className="screens relative aspect-[16/10] lg:aspect-[16/10.4] lg:self-center">
            <div className="screen-main edge absolute inset-0 overflow-hidden rounded-[10px] shadow-[0_40px_90px_-30px_rgba(0,0,0,.75)] ring-1 ring-white/20 lg:-right-10">
              {featuredProjects.map((item, index) => (
                <Image
                  key={item.slug}
                  src={item.image}
                  alt={index === active ? item.imageAlt : ""}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1024px) 60vw, 92vw"
                  style={{ objectPosition: item.focus ?? "center top" }}
                  className={`absolute inset-0 h-full w-full object-cover ${index === active ? "z-20" : index === previous ? "z-10" : "invisible"} ${index === active && active !== previous ? "fold-in" : ""}`}
                />
              ))}
            </div>
            {project.mobileImage && (
              <div className="screen-phone absolute -bottom-6 left-4 z-30 w-[24%] max-w-[190px] lg:left-5">
                <Image key={project.slug} src={project.mobileImage} alt="" width={600} height={1298} sizes="190px" className="phone-in rounded-[clamp(10px,1.5vw,20px)] shadow-[0_30px_60px_-14px_rgba(0,0,0,.8)] ring-[3px] ring-ink-950 sm:ring-[5px]" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
