import Link from "next/link";
import FinalCta from "@/components/site/FinalCta";
import TechMap from "@/components/site/TechMap";
import Assembler from "@/components/site/services/Assembler";
import Explorer from "@/components/site/services/Explorer";
import { PlanProvider } from "@/components/site/services/plan";
import Panels from "@/components/site/services/Panels";
import Ways from "@/components/site/services/Ways";
import { getProject } from "@/content/projects";
import { disciplines, type Discipline } from "@/content/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI, Blockchain and SaaS Development Services",
  description:
    "AI agents and custom AI, tokens, DeFi and smart contracts, SaaS MVPs, web and mobile apps. One accountable team, a fixed quote and weekly demos.",
  path: "/services",
});

const surfaces: Record<string, string> = {
  ai: "on-paper bg-paper-bright",
  blockchain: "on-dark bg-ink-950",
  saas: "on-volt bg-volt",
};

function DisciplineSection({ discipline }: { discipline: Discipline }) {
  return (
    <section id={discipline.id} className={`${surfaces[discipline.id]} section-tight scroll-mt-[var(--header-h)] text-fg`}>
      <div className="wrap">
        <div className="mb-9 grid gap-x-16 gap-y-4 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <h2 className="type-page !text-[clamp(2.25rem,5vw,4.5rem)]">{discipline.name}</h2>
          <p className="type-lead">{discipline.line}</p>
        </div>

        <Panels discipline={discipline.id} />

        <div className="mt-9 grid gap-x-12 gap-y-7 lg:grid-cols-[1.9fr_1fr]">
          <div>
            <h3 className="font-semibold">You might recognise this</h3>
            <ul className="mt-3 grid gap-x-8 gap-y-3 border-t border-line pt-4 md:grid-cols-3">
              {discipline.problems.map((problem) => (
                <li key={problem} className="text-[1.125rem] leading-snug">
                  {problem}.
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">See it in our work</h3>
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4">
              {discipline.projects.map((slug) => (
                <Link key={slug} href={`/portfolio/${slug}`} className="link">
                  {getProject(slug)!.name}
                </Link>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PlanProvider>
        <Explorer />
        {disciplines.map((discipline) => (
          <DisciplineSection key={discipline.id} discipline={discipline} />
        ))}
        <Assembler />
      </PlanProvider>
      <Ways />
      <TechMap />
      <FinalCta title="Not sure which one you need?" text="Tell us the idea and we will work it out." topic="Services" shape="web" />
    </>
  );
}
