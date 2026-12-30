"use client";

import { useEffect, useState } from "react";
import BlockField from "@/components/visuals/BlockField";
import { ServiceGlyph } from "@/components/visuals/iso";
import { promises } from "@/content/company";
import { matchServices } from "@/lib/matchServices";
import { Arrow, BookCallButton, ButtonLink } from "../Button";
import { useIdea } from "../idea";

const samples = [
  { short: "Lead agent", idea: "An agent that replies to every lead" },
  { short: "Gold token", idea: "A token backed by real gold" },
  { short: "Field app", idea: "A mobile app for field engineers" },
  { short: "One dashboard", idea: "A dashboard to replace our spreadsheets" },
];

/** Types the sample ideas into the empty field, one after another. */
function useSamples(running: boolean) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(samples[0].idea.length);

  useEffect(() => {
    const done = length >= samples[index].idea.length;
    if (!running) return;
    const timer = setTimeout(
      () => {
        if (!done) return setLength(length + 1);
        setIndex((index + 1) % samples.length);
        setLength(1);
      },
      done ? 4600 : 34,
    );
    return () => clearTimeout(timer);
  }, [running, index, length]);

  const { idea } = samples[index];
  return { text: running ? idea.slice(0, length) : idea, shape: matchServices(idea)[0] };
}

export default function Hero() {
  const { idea, setIdea, matches, shape, start, tryDemo } = useIdea();
  const [still, setStill] = useState(false);
  const [focused, setFocused] = useState(false);
  const sample = useSamples(!still && !idea && !focused);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStill(true);
  }, []);

  return (
    <section data-hero="dark" className="on-dark relative overflow-hidden bg-ink-950 text-fg">
      {/* The shape stands here. The blocks around it fill the whole opening. */}
      <div className="hero-field" aria-hidden="true" />
      <BlockField shape={shape ?? sample.shape} zoom={0.96} backdrop className="absolute inset-0" />

      <div className="wrap pointer-events-none relative flex flex-col pt-[calc(var(--header-h)+clamp(2rem,3.4vw,4rem))] lg:min-h-[min(100svh,60rem)] [&_:is(a,button,input,label)]:pointer-events-auto">
        <h1 className="type-hero lg:!text-[clamp(3.25rem,5.6vw,5.75rem)]">
          <span className="block font-light text-[#C3C8CF]">You bring the idea.</span>
          <span className="block font-bold">We build the product.</span>
        </h1>
        <p className="type-lead mt-6 max-w-[30rem]">AI, blockchain and SaaS products, taken from first sentence to launch.</p>

        {/* Leaves room for the block field between the words and the form on small screens. */}
        <div className="h-[17.5rem] sm:h-[27rem] lg:h-auto lg:flex-1" />

        <form
          onSubmit={(event) => {
            event.preventDefault();
            start();
          }}
          className="max-w-[35rem]"
        >
          <label htmlFor="hero-idea" className="block text-[1.125rem] font-semibold">
            What do you want to build?
          </label>
          <div className="mt-3 flex items-stretch rounded-[4px] bg-paper-bright p-1.5 text-ink-900 shadow-[0_24px_60px_-18px_rgba(0,0,0,.8)] ring-volt-light transition-shadow focus-within:ring-[3px]">
            <input
              id="hero-idea"
              value={idea}
              maxLength={300}
              autoComplete="off"
              placeholder={sample.text}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onChange={(event) => setIdea(event.target.value)}
              className="min-w-0 flex-1 bg-transparent px-3 text-[1.0625rem] font-medium !outline-none placeholder:text-ink-500 sm:px-4 sm:text-[1.1875rem]"
            />
            <button type="submit" className="flex min-h-[3.25rem] flex-none items-center gap-2.5 rounded-[3px] bg-volt px-4 font-semibold text-white transition-colors hover:bg-volt-deep sm:px-5">
              Build it <Arrow />
            </button>
          </div>

          <div className="mt-3.5 flex min-h-[2.75rem] flex-wrap items-center gap-2" aria-live="polite">
            {matches.length ? (
              <>
                <span className="mr-1 text-muted">Try a demo:</span>
                {matches.map((service) => (
                  <button key={service.slug} type="button" onClick={() => tryDemo(service.slug)} className="swap-in flex min-h-11 items-center gap-2 rounded-[4px] bg-ink-800 py-1 pl-2 pr-3.5 font-semibold ring-1 ring-white/15 transition-colors hover:bg-volt">
                    <ServiceGlyph slug={service.slug} className="h-7 w-7" />
                    {service.name}
                  </button>
                ))}
              </>
            ) : idea.trim().length > 2 ? (
              <span className="rounded-[4px] bg-ink-950/80 py-1 pr-2 text-muted">New to us, and that is a good sign. Press Build it.</span>
            ) : (
              <>
                {samples.map((item) => (
                  <button key={item.short} type="button" onClick={() => setIdea(item.idea)} className="min-h-11 rounded-[4px] bg-ink-950 px-3.5 font-medium text-[#D8DCE1] ring-1 ring-white/20 transition-colors hover:bg-ink-800 hover:text-white">
                    {item.short}
                  </button>
                ))}
              </>
            )}
          </div>
        </form>

        {/* Solid, so the blocks pass behind it and the words stay readable. */}
        <div className="hero-foot mt-7 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-line bg-ink-950 py-6 lg:mt-9 xl:justify-between">
          <div className="flex flex-wrap gap-3">
            <BookCallButton topic="Home hero" />
            <ButtonLink href="/portfolio" variant="line">
              Explore our work
            </ButtonLink>
          </div>
          <ul className="flex flex-wrap gap-x-7 gap-y-1.5 text-[0.9688rem] text-[#D8DCE1]">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-2.5">
                <svg viewBox="0 0 14 14" className="h-3 w-3 flex-none text-volt" fill="currentColor" aria-hidden="true">
                  <path d="M7 0 14 4v6L7 14 0 10V4Z" />
                </svg>
                {promise}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
