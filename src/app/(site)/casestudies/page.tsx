import Link from "next/link";
import { Arrow } from "@/components/site/Button";
import FinalCta from "@/components/site/FinalCta";
import Reveal from "@/components/site/Reveal";
import BlockScene from "@/components/visuals/BlockScene";
import { CaseScene } from "@/components/visuals/CaseDiagram";
import { caseStudies } from "@/content/case-studies";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Case Studies: SaaS, FinTech, AI and Blockchain",
  description:
    "How BawdicSoft doubled release speed for a SaaS company, modernized a FinTech platform, cut manual work with AI and built secure blockchain infrastructure.",
  path: "/casestudies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <section data-hero="dark" className="on-dark bg-ink-950 text-fg">
        <div className="wrap grid items-center gap-x-10 gap-y-6 overflow-hidden pb-6 pt-[calc(var(--header-h)+clamp(2.5rem,5vw,4.5rem))] lg:grid-cols-[1.45fr_1fr]">
          <div>
            <h1 className="type-page">Four problems, and what changed after we solved them.</h1>
            <p className="type-lead mt-7 max-w-[38rem]">
              Client names are withheld for confidentiality. Each story covers the problem, how we approached it and what came out of it.
            </p>
          </div>
          <BlockScene from="tangle" to="solved" hint="Tangle it again" zoom={1.06} className="-mx-6 h-[19rem] sm:h-[25rem] lg:-mr-6 lg:ml-0 lg:h-[31rem]" />
        </div>
        <ul>
          {caseStudies.map((study, index) => (
            <li key={study.slug} className="border-t border-line">
              <Link href={`/casestudies/${study.slug}`} data-hint="Read the story" className="group block transition-colors duration-300 hover:bg-ink-900">
                <Reveal>
                  <div className={`wrap grid items-center gap-x-14 gap-y-8 py-12 md:grid-cols-[1fr_1.5fr] lg:py-16 ${index % 2 ? "md:grid-cols-[1.5fr_1fr] md:[&>*:first-child]:order-2" : ""}`}>
                    <CaseScene kind={study.diagram} className="h-[clamp(11rem,22vw,18rem)] w-full transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-2" />
                    <div>
                      <p className="text-muted">{study.sector}</p>
                      <h2 className="type-title mt-2">{study.shortTitle}</h2>
                      <p className="mt-4 max-w-[36rem] text-muted">{study.summary}</p>
                      <dl className="mt-7 flex flex-wrap items-start gap-x-12 gap-y-5">
                        {study.results
                          .filter((result) => result.value)
                          .map((result) => (
                            <div key={result.label} className="flex flex-col-reverse justify-end">
                              <dt className="type-small mt-1.5 max-w-[11rem] text-muted">{result.label}</dt>
                              <dd className="text-[clamp(2.25rem,3.8vw,3.375rem)] font-semibold leading-none tracking-[-0.045em] text-volt-light [font-stretch:110%]">{result.value}</dd>
                            </div>
                          ))}
                      </dl>
                      <p className="link mt-8 inline-flex items-center gap-2">
                        Read the story <Arrow className="transition-transform duration-300 group-hover:translate-x-1.5" />
                      </p>
                    </div>
                  </div>
                </Reveal>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta title="Have a similar problem?" text="Tell us where it hurts." prompt="What is slowing you down?" topic="Case studies" />
    </>
  );
}
