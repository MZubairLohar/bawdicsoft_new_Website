import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { BookCallButton, ButtonLink } from "@/components/site/Button";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import Faq from "@/components/site/Faq";
import FinalCta from "@/components/site/FinalCta";
import { ProjectWide } from "@/components/site/ProjectPanel";
import BlockField from "@/components/visuals/BlockField";
import { ServiceGlyph } from "@/components/visuals/iso";
import { company, SITE_URL } from "@/content/company";
import { getProject } from "@/content/projects";
import { getDiscipline, servicePath, servicesIn, type SectionId, type Service } from "@/content/services";
import { JsonLd } from "@/lib/seo";
import { Applications, Approach, CapabilitiesSpec, Problems } from "./sections";
import ServiceVisual from "./ServiceVisual";

const surface = {
  ai: { hero: "paper", classes: "on-paper bg-paper" },
  blockchain: { hero: "dark", classes: "on-dark bg-ink-950" },
  saas: { hero: "volt", classes: "on-volt bg-volt" },
} as const;

function Hero({ service }: { service: Service }) {
  const discipline = getDiscipline(service.discipline);
  const { hero, classes } = surface[service.discipline];
  const volt = hero === "volt";

  const crumbs = (
    <Breadcrumbs
      items={[
        { name: "Services", href: "/services" },
        { name: discipline.short, href: `/services#${discipline.id}` },
        { name: service.name, href: servicePath(service) },
      ]}
    />
  );
  const actions = (
    <div className="flex flex-wrap gap-3">
      <BookCallButton variant={volt ? "white" : "primary"} topic={service.name} />
      <ButtonLink href="/contact-us" variant="line">
        Send an enquiry
      </ButtonLink>
    </div>
  );
  const top = "pt-[calc(var(--header-h)+clamp(1.75rem,3.4vw,3.25rem))]";

  if (service.heroLayout === "beside") {
    return (
      <section data-hero={hero} className={`${classes} text-fg`}>
        <div className={`wrap ${top} pb-[clamp(3.5rem,7vw,6.5rem)]`}>
          {crumbs}
          <div className="mt-8 grid gap-x-14 gap-y-12 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:items-start">
            <div className="lg:pt-4">
              <h1 className="type-page !text-[clamp(2.375rem,4.5vw,4.25rem)]">{service.headline}</h1>
              <p className="type-lead mb-9 mt-6 max-w-[32rem]">{service.intro}</p>
              {actions}
            </div>
            <div className="min-w-0">
              <ServiceVisual slug={service.slug} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  const bleed = service.heroLayout === "bleed";
  return (
    <>
      <section data-hero={hero} className={`${classes} text-fg`}>
        <div className={`wrap ${top} ${bleed ? "pb-56 sm:pb-64" : "pb-[clamp(3.5rem,7vw,6.5rem)]"}`}>
          {crumbs}
          <h1 className="type-page mt-8 max-w-[68rem] lg:mt-12">{service.headline}</h1>
          <div className="mt-8 grid items-end gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <p className="type-lead max-w-[38rem]">{service.intro}</p>
            {actions}
          </div>
          {!bleed && (
            <div className="mt-14">
              <ServiceVisual slug={service.slug} />
            </div>
          )}
        </div>
      </section>
      {bleed && (
        <div className="on-paper relative flow-root bg-paper">
          <div className="wrap -mt-40 pb-14 sm:-mt-48">
            <ServiceVisual slug={service.slug} />
          </div>
        </div>
      )}
    </>
  );
}

/** What you get, beside the service itself built in blocks. */
function AtAGlance({ service }: { service: Service }) {
  // Always the opposite of the hero above it.
  const volt = service.discipline === "blockchain";
  return (
    <section data-nav="What you get" className={`relative overflow-hidden text-fg ${volt ? "on-volt bg-volt" : "on-dark bg-ink-950"}`}>
      <div className="relative h-[19rem] sm:h-[25rem] lg:absolute lg:bottom-0 lg:right-0 lg:top-0 lg:h-auto lg:w-[56vw]">
        <BlockField shape={service.slug} palette={volt ? "volt" : "dark"} zoom={0.96} />
      </div>
      <div className="wrap section-tight pointer-events-none relative !pt-0 lg:!pt-[clamp(3.75rem,6.2vw,5.75rem)]">
        <div className="lg:max-w-[33rem]">
          <p className="text-muted">Best for</p>
          <h2 className="type-title mt-1.5">
            {service.bestFor
              .replace(/\.$/, "")
              .split(/(\S+-\S+)/)
              .map((part, index) => (index % 2 ? <span key={index} className="whitespace-nowrap">{part}</span> : part))}
          </h2>
          <ul className="mt-8 border-t border-line">
            {service.included.map((item) => (
              <li key={item} className="flex items-center gap-3.5 border-b border-line py-3.5 text-[1.125rem] font-medium leading-snug">
                <svg viewBox="0 0 14 14" className={`h-3 w-3 flex-none ${volt ? "text-white" : "text-volt"}`} fill="currentColor" aria-hidden="true">
                  <path d="M7 0 14 4v6L7 14 0 10V4Z" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function RelatedWork({ service, flip }: { service: Service; flip: boolean }) {
  const [first, ...rest] = service.related.map((slug) => getProject(slug)!);
  if (!first) return null;
  return (
    <section className="on-paper section bg-paper">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="type-title">Work we can show you</h2>
          {rest.map((project) => (
            <Link key={project.slug} href={`/portfolio/${project.slug}`} className="link">
              Also see {project.name}
            </Link>
          ))}
        </div>
        <ProjectWide project={first} flip={flip} />
      </div>
    </section>
  );
}

function Siblings({ service }: { service: Service }) {
  const discipline = getDiscipline(service.discipline);
  const others = servicesIn(service.discipline).filter((item) => item.slug !== service.slug);
  return (
    <section className="on-paper border-t border-line bg-paper py-16">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="type-sub">More in {discipline.short === "Artificial intelligence" ? "artificial intelligence" : discipline.short}</h2>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={servicePath(item)} className="group block">
                <ServiceGlyph slug={item.slug} className="h-14 w-14 text-volt transition-transform duration-300 group-hover:-translate-y-1" />
                <span className="mt-3 block font-semibold leading-snug transition-colors group-hover:text-volt">{item.name}</span>
                <span className="type-small block text-muted">{item.menu}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function ServicePage({ service }: { service: Service }) {
  const flip = service.order.indexOf("project") % 2 === 0;
  const sections: Record<SectionId, ReactNode> = {
    applications: <Applications service={service} />,
    problems: <Problems service={service} />,
    capabilities: <CapabilitiesSpec service={service} />,
    approach: <Approach service={service} />,
    project: <RelatedWork service={service} flip={flip} />,
    faq: <Faq items={service.faqs} />,
  };

  return (
    <>
      <JsonLd
        data={{
          "@type": "Service",
          name: service.name,
          description: service.metaDescription,
          serviceType: service.metaTitle,
          url: `${SITE_URL}${servicePath(service)}`,
          areaServed: "Worldwide",
          provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: company.name },
        }}
      />
      <Hero service={service} />
      <AtAGlance service={service} />
      {service.order.map((id) => (
        <Fragment key={id}>{sections[id]}</Fragment>
      ))}
      <Siblings service={service} />
      <FinalCta title={`${service.cta}.`} text="We will tell you how we would build it." topic={service.name} tone={service.discipline === "saas" ? "dark" : "volt"} shape={service.slug} />
    </>
  );
}
