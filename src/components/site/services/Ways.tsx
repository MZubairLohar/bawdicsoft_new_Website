"use client";

import { useState } from "react";

const questions = [
  { ask: "I know what I need, and I want one price.", name: "Fixed project", text: "A defined scope, one price and a launch date.", bars: [[0, 6, 1]] },
  { ask: "I have engineers, but not enough of them.", name: "Dedicated team", text: "Our engineers join your process and your standards, for as long as you need them.", bars: [[0, 9, 0], [2, 9, 1], [3, 9, 1]] },
  { ask: "My client needs it, under my name.", name: "White-label build", text: "We build and you deliver. For agencies and consultancies.", bars: [[0, 3, 0], [3, 8, 1], [8, 9, 0]] },
] as const;

/** Answers "how would we work together?" from the visitor's side. */
export default function Ways() {
  const [active, setActive] = useState(0);
  const way = questions[active];
  return (
    <section className="on-paper section-tight bg-paper">
      <div className="wrap grid gap-x-16 gap-y-9 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="type-title">Which one sounds like you?</h2>
          <ul className="mt-7 border-t border-ink-900">
            {questions.map((item, index) => (
              <li key={item.name} className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  className={`flex w-full items-center gap-4 py-5 text-left text-[clamp(1.25rem,2.2vw,1.75rem)] leading-snug tracking-[-0.022em] transition-colors ${active === index ? "font-semibold" : "font-light text-muted hover:text-fg"}`}
                >
                  <span aria-hidden="true" className={`h-3 flex-none bg-volt transition-[width] duration-300 ${active === index ? "w-6" : "w-0"}`} />
                  {item.ask}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div key={active} className="swap-in rounded-[4px] bg-ink-950 p-7 text-paper sm:p-10" aria-live="polite">
          <p className="type-title">{way.name}</p>
          <p className="mt-3 max-w-[26rem] text-[1.125rem] text-ink-300">{way.text}</p>
          <div className="mt-9 grid gap-2.5" aria-hidden="true">
            {way.bars.map(([from, to, ours], index) => (
              <span key={index} className="relative block h-9 bg-white/[0.06]">
                <span className={`way-bar absolute inset-y-0 flex items-center px-3 text-[0.875rem] font-semibold ${ours ? "bg-volt text-white" : "bg-ink-600 text-white"}`} style={{ left: `${(from / 9) * 100}%`, width: `${((to - from) / 9) * 100}%`, animationDelay: `${index * 110}ms` }}>
                  {ours ? "BawdicSoft" : "You"}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
