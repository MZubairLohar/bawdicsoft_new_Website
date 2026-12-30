import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { Arrow } from "@/components/site/Button";
import FinalCta from "@/components/site/FinalCta";
import Reveal from "@/components/site/Reveal";
import CaseDiagram from "@/components/visuals/CaseDiagram";
import { SITE_URL } from "@/content/company";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { JsonLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return pageMeta({ title: study.title, description: study.summary, path: `/casestudies/${study.slug}` });
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const measured = study.results.filter((result) => result.value);
  const others = study.results.filter((result) => !result.value);
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <>
      <JsonLd
        data={{
          "@type": "Article",
          headline: study.title,
          description: study.summary,
          url: `${SITE_URL}/casestudies/${study.slug}`,
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <section data-hero="paper" className="on-paper bg-paper">
        <div className="wrap pb-14 pt-[calc(var(--header-h)+clamp(1.75rem,3.4vw,3.25rem))]">
          <Breadcrumbs
            items={[
              { name: "Case studies", href: "/casestudies" },
              { name: study.sector, href: `/casestudies/${study.slug}` },
            ]}
          />
          <h1 className="type-page mt-8 max-w-[70rem] lg:mt-12">{study.title}</h1>
          <div className="mt-10 grid gap-x-14 gap-y-8 border-t border-ink-900 pt-7 lg:grid-cols-[1.6fr_1fr_1fr]">
            <p className="type-lead max-w-[36rem]">{study.summary}</p>
            <div>
              <p className="text-muted">Client</p>
              <p className="mt-1 font-semibold leading-snug">{study.client}</p>
              <p className="text-muted">{study.clientContext}</p>
            </div>
            <div>
              <p className="text-muted">What we used</p>
              <p className="mt-1 font-medium leading-snug">{study.technologies.join(", ")}</p>
              <p className="mt-3">
                <Link href={study.service.href} className="link">
                  {study.service.label}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="on-paper bg-paper pb-[clamp(4.5rem,9vw,8.5rem)]">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <h2 className="type-title">The challenge</h2>
            <p className="mt-5 text-[1.1875rem] leading-normal">{study.challenge}</p>
            <h3 className="mt-9 font-semibold">What stood in the way</h3>
            <ul className="mt-2 border-t border-ink-900">
              {study.limitations.map((item) => (
                <li key={item} className="border-b border-line py-3.5 text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <CaseDiagram kind={study.diagram} />
          </Reveal>
        </div>
      </section>

      <section className="on-paper section bg-paper-deep [--line:#CFCABE]">
        <div className="wrap">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.15fr]">
            <h2 className="type-title">What we did</h2>
            <p className="text-[1.1875rem] leading-normal">{study.solution}</p>
          </div>
          <ol className="mt-14 grid gap-x-8 gap-y-10 border-t-[5px] border-volt sm:grid-cols-2 lg:grid-cols-4">
            {study.approach.map((step, index) => (
              <Reveal key={step.title} as="li" delay={index * 90} className="pt-6">
                <h3 className="type-sub">{step.title}</h3>
                <p className="mt-2.5 text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="on-dark section bg-ink-950 text-fg">
        <div className="wrap">
          <h2 className="type-title">What changed</h2>
          <dl className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {measured.map((result) => (
              <div key={result.label} className="flex flex-col-reverse justify-end border-t border-line pt-5">
                <dt className="type-sub mt-2 text-muted">{result.label}</dt>
                <dd className="text-[clamp(4.5rem,12vw,10rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-volt-light [font-stretch:112%]">{result.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-10 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {others.map((result) => (
              <li key={result.label} className="border-t border-line pt-5 text-[1.25rem] font-medium leading-snug">
                {result.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-paper section bg-paper">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="type-title">What we took from it</h2>
          <ul className="border-t border-ink-900">
            {study.takeaways.map((item) => (
              <li key={item} className="border-b border-line py-5 text-[clamp(1.1875rem,1.9vw,1.5rem)] font-medium leading-snug tracking-[-0.015em]">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap mt-20">
          <Link href={`/casestudies/${next.slug}`} className="group block border-t border-line pt-8">
            <span className="text-muted">Next story</span>
            <span className="type-title mt-1 flex items-center justify-between gap-6 transition-colors group-hover:text-volt">
              {next.shortTitle}
              <Arrow className="h-8 w-8 flex-none transition-transform duration-300 group-hover:translate-x-2" />
            </span>
          </Link>
        </div>
      </section>

      <FinalCta title="Is this close to your situation?" text="Let's compare notes." prompt="What would you change first?" topic={study.shortTitle} />
    </>
  );
}
