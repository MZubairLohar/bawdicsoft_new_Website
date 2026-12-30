import Roles from "@/components/site/careers-roles";
import ApplicationForm from "@/components/site/forms/ApplicationForm";
import Reveal from "@/components/site/Reveal";
import BlockField from "@/components/visuals/BlockField";
import { hiringSteps } from "@/content/careers";
import { company } from "@/content/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Careers at BawdicSoft",
  description:
    "Join a product engineering team in Karachi working on AI, blockchain and SaaS for clients in 15+ countries. See the roles we hire for and send your application.",
  path: "/careers",
});

const reasons = [
  {
    title: "You will work across disciplines",
    text: "AI, blockchain and product engineers share one team. If you are curious about the desk next to yours, you will get to use it.",
  },
  {
    title: "Your work gets shown every week",
    text: "Weekly demos mean clients see what you made while it is still fresh. Good ideas travel quickly, whoever has them.",
  },
  {
    title: "Someone reads your code",
    text: "Peer review is part of how we build. It is how you learn here, and how you help other people learn.",
  },
  {
    title: "The clients are international",
    text: "You will work with founders and teams in more than 15 countries, from an office in Karachi.",
  },
];

export default function CareersPage() {
  return (
    <>
      <section data-hero="paper" className="on-paper overflow-hidden bg-paper-deep [--line:#CFCABE]">
        <div className="wrap grid items-center gap-x-10 gap-y-10 pb-[clamp(3.5rem,7vw,6rem)] pt-[calc(var(--header-h)+clamp(2.5rem,5vw,4.5rem))] lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h1 className="type-page">There is a place at the table for someone who likes to build.</h1>
            <p className="type-lead mt-7 max-w-[36rem]">
              Whether you are experienced or just starting out, you will find real products, honest feedback and people who enjoy
              solving hard problems.
            </p>
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <a href="#roles" className="link">
                Roles we hire for
              </a>
              <a href="#apply" className="link">
                Go to the application
              </a>
            </p>
          </div>
          <div className="-mx-6 h-[20rem] sm:h-[26rem] lg:-mr-6 lg:ml-0 lg:h-[34rem]">
            <BlockField shape="seat" palette="paper" zoom={1.06} />
          </div>
        </div>
      </section>

      <section className="on-paper section bg-paper">
        <div className="wrap">
          <h2 className="type-title max-w-[40rem]">What working here is like</h2>
          <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} as="li" delay={(index % 2) * 90} className="border-t border-ink-900 pb-12 pt-6">
                <h3 className="type-title !text-[clamp(1.5rem,2.4vw,2.125rem)]">{reason.title}</h3>
                <p className="mt-3 max-w-[32rem] text-[1.125rem] text-muted">{reason.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="roles" className="on-paper section scroll-mt-[var(--header-h)] bg-paper-bright">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.9fr]">
          <div>
            <h2 className="type-title">Roles we hire for</h2>
            <p className="mt-5 max-w-[24rem] text-muted">
              These are the skills we look for. Not every role is open at the same moment, so tell us what you do and we will get in
              touch when it matches.
            </p>
          </div>
          <Roles />
        </div>
      </section>

      <section className="on-dark section bg-ink-900 text-fg">
        <div className="wrap">
          <h2 className="type-title">How hiring works</h2>
          <ol className="mt-12 grid gap-y-10 md:grid-cols-3">
            {hiringSteps.map((step, index) => (
              <Reveal key={step.name} as="li" delay={index * 110} className="border-t-[5px] border-volt pr-10 pt-6">
                <span className="num text-muted">Step {index + 1}</span>
                <h3 className="type-title mt-1 !text-[clamp(1.5rem,2.4vw,2.125rem)]">{step.name}</h3>
                <p className="mt-3 text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="apply" className="on-paper section scroll-mt-[var(--header-h)] bg-paper">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="type-title">Apply</h2>
            <p className="mt-5 max-w-[24rem] text-muted">
              It takes about three minutes. If the form gives you trouble, send your resume to{" "}
              <a href={`mailto:${company.email}?subject=Job%20application`} className="link">
                {company.email}
              </a>
              .
            </p>
          </div>
          <ApplicationForm />
        </div>
      </section>
    </>
  );
}
