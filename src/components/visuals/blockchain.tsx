"use client";

import { useEffect, useMemo, useState } from "react";
import { Illustrative, Segmented, Tick, WindowBar } from "./parts";

/* ------------------------------------------------------- Token: supply model */

const MONTHS = 48;
const W = 480;
const H = 200;

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
  dark,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (value: number) => void;
  dark: boolean;
}) {
  return (
    <label className="block">
      <span className="flex justify-between gap-3 text-[0.9375rem]">
        <span className={dark ? "text-ink-300" : "text-ink-500"}>{label}</span>
        <span className="num font-semibold">
          {value}
          {unit}
        </span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} className="mt-1 h-7 w-full cursor-pointer accent-volt" />
    </label>
  );
}

export function SupplyDemo({ dark = false }: { dark?: boolean }) {
  const [team, setTeam] = useState(18);
  const [cliff, setCliff] = useState(12);
  const [vesting, setVesting] = useState(24);

  const treasury = 27;
  const community = 100 - team - treasury;

  const model = useMemo(() => {
    const at = (month: number) => {
      const teamShare = month < cliff ? 0 : team * Math.min(1, (month - cliff) / vesting);
      const treasuryShare = treasury * Math.min(1, month / MONTHS);
      const communityShare = community * (0.35 + 0.65 * Math.min(1, month / 30));
      return [communityShare, treasuryShare, teamShare];
    };
    const months = Array.from({ length: MONTHS + 1 }, (_, month) => at(month));
    const x = (month: number) => (month / MONTHS) * W;
    const y = (value: number) => H - (value / 100) * H;
    const area = (layer: number) => {
      const lower = (m: number) => months[m].slice(0, layer).reduce((sum, v) => sum + v, 0);
      const top = months.map((values, m) => `${x(m)},${y(lower(m) + values[layer])}`);
      const base = months.map((_, m) => `${x(m)},${y(lower(m))}`).reverse();
      return `M${top.join("L")}L${base.join("L")}Z`;
    };
    const year = months[12].reduce((sum, value) => sum + value, 0);
    return { areas: [area(0), area(1), area(2)], year: Math.round(year), cliffX: x(cliff) };
  }, [team, cliff, vesting, community]);

  const legend = [
    { name: "Community", value: community, colour: "#1B55FF" },
    { name: "Treasury", value: treasury, colour: "#8FB0FF" },
    { name: "Team", value: team, colour: dark ? "#F3F1EC" : "#14171B" },
  ];
  const rule = dark ? "border-white/10" : "border-[#E3DFD6]";

  return (
    <div>
      <div className={`window ${dark ? "window-dark" : ""}`}>
        <WindowBar title="Supply model" dark={dark} />
        <div className="p-5">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
            {legend.map((item) => (
              <li key={item.name} className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-[2px]" style={{ background: item.colour }} />
                {item.name} <span className="num font-semibold">{item.value}%</span>
              </li>
            ))}
          </ul>
          <svg viewBox={`0 0 ${W} ${H + 24}`} className="mt-4 w-full" role="img" aria-label={`Unlocked supply over 48 months. ${model.year}% is unlocked after one year. Team tokens start unlocking in month ${cliff}.`}>
            {[0, 50, 100].map((mark) => (
              <line key={mark} x1="0" x2={W} y1={H - (mark / 100) * H} y2={H - (mark / 100) * H} stroke={dark ? "rgba(243,241,236,.14)" : "#E3DFD6"} />
            ))}
            {model.areas.map((path, index) => (
              <path key={index} d={path} fill={legend[index].colour} />
            ))}
            <line x1={model.cliffX} x2={model.cliffX} y1="0" y2={H} stroke={dark ? "#F3F1EC" : "#14171B"} strokeDasharray="3 4" />
            <text x={model.cliffX + 6} y="13" fontSize="13" fontWeight="600" fill="currentColor">
              Team unlock starts
            </text>
            {[0, 12, 24, 36, 48].map((month) => (
              <text key={month} x={(month / MONTHS) * W} y={H + 18} fontSize="13" fill={dark ? "#B3B9C1" : "#5A626D"} textAnchor={month === 0 ? "start" : month === 48 ? "end" : "middle"}>
                {month === 0 ? "Launch" : `${month} mo`}
              </text>
            ))}
          </svg>
        </div>
        <div className={`grid gap-x-7 gap-y-3 border-t p-5 sm:grid-cols-3 ${rule}`}>
          <Slider dark={dark} label="Team share" unit="%" min={5} max={35} value={team} onChange={setTeam} />
          <Slider dark={dark} label="Waiting period" unit=" mo" min={0} max={24} step={3} value={cliff} onChange={setCliff} />
          <Slider dark={dark} label="Unlock over" unit=" mo" min={6} max={36} step={3} value={vesting} onChange={setVesting} />
        </div>
        <p className={`border-t px-5 py-4 text-[0.9375rem] ${rule}`} aria-live="polite">
          <span className="num font-semibold">{model.year}%</span> of supply is unlocked after one year.
        </p>
      </div>
      <Illustrative>A working model with sample numbers. Move the sliders to see when tokens unlock.</Illustrative>
    </div>
  );
}

