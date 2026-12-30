"use client";

import { useMemo, useState } from "react";
import { Illustrative, Segmented, Tick, WindowBar } from "./parts";

/* ---------------------------------------------------------- MVP: cut the scope */

const features = [
  { id: "signin", name: "Sign-in", core: true },
  { id: "main", name: "The main feature", core: true },
  { id: "billing", name: "Billing", core: true },
  { id: "admin", name: "Admin view", core: true },
  { id: "app", name: "Mobile app" },
  { id: "team", name: "Team accounts" },
  { id: "dark", name: "Dark mode" },
  { id: "api", name: "Public API" },
  { id: "lang", name: "Six languages" },
  { id: "ai", name: "AI suggestions" },
];

export function ScopeDemo() {
  const [now, setNow] = useState(() => new Set(features.map((feature) => feature.id)));
  const extras = features.filter((feature) => now.has(feature.id) && !feature.core).length;
  const missing = features.some((feature) => feature.core && !now.has(feature.id));

  const toggle = (id: string) => {
    const next = new Set(now);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setNow(next);
  };

  const verdict = missing
    ? "Something essential is missing. People could not sign up, use it and pay."
    : extras === 0
      ? "This is an MVP. It can be sold, and it can be learned from."
      : extras <= 2
        ? "Close. Would anyone refuse to buy without the last extras?"
        : "Too much to learn from at once. Move the extras to later.";

  return (
    <div>
      <div className="window">
        <WindowBar title="Release plan">
          <button
            type="button"
            onClick={() => setNow(new Set(features.filter((feature) => feature.core || extras === 0).map((feature) => feature.id)))}
            className="min-h-9 rounded bg-ink-900 px-3.5 text-[0.875rem] font-semibold text-white transition-colors hover:bg-volt"
          >
            {extras ? "Cut to the essentials" : "Start again"}
          </button>
        </WindowBar>
        <div className="grid grid-cols-2">
          {[
            { title: "First release", items: features.filter((feature) => now.has(feature.id)), first: true },
            { title: "Later", items: features.filter((feature) => !now.has(feature.id)), first: false },
          ].map((column) => (
            <div key={column.title} className={`min-h-[25.5rem] p-3 sm:p-5 ${column.first ? "" : "border-l border-[#E3DFD6] bg-[#F3F1EC]"}`}>
              <p className="flex justify-between text-[0.9375rem] font-semibold">
                {column.title} <span className="num text-ink-500">{column.items.length}</span>
              </p>
              <ul className="mt-3 grid gap-1.5">
                {column.items.map((feature) => (
                  <li key={feature.id} className="swap-in">
                    <button
                      type="button"
                      onClick={() => toggle(feature.id)}
                      aria-label={`${feature.name}. Move to ${column.first ? "later" : "first release"}`}
                      className={`flex min-h-9 w-full items-center justify-between gap-2 rounded px-2.5 text-left text-[0.9375rem] font-medium leading-tight transition-colors sm:px-3 ${
                        column.first ? (feature.core ? "bg-volt text-white hover:bg-volt-deep" : "bg-[#E8E5DD] hover:bg-[#DDD9CF]") : "border border-dashed border-[#AEAAA0] hover:border-ink-900"
                      }`}
                    >
                      {feature.name}
                      <span aria-hidden="true" className="opacity-60">
                        {column.first ? "→" : "←"}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="flex min-h-[4.5rem] items-center border-t border-[#E3DFD6] px-5 py-3.5 font-medium leading-snug" aria-live="polite">
          {verdict}
        </p>
      </div>
      <Illustrative>Tap a feature to move it.</Illustrative>
    </div>
  );
}

/* -------------------------------------------------- Web: one app, every width */

const orders = [
  { id: "2091", who: "Harbour Café", what: "Weekly produce", when: "Today", state: "Packed" },
  { id: "2092", who: "Studio Nine", what: "Office kitchen", when: "Today", state: "Out for delivery" },
  { id: "2093", who: "Bell & Sons", what: "Event order", when: "Tomorrow", state: "Confirmed" },
  { id: "2094", who: "The Orchard School", what: "Term contract", when: "Monday", state: "Confirmed" },
];

export function ResponsiveDemo() {
  const [width, setWidth] = useState(100);
  const [selected, setSelected] = useState("2092");
  const order = orders.find((item) => item.id === selected)!;
  return (
    <div>
      {/* A phone is already the narrowest layout, so there is nothing to drag. */}
      <div className="mb-5 hidden flex-wrap items-center gap-x-6 gap-y-2 sm:flex">
        <label htmlFor="demo-width" className="text-[0.9688rem] font-semibold">
          Drag to resize the application
        </label>
        <input id="demo-width" type="range" min={34} max={100} value={width} onChange={(event) => setWidth(Number(event.target.value))} className="h-8 min-w-[12rem] flex-1 cursor-pointer accent-[var(--accent)] sm:max-w-md" />
      </div>
      <div className="window @container mx-auto min-w-[min(100%,20rem)]" style={{ width: `${width}%` }}>
        <WindowBar title="Orders">
          <span className="hidden text-[0.875rem] text-ink-500 @lg:block">Northside Wholesale</span>
        </WindowBar>
        <div className="grid min-h-[24rem] @2xl:grid-cols-[11rem_1fr] @5xl:grid-cols-[11rem_1fr_17rem]">
          <ul className="hidden border-r border-[#E3DFD6] bg-[#F3F1EC] p-3 text-[0.9375rem] @2xl:block">
            {["Orders", "Customers", "Stock", "Routes", "Reports"].map((item, index) => (
              <li key={item} className={`rounded px-3 py-2 ${index ? "text-ink-500" : "bg-white font-semibold"}`}>
                {item}
              </li>
            ))}
          </ul>
          <ul className="p-3 @2xl:p-4">
            {orders.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={selected === item.id}
                  onClick={() => setSelected(item.id)}
                  className={`grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-0.5 rounded px-3 py-3.5 text-left transition-colors @xl:grid-cols-[3.5rem_1.1fr_1fr_8rem] ${
                    selected === item.id ? "bg-[#DCE6FF]" : "hover:bg-[#F3F1EC]"
                  }`}
                >
                  <span className="num hidden text-[0.875rem] text-ink-500 @xl:block">{item.id}</span>
                  <span className="font-semibold leading-snug">{item.who}</span>
                  <span className="order-3 text-[0.9375rem] text-ink-500 @xl:order-none">{item.what}</span>
                  <span className="justify-self-end text-[0.875rem] font-medium">{item.state}</span>
                </button>
              </li>
            ))}
          </ul>
          <div key={selected} className="swap-in hidden border-l border-[#E3DFD6] p-5 @5xl:block">
            <p className="num text-[0.875rem] text-ink-500">Order {order.id}</p>
            <p className="mt-1 text-[1.25rem] font-semibold leading-tight">{order.who}</p>
            <dl className="mt-5 grid gap-3 text-[0.9375rem]">
              <div>
                <dt className="text-ink-500">Contents</dt>
                <dd className="font-medium">{order.what}</dd>
              </div>
              <div>
                <dt className="text-ink-500">Delivery</dt>
                <dd className="font-medium">{order.when}</dd>
              </div>
              <div>
                <dt className="text-ink-500">Status</dt>
                <dd className="font-medium">{order.state}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
      <Illustrative>Illustrative interface. The layout changes with the space it has, not just the screen.</Illustrative>
    </div>
  );
}

/* ------------------------------------------------- Mobile: two phones, one app */

const jobs = ["Photograph the meter", "Replace the filter", "Check the pressure", "Customer signature"];

export function PhonesDemo() {
  const [done, setDone] = useState(() => new Set([0]));
  const [online, setOnline] = useState(true);
  const [waiting, setWaiting] = useState(0);

  const toggle = (index: number) => {
    const next = new Set(done);
    if (next.has(index)) next.delete(index);
    else next.add(index);
    setDone(next);
    if (!online) setWaiting(waiting + 1);
  };

  const switchSignal = () => {
    setOnline(!online);
    setWaiting(0);
  };

  const phone = (platform: "iOS" | "Android") => {
    const ios = platform === "iOS";
    return (
      <div
        className={`w-full max-w-[16.5rem] border-[7px] border-ink-900 bg-paper-bright text-ink-900 shadow-[0_30px_60px_-24px_rgba(8,12,20,.5)] ${
          ios ? "rounded-[34px]" : "mt-10 rounded-[24px] sm:mt-16"
        }`}
      >
        <div className="flex items-center justify-center pb-1 pt-2.5" aria-hidden="true">
          <span className={`bg-ink-900 ${ios ? "h-[18px] w-20 rounded-full" : "h-2.5 w-2.5 rounded-full"}`} />
        </div>
        <div className="px-3.5 pb-4 pt-2 sm:px-4">
          <p className={`font-semibold leading-tight ${ios ? "text-[1.25rem]" : "text-[1.125rem]"}`}>Boiler service</p>
          <p className="text-[0.8125rem] text-ink-500">14 Mill Lane</p>
          <ul className="mt-3 grid gap-1.5">
            {jobs.map((job, index) => {
              const checked = done.has(index);
              return (
                <li key={job}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggle(index)}
                    className={`flex min-h-12 w-full items-center gap-2.5 px-2.5 text-left text-[0.875rem] font-medium leading-tight transition-colors ${ios ? "rounded-[12px]" : "rounded"} ${checked ? "bg-[#DCE6FF]" : "bg-[#EFECE5]"}`}
                  >
                    <span className={`flex h-5 w-5 flex-none items-center justify-center border-2 transition-colors ${ios ? "rounded-full" : "rounded-[3px]"} ${checked ? "border-volt bg-volt text-white" : "border-[#AEAAA0]"}`}>
                      {checked && <Tick className="h-3 w-3" />}
                    </span>
                    {job}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className={`mt-3 min-h-[2.25rem] rounded px-2.5 py-2 text-[0.8125rem] font-medium leading-tight ${online ? "bg-[#EFECE5] text-ink-500" : "bg-[#FDEBD3] text-[#7A3E06]"}`}>
            {online ? "Everything is saved" : waiting ? `No signal. ${waiting} waiting to send` : "No signal. Keep working"}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="flex justify-center gap-3 sm:gap-7">
        {phone("iOS")}
        {phone("Android")}
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center">
        <button type="button" role="switch" aria-checked={!online} onClick={switchSignal} className="choice bg-surface">
          {online ? "Lose the signal" : "Reconnect and send"}
        </button>
        <p className="type-small text-muted">Tick a job on one phone. The other follows.</p>
      </div>
    </div>
  );
}

/* ----------------------------------------------------- Dashboard: role views */

type Role = "owner" | "operations" | "viewer";
const weeks = [
  { label: "W1", online: 42, store: 31 },
  { label: "W2", online: 48, store: 29 },
  { label: "W3", online: 45, store: 34 },
  { label: "W4", online: 57, store: 33 },
  { label: "W5", online: 61, store: 30 },
  { label: "W6", online: 66, store: 37 },
  { label: "W7", online: 63, store: 41 },
  { label: "W8", online: 74, store: 39 },
];
const exceptions = [
  { id: "4471", issue: "Payment failed twice", owner: "Billing" },
  { id: "4468", issue: "Address could not be verified", owner: "Delivery" },
  { id: "4460", issue: "Refund above limit", owner: "Approval" },
];

export function DashboardDemo({ dark = false }: { dark?: boolean }) {
  const [role, setRole] = useState<Role>("owner");
  const [channel, setChannel] = useState<"all" | "online" | "store">("all");
  const [week, setWeek] = useState(7);
  const [resolved, setResolved] = useState<string[]>([]);

  const values = useMemo(
    () => weeks.map((item) => (channel === "all" ? item.online + item.store : item[channel])),
    [channel],
  );
  const max = Math.max(...values) * 1.12;
  const change = week ? Math.round(((values[week] - values[week - 1]) / values[week - 1]) * 100) : 0;
  const open = exceptions.filter((item) => !resolved.includes(item.id));
  const rule = dark ? "border-white/10" : "border-[#E3DFD6]";
  const soft = dark ? "text-ink-300" : "text-ink-500";

  return (
    <div>
      <div className={`window ${dark ? "window-dark" : ""}`}>
        <WindowBar title="Orders" dark={dark}>
          <Segmented
            label="View as"
            dark={dark}
            value={role}
            onChange={setRole}
            options={[
              { id: "owner", label: "Owner" },
              { id: "operations", label: "Operations" },
              { id: "viewer", label: "Viewer" },
            ]}
          />
        </WindowBar>
        <div className="grid md:grid-cols-[1.35fr_1fr]">
          <div className={`p-5 sm:p-6 md:border-r ${rule}`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div aria-live="polite">
                <p className={`text-[0.9375rem] ${soft}`}>Orders in week {week + 1}</p>
                <p className="num text-[2.5rem] font-semibold leading-none tracking-[-0.03em]">{values[week]}</p>
                <p className={`num mt-1.5 text-[0.875rem] ${soft}`}>{week ? `${change >= 0 ? "Up" : "Down"} ${Math.abs(change)}% on the week before` : "First week"}</p>
              </div>
              <Segmented
                label="Sales channel"
                dark={dark}
                value={channel}
                onChange={setChannel}
                options={[
                  { id: "all", label: "All" },
                  { id: "online", label: "Online" },
                  { id: "store", label: "Store" },
                ]}
              />
            </div>
            <div className="mt-6 flex h-44 items-end gap-1.5 sm:gap-2.5">
              {values.map((value, index) => (
                <button
                  key={weeks[index].label}
                  type="button"
                  aria-pressed={week === index}
                  aria-label={`${weeks[index].label}, ${value} orders`}
                  onClick={() => setWeek(index)}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setWeek(index)}
                  className="group flex h-full flex-1 flex-col justify-end"
                >
                  <span
                    className={`block w-full rounded-t-[3px] transition-[height,background-color] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${week === index ? "bg-volt" : dark ? "bg-ink-600 group-hover:bg-ink-500" : "bg-[#CBD6F5] group-hover:bg-[#A9BDF3]"}`}
                    style={{ height: `${(value / max) * 100}%` }}
                  />
                  <span className={`num pt-2 text-center text-[0.8125rem] ${week === index ? "font-semibold" : soft}`}>{weeks[index].label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className={`flex min-h-[19rem] flex-col border-t p-5 sm:p-6 md:border-t-0 ${rule}`}>
            {role === "viewer" ? (
              <div className="swap-in my-auto">
                <p className="font-semibold">Viewers see totals only</p>
                <p className={`mt-1 text-[0.9375rem] ${soft}`}>Customer details and actions are hidden for this role.</p>
              </div>
            ) : (
              <div key={role} className="swap-in flex flex-1 flex-col">
                <p className="flex justify-between font-semibold">
                  Needs attention <span className="num">{open.length}</span>
                </p>
                <ul className={`mt-2 divide-y ${dark ? "divide-white/10" : "divide-[#E3DFD6]"}`}>
                  {open.map((item) => {
                    const limited = role === "operations" && item.owner === "Approval";
                    return (
                      <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                        <span className="text-[0.9375rem] leading-snug">
                          <span className="block font-medium">{item.issue}</span>
                          <span className={`num text-[0.875rem] ${soft}`}>Order {item.id}</span>
                        </span>
                        {limited ? (
                          <span className={`text-right text-[0.875rem] ${soft}`}>Owner only</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setResolved([...resolved, item.id])}
                            className={`min-h-9 rounded border px-3 text-[0.875rem] font-semibold transition-colors ${dark ? "border-white/25 hover:bg-white hover:text-ink-900" : "border-[#AEAAA0] hover:bg-ink-900 hover:text-white"}`}
                          >
                            Resolve<span className="sr-only"> order {item.id}</span>
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
                {!open.length && (
                  <div className="swap-in my-auto">
                    <p className="font-semibold">All clear</p>
                    <button type="button" onClick={() => setResolved([])} className={`mt-1 text-[0.9375rem] underline underline-offset-4 ${soft}`}>
                      Bring them back
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <Illustrative>Illustrative interface with sample data. Change the role to see what each person can do.</Illustrative>
    </div>
  );
}
