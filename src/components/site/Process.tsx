"use client";

import { useEffect, useRef, useState } from "react";
import { processStages } from "@/content/company";
import ProcessTrack from "./ProcessTrack";

type Stage = (typeof processStages)[number];

/** The worry, what we do about it, and the thing the client actually receives. */
function StageDetail({ stage }: { stage: Stage }) {
  return (
    <div className="grid gap-x-14 gap-y-7 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <p className="text-[clamp(1.375rem,2.2vw,1.875rem)] font-light leading-snug tracking-[-0.022em] text-muted">“{stage.worry}”</p>
        <p className="type-sub mt-4">{stage.summary}</p>
        <p className="mt-2 max-w-[34rem] text-muted">{stage.detail}</p>
      </div>
      <div className="window">
        <p className="border-b border-[#E3DFD6] px-5 py-3.5 font-semibold">{stage.sheet}</p>
        <dl className="px-5 py-1.5">
          {stage.rows.map(([term, text]) => (
            <div key={term} className="grid gap-x-5 border-b border-[#E3DFD6] py-2.5 last:border-0 sm:grid-cols-[7.5rem_1fr]">
              <dt className="font-semibold">{term}</dt>
              <dd className="text-ink-500">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* Time each stage stays on screen. The block and the bar above its name move at the same pace. */
const STAY = 6500;

/**
 * The stages play one after another while the section is on screen. Choosing one,
 * by click or keyboard, stays on it until the visitor comes back to the section.
 */
export default function Process() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reading, setReading] = useState(false);
  const section = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const rest = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        // Leaving the section starts it afresh for the next visit.
        if (!entry.isIntersecting) setPlaying(true);
      },
      { threshold: 0.3 },
    );
    watch.observe(section.current!);
    setPlaying(true);
    return () => {
      watch.disconnect();
      clearTimeout(rest.current);
    };
  }, []);

  const choose = (index: number) => {
    setPlaying(false);
    setActive(index);
  };

  /* Moving the mouse over the text means someone is reading it. A mouse that only rests there does not. */
  const hold = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !(event.movementX || event.movementY)) return;
    setReading(true);
    clearTimeout(rest.current);
    rest.current = setTimeout(() => setReading(false), 3500);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + processStages.length) % processStages.length;
    choose(next);
    tabs.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next].focus();
  };

  return (
    <section ref={section} data-nav="How we work" data-playing={playing} className="on-dark section-tight overflow-hidden bg-ink-950 text-fg">
      <div className="wrap">
        <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <h2 className="type-title">Six stages, built around what usually goes wrong</h2>
          <p className="type-lead">You approve each one. Pick any stage to stay on it.</p>
        </div>

        <div className="mt-7">
          <ProcessTrack
            count={processStages.length}
            active={active}
            play={
              playing
                ? {
                    stay: STAY,
                    running: visible && !reading,
                    onProgress: (part) => bar.current?.style.setProperty("transform", `scaleX(${part})`),
                    onArrive: () => setActive((active + 1) % processStages.length),
                  }
                : undefined
            }
          />
        </div>
        <div ref={tabs} role="tablist" aria-label="Development process" onKeyDown={onKeyDown} className="mt-3 grid grid-cols-6 gap-x-1.5 lg:mt-0 lg:gap-x-3">
          {processStages.map((item, index) => {
            const chosen = active === index;
            return (
              <button
                key={item.name}
                id={`stage-${index}`}
                role="tab"
                type="button"
                aria-selected={chosen}
                aria-controls="stage-panel"
                tabIndex={chosen ? 0 : -1}
                onClick={() => choose(index)}
                className={`flex min-h-11 flex-col items-center pb-2 text-center transition-colors ${chosen ? "text-fg" : "text-ink-400 hover:text-fg"}`}
              >
                <span aria-hidden="true" className="mb-2.5 block h-[3px] w-full overflow-hidden bg-ink-700">
                  {chosen && (
                    <span key={String(playing)} ref={bar} className="block h-full origin-left bg-volt" style={{ transform: playing ? "scaleX(0)" : undefined }} />
                  )}
                </span>
                <span className="num block text-[0.9375rem]">{String(index + 1).padStart(2, "0")}</span>
                <span className="sr-only text-[1.125rem] font-semibold leading-tight tracking-[-0.01em] lg:not-sr-only">{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* All stages share one cell, so the page keeps its height while they change. */}
        <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-${active}`} onPointerMove={hold} className="mt-5 grid border-t border-line pt-6 lg:mt-7 lg:pt-8">
          {processStages.map((stage, index) => (
            <div key={stage.name} className={`min-w-0 [grid-area:1/1] ${index === active ? "swap-in" : "invisible"}`}>
              <p aria-hidden="true" className="type-sub mb-3 lg:hidden">
                {stage.name}
              </p>
              <StageDetail stage={stage} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