/* ------------------------------------------------------------- DeFi: staking */

const locks = [
  { id: "30", label: "30 days", rate: 4 },
  { id: "90", label: "90 days", rate: 6 },
  { id: "180", label: "180 days", rate: 8 },
] as const;

export function StakeDemo() {
  const [amount, setAmount] = useState("1000");
  const [lock, setLock] = useState<(typeof locks)[number]["id"]>("90");
  const [preview, setPreview] = useState(false);
  const plan = locks.find((item) => item.id === lock)!;
  const value = Math.max(0, Number(amount) || 0);
  const reward = (value * plan.rate * Number(plan.id)) / 100 / 365;
  const number = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });

  return (
    <div>
      <div className="window window-dark">
        <WindowBar title={preview ? "Check before you sign" : "Stake tokens"} dark />
        {preview ? (
          <div className="swap-in p-5 sm:p-6">
            <dl className="divide-y divide-white/10 text-[1rem]">
              {[
                ["You send", `${number(value)} tokens`],
                ["Locked for", `${plan.id} days`],
                ["You get back", `${number(value + reward)} tokens`],
                ["If you leave early", "Reward is lost, deposit is returned"],
                ["Network fee", "Shown by your wallet"],
              ].map(([label, text]) => (
                <div key={label} className="flex justify-between gap-6 py-3">
                  <dt className="text-ink-300">{label}</dt>
                  <dd className="num text-right font-semibold">{text}</dd>
                </div>
              ))}
            </dl>
            <button type="button" onClick={() => setPreview(false)} className="mt-5 min-h-12 w-full rounded border border-white/25 font-semibold transition-colors hover:border-white">
              Change the amount
            </button>
          </div>
        ) : (
          <div className="p-5 sm:p-6">
            <label className="block text-[0.9375rem] text-ink-300" htmlFor="stake-amount">
              Amount
            </label>
            <div className="mt-2 flex items-baseline gap-3 border-b-2 border-white/25 pb-2 focus-within:border-volt-light">
              <input
                id="stake-amount"
                inputMode="decimal"
                value={amount}
                onChange={(event) => setAmount(event.target.value.replace(/[^\d.]/g, "").slice(0, 9))}
                className="num w-full bg-transparent text-[2.5rem] font-semibold leading-none tracking-[-0.03em] outline-none"
              />
              <span className="text-ink-300">tokens</span>
            </div>
            <p className="mb-2 mt-6 text-[0.9375rem] text-ink-300">Lock period</p>
            <div className="grid grid-cols-3 gap-2">
              {locks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={lock === item.id}
                  onClick={() => setLock(item.id)}
                  className={`rounded border px-2 py-3 text-left transition-colors sm:px-3.5 ${lock === item.id ? "border-volt bg-volt text-white" : "border-white/20 hover:border-white/60"}`}
                >
                  <span className="block text-[0.9375rem] font-semibold">{item.label}</span>
                  <span className={`num block text-[0.875rem] ${lock === item.id ? "text-white" : "text-ink-300"}`}>{item.rate}% a year</span>
                </button>
              ))}
            </div>
            <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5" aria-live="polite">
              <div>
                <p className="text-[0.9375rem] text-ink-300">Estimated reward</p>
                <p className="num text-[1.75rem] font-semibold leading-tight tracking-[-0.02em]">{number(reward)} tokens</p>
              </div>
            </div>
            <p className="num mt-2 text-[0.875rem] text-ink-300">
              {number(value)} × {plan.rate}% × {plan.id} ÷ 365
            </p>
            <button type="button" disabled={!value} onClick={() => setPreview(true)} className="mt-5 min-h-12 w-full rounded bg-volt font-semibold text-white transition-colors hover:bg-volt-deep disabled:opacity-50">
              Preview transaction
            </button>
          </div>
        )}
      </div>
      <Illustrative>Illustrative interface with sample rates. Nothing is signed or sent.</Illustrative>
    </div>
  );
}

