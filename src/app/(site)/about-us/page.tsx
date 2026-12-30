import Image from "next/image";
import Link from "next/link";
import FinalCta from "@/components/site/FinalCta";
import Reveal from "@/components/site/Reveal";
import BlockScene from "@/components/visuals/BlockScene";
import { leaders } from "@/content/company";
import { disciplines } from "@/content/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About BawdicSoft",
  description:
    "Founded in Karachi in 2018. A team of 22+ building AI, blockchain and SaaS products for 100+ clients in 15+ countries. ISO 27001 certified.",
  path: "/about-us",
});

const beliefs = [
  {
    title: "Own the outcome",
    text: "Agencies sell hours. We take responsibility for whether the product works for your business, before, during and long after launch.",
  },
  {
    title: "Show the work",
    text: "A weekly demo beats a monthly report. If something is going wrong, you should be able to see it yourself.",
  },
  {
    title: "Build less, better",
    text: "Every feature has to be designed, tested, secured and maintained. We would rather finish five than start twelve.",
  },
  {
    title: "Leave it readable",
    text: "Someone else will work on this code one day. We review and document it as if that person starts on Monday.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section data-hero="dark" className="on-dark relative overflow-hidden bg-ink-950 text-fg">
        <div className="wrap grid items-center gap-x-10 gap-y-6 pb-[clamp(2rem,5vw,5.5rem)] pt-[calc(var(--header-h)+clamp(2.5rem,5vw,4.5rem))] lg:grid-cols-[1.45fr_1fr]">
          <div>
            <h1 className="type-page">We build the part that comes after “I have an idea”.</h1>
            <p className="type-lead mt-7 max-w-[38rem]">
              BawdicSoft is a product engineering company from Karachi. Founders and businesses bring us a problem worth solving. We
              turn it into software people can use.
            </p>
          </div>
          <BlockScene from="studio" to="company" zoom={1.06} className="-mx-6 h-[20rem] sm:h-[26rem] lg:-mr-6 lg:ml-0 lg:h-[34rem]" />
        </div>
      </section>

      <section data-nav="Our story" className="on-paper section bg-paper">
        <div className="wrap grid gap-y-14 lg:grid-cols-2">
          <Reveal className="lg:pr-16">
            <p className="num text-[clamp(4rem,9vw,8rem)] font-light leading-none tracking-[-0.055em] text-ink-500">2018</p>
            <p className="mt-5 max-w-[30rem] text-[1.25rem] leading-normal">
              BawdicSoft opens in Karachi as a software development studio, with a simple purpose: use technology to solve problems
              that exist outside a slide deck.
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:border-l lg:border-ink-900 lg:pl-16">
            <p className="text-[clamp(4rem,9vw,8rem)] font-bold leading-none tracking-[-0.055em]">Today</p>
            <p className="mt-5 max-w-[32rem] text-[1.25rem] leading-normal">
              More than 22 people work across AI, blockchain and product engineering. We have served over 100 clients in more than 15
              countries, and hold ISO 27001 certification for information security.
            </p>
            <p className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
              <Link href="/portfolio" className="link">
                See the work
              </Link>
              <Link href="/casestudies" className="link">
                Read client stories
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="on-paper section bg-paper-deep [--line:#CFCABE]">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="type-title lg:sticky lg:top-32 lg:self-start">What we hold ourselves to</h2>
          <ul>
            {beliefs.map((belief) => (
              <li key={belief.title} className="border-t border-ink-900 pb-12 pt-6 last:pb-0">
                <Reveal>
                  <h3 className="type-page !text-[clamp(2rem,4.2vw,3.75rem)]">{belief.title}</h3>
                  <p className="mt-4 max-w-[38rem] text-[1.1875rem] leading-normal text-muted">{belief.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark section bg-ink-900 text-fg">
        <div className="wrap">
          <h2 className="type-title">The people who answer for it</h2>
          <div className="mt-14 grid gap-16 lg:gap-24">
            {leaders.map((leader, index) => (
              <Reveal key={leader.name}>
                <figure className={`grid items-end gap-x-14 gap-y-8 ${index % 2 ? "md:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] md:[&>*:first-child]:order-2" : "md:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]"}`}>
                  <div className="relative aspect-square w-full max-w-[25rem] overflow-hidden rounded-[4px] bg-ink-800">
                    <Image src={leader.photo} alt={`${leader.name}, ${leader.role} of BawdicSoft`} fill sizes="400px" className="object-cover object-top" />
                  </div>
                  <figcaption>
                    <blockquote className="text-[clamp(1.5rem,2.9vw,2.5rem)] font-light leading-[1.25] tracking-[-0.028em]">“{leader.quote}”</blockquote>
                    <p className="type-sub mt-8">{leader.name}</p>
                    <p className="text-muted">{leader.role}</p>
                    <p className="mt-5 max-w-[34rem] text-muted">{leader.text}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section data-nav="Mission and vision" className="on-paper section bg-paper">
        <div className="wrap grid gap-x-16 gap-y-12 md:grid-cols-2">
          <Reveal>
            <h2 className="text-muted">Our mission</h2>
            <p className="mt-3 text-[clamp(1.375rem,2.4vw,2rem)] font-semibold leading-[1.3] tracking-[-0.022em]">
              To bridge the gap between ideas and reality, with digital products that are reliable, scalable and worth trusting.
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h2 className="text-muted">Our vision</h2>
            <p className="mt-3 text-[clamp(1.375rem,2.4vw,2rem)] font-semibold leading-[1.3] tracking-[-0.022em]">
              To be a global leader in technology, helping businesses and individuals succeed through AI, blockchain and digital
              platforms.
            </p>
          </Reveal>
        </div>

        <div className="wrap mt-20 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="type-title">What we can take on</h2>
          <ul className="border-t border-ink-900">
            {disciplines.map((discipline) => (
              <li key={discipline.id} className="border-b border-line">
                <Link href={`/services#${discipline.id}`} className="group grid gap-x-8 gap-y-1 py-5 transition-colors hover:text-volt sm:grid-cols-[1fr_1.2fr]">
                  <span className="type-sub">{discipline.name}</span>
                  <span className="text-muted">{discipline.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-paper section bg-paper-bright">
        <div className="wrap">
          <h2 className="type-title max-w-[44rem]">A partnership works in both directions</h2>
          <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {[
              {
                title: "What you can expect from us",
                items: [
                  "A fixed quote before development begins",
                  "Honest advice, including when not to build",
                  "A demo and a progress report every week",
                  "One named person who knows your project",
                  "Support after the product is live",
                ],
              },
              {
                title: "What helps us do good work",
                items: [
                  "Access to the people who will use the product",
                  "Quick answers, even when the answer is no",
                  "Real examples in place of long documents",
                  "One person who can make decisions",
                  "Feedback on each demo",
                ],
              },
            ].map((side) => (
              <Reveal key={side.title}>
                <h3 className="type-sub">{side.title}</h3>
                <ul className="mt-4 border-t border-ink-900">
                  {side.items.map((item) => (
                    <li key={item} className="border-b border-line py-3.5 text-[1.0938rem]">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta title="Now tell us about yours." text="We are good listeners." topic="About" />
    </>
  );
}
