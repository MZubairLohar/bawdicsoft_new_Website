"use client";

import Link from "next/link";
import BlockField from "@/components/visuals/BlockField";
import { ServiceGlyph } from "@/components/visuals/iso";
import { company } from "@/content/company";
import { servicePath } from "@/content/services";
import { BookCallButton, ButtonLink } from "./Button";
import { useIdea } from "./idea";

export default function FinalCta({
  title = "Have an idea worth building?",
  text = "Let's turn it into something real.",
  prompt = "Describe it in a sentence",
  topic = "Final call to action",
  tone = "volt",
  shape: resting = "mvp",
}: {
  title?: string;
  text?: string;
  prompt?: string;
  topic?: string;
  tone?: "volt" | "dark";
  /** What the block field shows before anything is typed. */
  shape?: string;
}) {
  const { idea, setIdea, matches, shape, start, shared } = useIdea();
  const volt = tone === "volt";

  return (
    <section data-nav="Start a project" className={`relative overflow-hidden text-fg ${volt ? "on-volt bg-volt" : "on-dark border-b border-line bg-ink-900"}`}>
      <div className="absolute bottom-0 right-0 top-0 hidden w-[48vw] lg:block" aria-hidden="true">
        <BlockField shape={shape ?? resting} palette={volt ? "volt" : "soft"} zoom={1} />
      </div>
      <div className="wrap section-tight pointer-events-none relative [&_:is(a,button,input,label)]:pointer-events-auto">
        <h2 className="type-page max-w-[46rem]">
          <span className="block">{shared && idea.trim() ? "You brought the idea." : title}</span>
          <span className="block font-light">{text}</span>
        </h2>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            start();
          }}
          className="mt-9 max-w-[42rem]"
        >
          <label htmlFor="cta-idea" className="block text-[1.0625rem] font-medium">
            {prompt}
          </label>
          <div className="mt-2.5 flex items-stretch rounded-[4px] bg-paper-bright p-1.5 text-ink-900 ring-white/70 transition-shadow focus-within:ring-[3px]">
            <input
              id="cta-idea"
              name="idea"
              maxLength={300}
              value={idea}
              onChange={(event) => setIdea(event.target.value)}
              autoComplete="off"
              placeholder="An app that lets clinics take bookings"
              className="min-w-0 flex-1 bg-transparent px-3 text-[1.0625rem] font-medium !outline-none placeholder:text-ink-500 sm:px-4 sm:text-[1.1875rem]"
            />
            <button type="submit" className="flex min-h-[3.25rem] flex-none items-center whitespace-pre rounded-[3px] bg-ink-900 px-4 font-semibold text-white transition-colors hover:bg-ink-700 sm:px-5">
              Start<span className="hidden sm:inline">{" an enquiry"}</span>
            </button>
          </div>
          <div className="mt-3.5 flex min-h-[2.75rem] flex-wrap items-center gap-2" aria-live="polite">
            {matches.length > 0 && (
              <>
                <span className="mr-1 text-muted">This could use</span>
                {matches.map((service) => (
                  <Link
                    key={service.slug}
                    href={servicePath(service)}
                    className={`swap-in flex min-h-11 items-center gap-2 rounded-[4px] py-1 pl-2 pr-3.5 font-semibold ring-1 transition-colors ${volt ? "bg-volt-deep ring-white/40 hover:bg-ink-900" : "bg-ink-800 ring-white/20 hover:bg-volt"}`}
                  >
                    <ServiceGlyph slug={service.slug} className="h-7 w-7" />
                    {service.name}
                  </Link>
                ))}
              </>
            )}
          </div>
        </form>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <BookCallButton variant={volt ? "white" : "primary"} topic={topic} />
          <ButtonLink href={company.whatsapp} variant="line" className={volt ? "bg-volt" : "bg-ink-900"}>
            WhatsApp us
          </ButtonLink>
        </div>
        <p className="mt-6 text-muted">{company.responseTime}</p>
      </div>
    </section>
  );
}