/* --------------------------------------------------------- Wallet: a transfer */

const states = [
  { name: "Created", text: "Amount and fee agreed" },
  { name: "Signed", text: "Approved by the sender" },
  { name: "Sent", text: "Broadcast to the network" },
  { name: "Confirmed", text: "Final on the chain" },
  { name: "Matched", text: "Linked to invoice 1042" },
];

export function TransferDemo() {
  const [mode, setMode] = useState<"normal" | "delay">("normal");
  const [step, setStep] = useState(1);
  const [retried, setRetried] = useState(false);
  const stuck = mode === "delay" && step === 2 && !retried;
  const done = step >= states.length;

  useEffect(() => {
    if (done) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches && !stuck) {
      setStep(mode === "delay" && !retried ? 2 : states.length);
      return;
    }
    const timer = setTimeout(() => (stuck ? setRetried(true) : setStep(step + 1)), stuck ? 2600 : 1050);
    return () => clearTimeout(timer);
  }, [step, done, stuck, mode, retried]);

  const start = (next: "normal" | "delay") => {
    setMode(next);
    setRetried(false);
    setStep(1);
  };

  const status = done
    ? "Settled and matched. No one had to check by hand."
    : stuck
      ? "The network is busy. Raising the fee and trying again. The customer is told, and the money has not left."
      : retried && step === 2
        ? "Sent again with a higher fee."
        : `${states[Math.max(0, step - 1)].name}. Next: ${states[step].name.toLowerCase()}.`;

  return (
    <div>
      <div className="window">
        <WindowBar title="Transfer of 2,400 USDC">
          <Segmented
            label="Network condition"
            value={mode}
            onChange={start}
            options={[
              { id: "normal", label: "Normal day" },
              { id: "delay", label: "Busy network" },
            ]}
          />
        </WindowBar>
        <ol className="grid p-5 sm:p-8 md:grid-cols-5">
          {states.map((state, index) => {
            const complete = index < step;
            const current = index === step;
            return (
              <li key={state.name} className="relative flex gap-4 pb-6 last:pb-0 md:block md:pb-0 md:pr-4">
                {index < states.length - 1 && (
                  <span className="absolute left-[17px] top-9 h-[calc(100%-2.25rem)] w-0.5 bg-[#DDD9CF] md:left-9 md:top-[17px] md:h-0.5 md:w-[calc(100%-2.25rem)]">
                    <span
                      className={`block h-full w-full origin-top transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] md:origin-left ${
                        index < step - 1 ? "scale-100" : "scale-y-0 md:scale-x-0 md:scale-y-100"
                      } bg-volt`}
                    />
                  </span>
                )}
                <span
                  className={`relative z-10 flex h-9 w-9 flex-none items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                    complete ? "border-volt bg-volt text-white" : current && stuck ? "border-[#B45309] bg-[#FDEBD3]" : "border-[#C9C4B8] bg-paper-bright"
                  }`}
                >
                  {complete ? <Tick /> : current && stuck ? <span className="font-bold text-[#B45309]">!</span> : null}
                </span>
                <span className={`transition-opacity md:mt-4 md:block ${complete || current ? "" : "opacity-50"}`}>
                  <span className="block font-semibold leading-snug">{state.name}</span>
                  <span className="block text-[0.875rem] leading-snug text-ink-500">{state.text}</span>
                </span>
              </li>
            );
          })}
        </ol>
        <div className="flex min-h-[7.25rem] flex-wrap items-center justify-between gap-3 border-t border-[#E3DFD6] bg-[#F3F1EC] px-5 py-4 sm:min-h-[4.5rem] sm:px-8">
          <p className="max-w-[60ch] text-[0.9688rem] leading-snug" aria-live="polite">
            {status}
          </p>
          <button type="button" onClick={() => start(mode)} className={`text-[0.9375rem] font-semibold underline underline-offset-4 ${done ? "" : "invisible"}`}>
            Run again
          </button>
        </div>
      </div>
      <Illustrative>Illustrative interface. Try the busy network to see how a delay is handled.</Illustrative>
    </div>
  );
}

