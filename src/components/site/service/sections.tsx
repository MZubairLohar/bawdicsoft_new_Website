import Reveal from "@/components/site/Reveal";
import { Tick } from "@/components/visuals/parts";
import type { Service } from "@/content/services";
import ApproachTrack from "./ApproachTrack";
import BeforeAfter from "./BeforeAfter";

/* Each discipline lays the same kinds of content out in its own way:
   AI pages read as an argument, blockchain pages as a specification,
   SaaS pages as a plan. */

export function Applications({ service }: { service: Service }) {
  const { discipline, applications } = service;

  if (discipline === "blockchain") {
    return (
      <section className="on-paper section bg-paper">
        <div className="wrap">
          <h2 className="type-title max-w-[40rem]">Where it is used</h2>
          <dl className="mt-10 border-t border-ink-900">
            {applications.map((item) => (
              <Reveal key={item.title} className="grid gap-x-12 gap-y-1 border-b border-line py-6 md:grid-cols-[1fr_1.5fr]">
                <dt className="type-sub">{item.title}</dt>
                <dd className="max-w-[40rem] text-[1.125rem] text-muted">{item.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    );
  }

  if (discipline === "saas") {
    return (
      <section className="on-paper section bg-paper">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="type-title lg:sticky lg:top-32 lg:self-start">What people ask us to build</h2>
          <ul className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
            {applications.map((item, index) => (
              <Reveal key={item.title} as="li" delay={(index % 2) * 90} className={index % 2 ? "sm:translate-y-14" : ""}>
                <span className="block h-[5px] w-14 bg-volt" />
                <h3 className="type-sub mt-5">{item.title}</h3>
                <p className="mt-2.5 text-muted">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="on-paper section bg-paper">
      <div className="wrap">
        <h2 className="type-title max-w-[40rem]">What this looks like in practice</h2>
        <ul className="mt-12 grid border-t border-ink-900 md:grid-cols-2">
          {applications.map((item, index) => (
            <li key={item.title} className={`border-b border-line py-8 md:py-10 ${index % 2 ? "md:border-l md:pl-12" : "md:pr-12"}`}>
              <Reveal>
                <h3 className="type-title !text-[clamp(1.5rem,2.4vw,2.125rem)]">{item.title}</h3>
                <p className="mt-3 max-w-[32rem] text-[1.125rem] text-muted">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Problems({ service }: { service: Service }) {
  const { discipline, problems } = service;

  if (discipline === "saas") {
    return (
      <section className="on-dark section bg-ink-900 text-fg">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="type-title">What changes</h2>
          <BeforeAfter items={problems} />
        </div>
      </section>
    );
  }

  const dark = discipline === "ai";
  return (
    <section className={`section text-fg ${dark ? "on-dark bg-ink-900" : "on-paper bg-paper-deep [--line:#CFCABE]"}`}>
      <div className="wrap">
        <h2 className="type-title max-w-[40rem]">{dark ? "Problems it takes away" : "What it replaces"}</h2>
        <div className="mt-12 grid gap-y-10">
          {problems.map((item) => (
            <Reveal key={item.before}>
              <div className="grid items-start gap-x-12 gap-y-3 border-t border-line pt-6 md:grid-cols-2">
                <p className="text-[clamp(1.1875rem,1.9vw,1.5rem)] font-light leading-snug text-muted">{item.before}</p>
                <p className="flex gap-3.5 text-[clamp(1.1875rem,1.9vw,1.5rem)] font-semibold leading-snug tracking-[-0.015em]">
                  <Tick className="mt-1.5 h-5 w-5 flex-none text-accent" />
                  {item.after}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSpec({ service }: { service: Service }) {
  const { discipline, capabilities } = service;

  if (discipline === "blockchain") {
    return (
      <section className="on-dark section bg-ink-900 text-fg">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <h2 className="type-title">Technical scope</h2>
            <p className="mt-5 max-w-[24rem] text-muted">What we can take responsibility for. Your quote lists only what your project needs.</p>
          </div>
          <table className="w-full border-t border-line text-left">
            <tbody>
              {capabilities.map((group) =>
                group.items.map((item, index) => (
                  <tr key={item} className="border-b border-line">
                    {index === 0 && (
                      <th scope="rowgroup" rowSpan={group.items.length} className="w-[38%] py-4 pr-4 align-top text-[1.125rem] font-semibold">
                        {group.title}
                      </th>
                    )}
                    <td className="py-4 text-[1.0625rem] text-muted">{item}</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  const saas = discipline === "saas";
  return (
    <section className={`on-paper section ${saas ? "bg-paper-deep [--line:#CFCABE]" : "bg-paper-bright"}`}>
      <div className="wrap">
        <h2 className="type-title max-w-[40rem]">{saas ? "What is in the build" : "What we can build into it"}</h2>
        <div className={`mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3 ${saas ? "" : "md:divide-x md:divide-line md:gap-x-0"}`}>
          {capabilities.map((group, index) => (
            <Reveal key={group.title} delay={index * 80} className={saas ? "" : "md:px-10 md:first:pl-0 md:last:pr-0"}>
              <h3 className="type-sub">{group.title}</h3>
              <ul className={`mt-4 ${saas ? "border-t border-ink-900" : ""}`}>
                {group.items.map((item) => (
                  <li key={item} className={`text-[1.0625rem] ${saas ? "border-b border-line py-3" : "py-1.5 text-muted"}`}>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Approach({ service }: { service: Service }) {
  const { discipline, approach } = service;

  if (discipline === "saas") {
    return (
      <section className="on-paper section overflow-hidden bg-paper">
        <div className="wrap">
          <h2 className="type-title max-w-[40rem]">From idea to live</h2>
          {/* A staircase up: each step starts where the last one ended. */}
          <ol className="mt-12 grid gap-5 lg:grid-cols-4 lg:gap-0">
            {approach.map((step, index) => (
              <li key={step.title} style={{ "--step": approach.length - 1 - index } as React.CSSProperties} className="lg:mt-[calc(var(--step)*4.5rem)]">
                <Reveal delay={index * 90} className="h-full">
                  <div className="h-full border-t-[5px] border-volt bg-paper-bright p-6 lg:min-h-[15.5rem]">
                    <h3 className="type-sub">{step.title}</h3>
                    <p className="mt-2.5 text-muted">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  const chain = discipline === "blockchain";
  return (
    <section className={`on-paper section-tight overflow-hidden ${chain ? "bg-paper" : "bg-paper-deep [--line:#CFCABE]"}`}>
      <div className="wrap">
        <h2 className="type-title mb-8 lg:mb-6 lg:text-center">{chain ? "How we go about it" : "How the work runs"}</h2>
        <ApproachTrack steps={approach} />
      </div>
    </section>
  );
}
