import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties, type ReactNode } from "react";
import { Disc } from "@/components/visuals/iso";
import type { Project } from "@/content/projects";
import { Arrow } from "./Button";

export function themeStyle(project: Project): CSSProperties {
  const { bg, fg, muted, accent, line } = project.theme;
  return { background: bg, color: fg, "--fg": fg, "--muted": muted, "--accent": accent, "--line": line } as CSSProperties;
}

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
      <Link href={`/portfolio/${project.slug}`} className="link">
        See how it was built<span className="sr-only">: {project.name}</span>
      </Link>
      {project.href ? (
        <a href={project.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-fg">
          {project.hrefLabel}
          <Arrow external className="h-3.5 w-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <span className="type-small text-muted">{project.offlineNote}</span>
      )}
    </div>
  );
}

export function Stack({ items }: { items: string[] }) {
  return <p className="type-small text-muted">{items.join(", ")}</p>;
}

/** Each project carries one detail that comes from what it does. */
const signatures: Record<string, ReactNode> = {
  "agua-coin": (
    <svg viewBox="-34 -30 68 46" className="h-24 w-auto sm:h-32" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((level) => (
        <Disc key={`s${level}`} at={[11, -11, level * 4]} r={9} h={3} top="#D5DAE1" side="#8C95A3" className="coin" />
      ))}
      {[0, 1, 2, 3].map((level) => (
        <Disc key={`g${level}`} at={[-6, 6, level * 4]} r={10} h={3} top="#F0BE3A" side="#A87610" className="coin" />
      ))}
    </svg>
  ),
  cybercity: (
    <ul className="grid w-full max-w-[17rem] gap-1.5 text-[0.9375rem]">
      {[
        ["High", "Script injection", "#FF6B8A"],
        ["Medium", "Missing security header", "#FFC15E"],
        ["Low", "Outdated library", "#8EE3C2"],
      ].map(([level, text, colour]) => (
        <li key={level} className="flex items-center gap-3 border-b border-line py-1.5 last:border-0">
          <span className="h-2.5 w-2.5 flex-none rounded-full" style={{ background: colour }} />
          <span className="w-16 font-semibold">{level}</span>
          <span className="text-muted">{text}</span>
        </li>
      ))}
    </ul>
  ),
};

function Shot({ project, sizes, className = "", priority }: { project: Project; sizes: string; className?: string; priority?: boolean }) {
  return (
    <ViewTransition name={`work-${project.slug}`} share="work-image">
      <div className={`overflow-hidden rounded-t-[8px] shadow-[0_24px_60px_-20px_rgba(0,0,0,.55)] ring-1 ring-white/15 ${className}`}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1600}
          height={1000}
          sizes={sizes}
          priority={priority}
          style={{ objectPosition: project.focus ?? "center top" }}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.025]"
        />
        {project.slug === "deep-trace" && <span className="scan-line" aria-hidden="true" />}
      </div>
    </ViewTransition>
  );
}

/** A full-width showcase. */
export function ProjectWide({ project, flip = false }: { project: Project; flip?: boolean }) {
  return (
    <article className="edge group relative overflow-hidden rounded-[4px]" style={themeStyle(project)}>
      <div className={`grid gap-x-12 lg:min-h-[35rem] ${flip ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:[&>*:first-child]:order-2" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"}`}>
        <div className={`flex flex-col gap-7 p-6 pb-0 sm:p-10 lg:p-14 ${flip ? "lg:pl-0" : "lg:pr-0"}`}>
          <div>
            <p className="text-[color:var(--accent)] font-semibold">{project.kind}</p>
            <h3 className="mt-2 text-[clamp(2.25rem,4.4vw,4rem)] font-semibold leading-none tracking-[-0.04em] [font-stretch:110%]">{project.name}</h3>
          </div>
          <p className="max-w-[31rem] text-[1.125rem] leading-normal">{project.summary}</p>
          <p className="max-w-[31rem] text-muted">{project.contribution}</p>
          {signatures[project.slug]}
          <div className="mt-auto grid gap-4 lg:pb-0">
            <Stack items={project.stack} />
            <ProjectLinks project={project} />
          </div>
        </div>
        <div className="relative mt-10 min-h-[15rem] sm:min-h-[24rem] lg:mt-0">
          <Shot
            project={project}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className={`absolute bottom-0 top-0 lg:top-16 ${flip ? "left-0 right-6 !rounded-tl-none sm:right-10 lg:right-0" : "left-6 right-0 !rounded-tr-none sm:left-10 lg:left-0"}`}
          />
          {project.mobileImage && (
            <Image
              src={project.mobileImage}
              alt=""
              width={600}
              height={1298}
              sizes="180px"
              className={`absolute -bottom-10 hidden w-[23%] max-w-[190px] rounded-[18px] shadow-[0_24px_50px_-12px_rgba(0,0,0,.7)] ring-[5px] ring-ink-950 transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-4 md:block ${flip ? "left-10" : "left-[8%] lg:-left-6"}`}
            />
          )}
        </div>
      </div>
    </article>
  );
}
