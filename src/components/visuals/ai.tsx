"use client";

import { useEffect, useState } from "react";
import { Illustrative, Segmented, Tick, WindowBar } from "./parts";

/* ------------------------------------------------ Custom AI: sourced answers */

const handbook = [
  "Orders leave the warehouse within one working day of payment.",
  "Customers may change a delivery address until the parcel reaches the local depot. After that, it must be returned and sent again.",
  "Refunds up to $500 are approved by the support team.",
  "Refunds above $500 need approval from the operations manager, with the order number attached.",
  "Damaged goods should be photographed before they are returned.",
];

const questions = [
  {
    ask: "Can a customer change the address after dispatch?",
    answer: "Yes, until the parcel reaches the local depot. After that it has to come back and be sent again.",
    sources: [1],
  },
  {
    ask: "Who approves a $750 refund?",
    answer: "The operations manager. Anything above $500 goes to them, with the order number attached.",
    sources: [2, 3],
  },
  {
    ask: "Do we deliver to Norway?",
    answer: "The handbook does not say, so I will not guess. I can pass this to the logistics team.",
    sources: [],
  },
];

export function SourcesDemo() {
  const [active, setActive] = useState(0);
  const question = questions[active];
  return (
    <div>
      <div className="window">
        <WindowBar title="Delivery handbook assistant" />
        <div className="grid sm:grid-cols-[1fr_0.92fr]">
          <div className="p-4 sm:p-5">
            <p className="text-[0.875rem] text-ink-500">Ask the handbook</p>
            <div className="mt-2 grid gap-2">
              {questions.map((item, index) => (
                <button
                  key={item.ask}
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  className={`rounded border px-3 py-2.5 text-left text-[0.9375rem] font-medium leading-snug transition-colors ${
                    active === index ? "border-volt bg-volt text-white" : "border-[#D9D5CB] hover:border-ink-900"
                  }`}
                >
                  {item.ask}
                </button>
              ))}
            </div>
            <div key={active} className="swap-in mt-5 min-h-[7.5rem]" aria-live="polite">
              <p className="text-[1.0625rem] leading-normal">{question.answer}</p>
              <p className="mt-3 text-[0.875rem] font-semibold text-volt">
                {question.sources.length
                  ? `From ${question.sources.length > 1 ? "sections" : "section"} ${question.sources.map((s) => s + 1).join(" and ")}`
                  : "No source found"}
              </p>
            </div>
          </div>
          <ol className="border-t border-[#E3DFD6] bg-[#F3F1EC] p-4 text-[0.875rem] leading-[1.55] sm:border-l sm:border-t-0 sm:p-5">
            {handbook.map((line, index) => {
              const cited = question.sources.includes(index);
              return (
                <li
                  key={line}
                  className={`flex gap-2.5 rounded-[3px] p-2 transition-colors duration-300 ${cited ? "bg-[#CFDCFF] text-ink-900" : "text-ink-500"}`}
                >
                  <span className="num font-semibold">{index + 1}</span>
                  {line}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <Illustrative>Illustrative interface. Ask about Norway to see what happens when there is no answer.</Illustrative>
    </div>
  );
}

/* -------------------------------------------------------- Agents: a live run */

type RunKind = "clear" | "unusual";

const runs: Record<RunKind, { enquiry: string; steps: { did: string; result: string }[]; outcome: string; handoff?: boolean }> = {
  clear: {
    enquiry: "Hi, we run 12 clinics and need online booking before April. Can we talk this week?",
    steps: [
      { did: "Read the enquiry", result: "12 clinics, online booking, deadline in April" },
      { did: "Checked your services", result: "Fits web applications" },
      { did: "Scored against your rules", result: "Strong fit" },
      { did: "Offered three call times", result: "Thursday accepted" },
      { did: "Updated the CRM", result: "Contact, notes and next step saved" },
    ],
    outcome: "Call booked. Your team has the full context.",
  },
  unusual: {
    enquiry: "We want to cancel, and our lawyer has questions about the contract.",
    steps: [
      { did: "Read the enquiry", result: "Cancellation, legal question" },
      { did: "Checked your rules", result: "Legal topics always go to a person" },
      { did: "Stopped, and prepared a summary", result: "Account history attached" },
    ],
    outcome: "Handed to your account manager, with a summary.",
    handoff: true,
  },
};

export function AgentRunDemo({ dark = false }: { dark?: boolean }) {
  const [kind, setKind] = useState<RunKind>("clear");
  const [step, setStep] = useState(0);
  const run = runs[kind];
  const done = step >= run.steps.length;

  useEffect(() => {
    if (done) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setStep(still ? run.steps.length : step + 1), still ? 0 : step ? 850 : 600);
    return () => clearTimeout(timer);
  }, [step, done, run.steps.length]);

  const start = (next: RunKind) => {
    setKind(next);
    setStep(0);
  };

  const rule = dark ? "border-white/10" : "border-[#E3DFD6]";
  const soft = dark ? "text-ink-300" : "text-ink-500";

  return (
    <div>
      <div className={`window ${dark ? "window-dark" : ""}`}>
        <WindowBar title="Enquiry agent" dark={dark}>
          <Segmented
            label="Type of enquiry"
            dark={dark}
            value={kind}
            onChange={start}
            options={[
              { id: "clear", label: "Clear request" },
              { id: "unusual", label: "Unusual request" },
            ]}
          />
        </WindowBar>
        <div className="grid md:grid-cols-[0.8fr_1fr]">
          <div className={`border-b p-5 md:border-b-0 md:border-r ${rule}`}>
            <p className={`text-[0.875rem] ${soft}`}>New enquiry</p>
            <p key={kind} className="swap-in mt-2 text-[1.0625rem] font-medium leading-normal">
              {run.enquiry}
            </p>
          </div>
          <div className="flex min-h-[21rem] flex-col p-5">
            <ol className="flex-1">
              {run.steps.map((item, index) => {
                const complete = index < step;
                const working = index === step;
                return (
                  <li key={kind + item.did} className={`relative flex gap-3.5 pb-4 transition-opacity duration-300 ${complete || working ? "" : "opacity-35"}`}>
                    <span
                      className={`relative z-10 mt-0.5 flex h-[22px] w-[22px] flex-none items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                        complete ? "border-volt bg-volt text-white" : working ? "border-volt" : dark ? "border-ink-600" : "border-[#C9C4B8]"
                      }`}
                    >
                      {complete && <Tick className="h-3 w-3" />}
                    </span>
                    {index < run.steps.length - 1 && (
                      <span className={`absolute bottom-0 left-[10px] top-6 w-0.5 ${complete ? "bg-volt" : dark ? "bg-ink-700" : "bg-[#E3DFD6]"}`} />
                    )}
                    <span className="leading-snug">
                      <span className="block text-[0.9688rem] font-semibold">{item.did}</span>
                      <span className={`block text-[0.875rem] ${soft}`}>{complete ? item.result : working ? "Working" : "\u00a0"}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
            <div className="grid min-h-[3.25rem]">
              {/* Holds the room for the last line, so nothing below moves when it appears. */}
              <div aria-hidden="true" className="invisible flex flex-wrap items-center justify-between gap-3 border-t pt-4 [grid-area:1/1]">
                <p className="font-semibold">{run.outcome}</p>
                <span className="min-h-8 text-[0.875rem] font-semibold">Run again</span>
              </div>
              <div className="[grid-area:1/1]" aria-live="polite">
                {done && (
                  <div className={`swap-in flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${rule}`}>
                    <p className="font-semibold">{run.outcome}</p>
                    <button type="button" onClick={() => setStep(0)} className={`min-h-8 text-[0.875rem] font-semibold underline underline-offset-4 ${soft}`}>
                      Run again
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Illustrative>Illustrative interface. Switch to the unusual request to see the agent stop.</Illustrative>
    </div>
  );
}

/* ------------------------------------------------------------ Chat and voice */

const talk = [
  { who: "Customer", text: "I ordered the wrong size. Can I swap it?" },
  { who: "Assistant", text: "Of course. Which size do you need instead?" },
  { who: "Customer", text: "A medium. And can someone collect the old one?" },
  { who: "Assistant", text: "Medium is in stock. A courier can collect tomorrow between 9 and 12. Shall I book it?" },
  { who: "Customer", text: "Yes please." },
];

const bars = [0.3, 0.55, 0.9, 0.6, 1, 0.7, 0.4, 0.8, 0.95, 0.5, 0.75, 1, 0.6, 0.35, 0.7, 0.9, 0.55, 0.8, 0.45, 0.65, 1, 0.7, 0.4, 0.6, 0.85, 0.5, 0.3];

export function VoiceDemo() {
  const [mode, setMode] = useState<"chat" | "voice">("chat");
  const [line, setLine] = useState(1);
  const [paused, setPaused] = useState(false);
  const finished = line >= talk.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLine(talk.length);
      return;
    }
    if (finished || paused) return;
    const timer = setTimeout(() => setLine(line + 1), 1700);
    return () => clearTimeout(timer);
  }, [line, finished, paused]);

  return (
    <div>
      <div className="window">
        <WindowBar title="Order assistant">
          <Segmented
            label="Channel"
            value={mode}
            onChange={(next) => {
              setMode(next);
              setLine(1);
            }}
            options={[
              { id: "chat", label: "Chat" },
              { id: "voice", label: "Voice" },
            ]}
          />
        </WindowBar>
        {mode === "voice" && (
          <div className="swap-in flex items-center gap-4 bg-ink-900 px-5 py-5 text-paper">
            <button
              type="button"
              onClick={() => (finished ? setLine(1) : setPaused(!paused))}
              className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-volt text-white transition-colors hover:bg-volt-deep"
              aria-label={finished ? "Play the call again" : paused ? "Resume the call" : "Pause the call"}
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                {finished || paused ? <path d="M4 2v12l10-6z" /> : <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />}
              </svg>
            </button>
            <div className="flex h-12 flex-1 items-center gap-[3px]" aria-hidden="true">
              {bars.map((height, index) => (
                <span
                  key={index}
                  className="voice-bar flex-1 rounded-full bg-volt-light"
                  style={{ height: `${height * 100}%`, animationDelay: `${index * -83}ms`, animationPlayState: finished || paused ? "paused" : "running" }}
                />
              ))}
            </div>
          </div>
        )}
        <ol className="flex min-h-[26.5rem] flex-col gap-2.5 p-5 sm:min-h-[21rem]" aria-live="polite">
          {talk.slice(0, line).map((item) => {
            const customer = item.who === "Customer";
            return mode === "chat" ? (
              <li
                key={item.text}
                className={`swap-in max-w-[84%] rounded-[10px] px-4 py-2.5 text-[0.9688rem] leading-snug ${
                  customer ? "self-end rounded-br-[2px] bg-volt text-white" : "self-start rounded-bl-[2px] bg-[#E8E5DD]"
                }`}
              >
                {item.text}
              </li>
            ) : (
              <li key={item.text} className="swap-in grid grid-cols-[5.25rem_1fr] gap-3 text-[0.9688rem] leading-snug">
                <span className={`font-semibold ${customer ? "" : "text-volt"}`}>{item.who}</span>
                {item.text}
              </li>
            );
          })}
        </ol>
        <div className="border-t border-[#E3DFD6] bg-[#F3F1EC] px-5 py-4">
          <p className="text-[0.875rem] font-semibold">Summary for your team</p>
          <p className="min-h-[2.6rem] text-[0.9375rem] leading-snug text-ink-500 sm:min-h-0">
            {finished ? "Exchange for medium. Collection booked for tomorrow, 9 to 12." : "Written when the conversation ends."}
          </p>
        </div>
      </div>
      <Illustrative />
    </div>
  );
}

/* -------------------------------------------------------- ML and NLP: sorting */

const labels = ["Billing", "Technical", "Cancellation", "Praise"] as const;

const messages: { text: string; scores: number[]; clues: string[] }[] = [
  { text: "I was charged twice in March and nobody has replied.", scores: [91, 12, 24, 1], clues: ["charged twice", "nobody has replied"] },
  { text: "The export button spins forever on Safari.", scores: [3, 95, 6, 1], clues: ["export button", "spins forever"] },
  { text: "Honestly the best support I have had from any app.", scores: [2, 5, 1, 97], clues: ["best support"] },
  { text: "If this happens again we are moving to someone else.", scores: [14, 33, 78, 1], clues: ["happens again", "moving to someone else"] },
];

function Highlighted({ text, clues }: { text: string; clues: string[] }) {
  const pattern = new RegExp(`(${clues.join("|")})`);
  return (
    <>
      {text.split(pattern).map((part, index) =>
        clues.includes(part) ? (
          <mark key={index} className="rounded-[2px] bg-volt px-1 text-white [box-decoration-break:clone]">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function ClassifierDemo() {
  const [active, setActive] = useState(0);
  const message = messages[active];
  const top = message.scores.indexOf(Math.max(...message.scores));
  return (
    <div>
      <div className="window window-dark">
        <WindowBar title="Message sorting" dark />
        <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
          <ul className="border-b border-white/10 lg:border-b-0 lg:border-r">
            {messages.map((item, index) => (
              <li key={item.text} className="border-b border-white/10 last:border-0">
                <button
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  className={`relative w-full px-5 py-4 text-left text-[0.9688rem] leading-snug transition-colors ${
                    active === index ? "bg-white/[0.07] text-paper" : "text-ink-300 hover:bg-white/[0.04] hover:text-paper"
                  }`}
                >
                  {active === index && <span className="absolute inset-y-0 left-0 w-[3px] bg-volt" />}
                  {item.text}
                </button>
              </li>
            ))}
          </ul>
          <div className="p-5 sm:p-7" aria-live="polite">
            <p key={active} className="swap-in min-h-[5.5rem] text-[1.3125rem] font-medium leading-[1.4] tracking-[-0.01em] sm:text-[1.5rem]">
              <Highlighted text={message.text} clues={message.clues} />
            </p>
            <dl className="mt-6 grid gap-3.5">
              {labels.map((label, index) => (
                <div key={label} className="grid grid-cols-[6.75rem_1fr_2.75rem] items-center gap-3">
                  <dt className={`text-[0.9375rem] ${index === top ? "font-semibold" : "text-ink-300"}`}>{label}</dt>
                  <dd className="h-2.5 overflow-hidden rounded-full bg-white/10">
                    <span
                      className={`block h-full origin-left rounded-full transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${index === top ? "bg-volt" : "bg-ink-500"}`}
                      style={{ transform: `scaleX(${message.scores[index] / 100})` }}
                    />
                  </dd>
                  <dd className={`num text-right text-[0.9375rem] ${index === top ? "font-semibold" : "text-ink-300"}`}>{message.scores[index]}%</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <Illustrative>Illustrative interface with sample messages and scores. Marked words are the ones that decided the label.</Illustrative>
    </div>
  );
}
