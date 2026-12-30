"use client";

import Image from "next/image";
import Link from "next/link";
import { startTransition, useMemo, useState, ViewTransition } from "react";
import { projectCategories, projects, type Project, type ProjectCategory } from "@/content/projects";
import { Arrow } from "../Button";
import { themeStyle } from "../ProjectPanel";

type Filter = "All" | ProjectCategory;

const searchable = (project: Project) =>
  [project.name, project.kind, project.summary, project.problem, ...project.categories, ...project.stack, ...project.features].join(" ").toLowerCase();

function Tile({ project, large }: { project: Project; large: boolean }) {
  return (
    <article data-hint="Open project" className="edge group relative flex h-full flex-col overflow-hidden rounded-[4px]" style={themeStyle(project)}>
      <div className={`relative ${large ? "aspect-[16/9.4]" : "aspect-[16/11]"} overflow-hidden`}>
        <ViewTransition name={`work-${project.slug}`} share="work-image">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1600}
            height={1000}
            sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
            style={{ objectPosition: project.focus ?? "center top" }}
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]"
          />
        </ViewTransition>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
        <p className="font-semibold text-[color:var(--accent)]">{project.kind}</p>
        <h2 className="text-[clamp(1.75rem,2.6vw,2.375rem)] font-semibold leading-none tracking-[-0.035em] [font-stretch:108%]">
          {/* The whole tile is the link target; the external link sits above it. */}
          <Link data-hint="Open project" href={`/portfolio/${project.slug}`} className="before:absolute before:inset-0 before:content-['']">
            {project.name}
          </Link>
        </h2>
        <p className="max-w-[36rem]">{project.summary}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-3 pt-4 text-[0.9375rem] text-muted">
          <span>{project.stack.slice(0, 3).join(", ")}</span>
          {project.href ? (
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="relative inline-flex items-center gap-1.5 font-medium text-fg underline-offset-4 hover:underline">
              Visit site <Arrow external className="h-3.5 w-3.5" />
              <span className="sr-only">
                {project.name} (opens in a new tab)
              </span>
            </a>
          ) : (
            <span>{project.offlineNote}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Explorer() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  /* Typing updates at once. Only a change of category is animated. */
  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return projects.filter(
      (project) => (filter === "All" || project.categories.includes(filter)) && words.every((word) => searchable(project).includes(word)),
    );
  }, [filter, query]);

  const count = (category: Filter) => (category === "All" ? projects.length : projects.filter((project) => project.categories.includes(category)).length);
  const reset = () => {
    setFilter("All");
    setQuery("");
  };

  return (
    <section className="on-paper bg-paper pb-[clamp(4.5rem,9vw,8.5rem)]" aria-label="Projects">
      <div className="wrap">
        <div className="flex flex-col gap-5 border-t border-ink-900 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {(["All", ...projectCategories] as Filter[]).map((category) => (
              <button key={category} type="button" aria-pressed={filter === category} onClick={() => startTransition(() => setFilter(category))} className="choice gap-2">
                {category}
                <span className="num opacity-60">{count(category)}</span>
              </button>
            ))}
          </div>
          <div className="field w-full lg:w-72">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <input id="project-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or technology" />
          </div>
        </div>

        <p className="sr-only" role="status">
          {results.length} {results.length === 1 ? "project" : "projects"} shown
        </p>

        {results.length ? (
          <ul className="grid gap-5 lg:grid-cols-12">
            {results.map((project, index) => {
              /* Rows alternate wide and narrow. A lone last item takes the full width. */
              const large = [0, 3].includes(index % 4);
              const alone = index === results.length - 1 && index % 2 === 0;
              return (
                <ViewTransition key={project.slug}>
                  <li className={alone ? "lg:col-span-12" : large ? "lg:col-span-7" : "lg:col-span-5"}>
                    <Tile project={project} large={large || alone} />
                  </li>
                </ViewTransition>
              );
            })}
          </ul>
        ) : (
          <div className="border-y border-line py-20 text-center">
            <p className="type-sub">Nothing matches “{query}”{filter === "All" ? "" : ` in ${filter}`}.</p>
            <p className="mt-2 text-muted">Try a technology such as Solidity or React.</p>
            <button type="button" onClick={reset} className="link mt-5">
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