/* ------------------------------------------------- Contracts: code and tests */

const code = [
  "function release() external {",
  "    require(msg.sender == beneficiary, \"Not beneficiary\");",
  "    require(block.timestamp >= cliff, \"Still locked\");",
  "",
  "    uint256 amount = vestedAmount() - released;",
  "    require(amount > 0, \"Nothing to release\");",
  "",
  "    released += amount;",
  "    token.safeTransfer(beneficiary, amount);",
  "",
  "    emit Released(amount);",
  "}",
];

const tests = [
  { name: "Only the beneficiary can withdraw", lines: [1], why: "A stranger calls the function. It must refuse." },
  { name: "Nothing leaves before the unlock date", lines: [2], why: "Called one second early. It must refuse." },
  { name: "Withdrawing twice pays once", lines: [4, 5, 7], why: "The total already paid is subtracted, so a second call finds nothing." },
  { name: "Re-entering during transfer gains nothing", lines: [7, 8], why: "The record is updated before tokens move, so a malicious token cannot repeat the call." },
  { name: "Each payment is recorded", lines: [10], why: "An event is written so anyone can follow the history." },
];

export function ContractDemo() {
  const [active, setActive] = useState(2);
  return (
    <div>
      <div className="window window-dark">
        <div className="grid lg:grid-cols-[1.25fr_1fr]">
          <div className="min-w-0">
            <WindowBar title="Vesting.sol" dark />
            <div className="overflow-x-auto py-4" tabIndex={0} role="region" aria-label="Contract source code">
              <pre className="code min-w-max">
                {code.map((line, index) => {
                  const lit = tests[active].lines.includes(index);
                  return (
                    <span
                      key={index}
                      className={`block border-l-[3px] pl-4 pr-6 transition-colors duration-300 ${lit ? "border-volt-light bg-volt/30 text-white" : "border-transparent text-ink-300"}`}
                    >
                      <span className="num mr-5 inline-block w-5 select-none text-right text-ink-300" aria-hidden="true">
                        {index + 24}
                      </span>
                      {line || " "}
                    </span>
                  );
                })}
              </pre>
            </div>
          </div>
          <div className="border-t border-white/10 lg:border-l lg:border-t-0">
            <WindowBar title="What we test" dark />
            <ul>
              {tests.map((test, index) => (
                <li key={test.name} className="border-b border-white/10 last:border-0">
                  <button
                    type="button"
                    aria-expanded={active === index}
                    onClick={() => setActive(index)}
                    onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
                    className={`w-full px-5 py-3.5 text-left transition-colors ${active === index ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"}`}
                  >
                    <span className="flex gap-3 text-[0.9688rem] font-semibold leading-snug">
                      <Tick className="mt-0.5 h-4 w-4 flex-none text-volt-light" />
                      {test.name}
                    </span>
                    <span className={`grid transition-[grid-template-rows] duration-300 ${active === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <span className="overflow-hidden pl-7 text-[0.875rem] leading-snug text-ink-300">
                        <span className="block pt-1.5">{test.why}</span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Illustrative>Sample contract. Choose a test to see the lines it protects.</Illustrative>
    </div>
  );
}
