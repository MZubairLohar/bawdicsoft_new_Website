import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { Arrow, ButtonLink } from "@/components/site/Button";
import FinalCta from "@/components/site/FinalCta";
import { themeStyle } from "@/components/site/ProjectPanel";
import Reveal from "@/components/site/Reveal";
import { SITE_URL } from "@/content/company";
import { getProject, projects } from "@/content/projects";
import { JsonLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMeta({ title: `${project.name}: ${project.kind}`, description: project.summary, path: `/portfolio/${project.slug}`, image: project.image });
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    ["Category", project.categories.join(", ")],
    ["Technology", project.stack.join(", ")],
    ["Service", project.service],
  ] as const;

  return (
    <>
      <JsonLd
        data={{
          "@type": "CreativeWork",
          name: project.name,
          description: project.summary,
          image: `${SITE_URL}${project.image}`,
          url: `${SITE_URL}/portfolio/${project.slug}`,
          creator: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <section data-hero="project" className="project-hero" style={themeStyle(project)}>
        <div className="wrap pt-[calc(var(--header-h)+clamp(1.75rem,3.4vw,3.25rem))]">
          <Breadcrumbs
            items={[
              { name: "Our work", href: "/portfolio" },
              { name: project.name, href: `/portfolio/${project.slug}` },
            ]}
          />
          <div className="mt-8 grid items-end gap-x-14 gap-y-7 lg:mt-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="text-[1.125rem] font-semibold text-[color:var(--accent)]">{project.kind}</p>
              <h1 className="mt-2 text-[clamp(3rem,8.6vw,8rem)] font-semibold leading-[0.93] tracking-[-0.05em] [font-stretch:114%]">{project.name}</h1>
            </div>
            <div>
              <p className="text-[clamp(1.125rem,1.5vw,1.3125rem)] leading-normal">{project.summary}</p>
              <p className="mt-5">
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2">
                    {project.hrefLabel} <Arrow external className="h-3.5 w-3.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="text-muted">{project.offlineNote}</span>
                )}
              </p>
            </div>
          </div>
          <div className="relative mt-12 lg:mt-16">
            <ViewTransition name={`work-${project.slug}`} share="work-image">
              <Image src={project.image} alt={project.imageAlt} width={1600} height={1000} priority sizes="(min-width: 1440px) 1328px, 94vw" className="w-full rounded-t-[8px] ring-1 ring-white/15" />
            </ViewTransition>
          </div>
        </div>
      </section>

      <section className="on-paper section bg-paper">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.7fr]">
          <dl className="grid content-start gap-6 border-t border-ink-900 pt-6 sm:grid-cols-3 lg:grid-cols-1">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-muted">{label}</dt>
                <dd className="mt-0.5 font-medium">
                  {typeof value === "string" ? (
                    value
                  ) : (
                    <Link href={value.href} className="link">
                      {value.label}
                    </Link>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="grid gap-12">
            <Reveal>
              <h2 className="text-muted">The problem</h2>
              <p className="mt-2 text-[clamp(1.375rem,2.4vw,2rem)] font-light leading-[1.35] tracking-[-0.02em]">{project.problem}</p>
            </Reveal>
            <Reveal>
              <h2 className="text-muted">What we built</h2>
              <p className="mt-2 text-[clamp(1.375rem,2.4vw,2rem)] font-semibold leading-[1.3] tracking-[-0.022em]">{project.contribution}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section style={themeStyle(project)}>
        <div className={`wrap section grid items-center gap-x-16 gap-y-12 ${project.detailImage || project.mobileImage ? "lg:grid-cols-[1fr_1.35fr]" : ""}`}>
          <div>
            <h2 className="type-title">What it does</h2>
            <ul className={`mt-8 border-t border-line ${project.detailImage || project.mobileImage ? "" : "grid gap-x-12 md:grid-cols-2"}`}>
              {project.features.map((feature) => (
                <li key={feature} className="border-b border-line py-4 text-[1.125rem] font-medium">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          {(project.detailImage || project.mobileImage) && (
            <Reveal className="flex items-end justify-center gap-4 sm:gap-6">
              {project.detailImage && (
                <Image src={project.detailImage} alt={project.detailAlt ?? ""} width={1600} height={1000} sizes="(min-width: 1024px) 45vw, 80vw" className="w-[74%] rounded-[8px] ring-1 ring-white/20" />
              )}
              {project.mobileImage && (
                <Image src={project.mobileImage} alt={`${project.name} on a phone`} width={600} height={1298} sizes="240px" className={`rounded-[22px] ring-[6px] ring-ink-950 ${project.detailImage ? "w-[21%]" : "w-[min(60%,250px)]"}`} />
              )}
            </Reveal>
          )}
        </div>
      </section>

      <section className="on-paper border-b border-line bg-paper py-14">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <Link href={`/portfolio/${next.slug}`} className="group">
            <span className="block text-muted">Next project</span>
            <span className="type-title flex items-center gap-4 transition-colors group-hover:text-volt">
              {next.name}
              <Arrow className="h-8 w-8 transition-transform duration-300 group-hover:translate-x-2" />
            </span>
          </Link>
          <ButtonLink href="/portfolio" variant="line">
            All projects
          </ButtonLink>
        </div>
      </section>

      <FinalCta title="Need something like this?" text="Let's talk about your version." topic={project.name} />
    </>
  );
}
