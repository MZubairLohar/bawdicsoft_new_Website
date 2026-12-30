"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { clients, stats } from "@/content/company";

function Counter({ value, suffix, plain }: { value: number; suffix: string; plain?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || plain || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1100);
        element.textContent = `${Math.round(value * (1 - Math.pow(1 - progress, 3)))}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, suffix, plain]);

  return (
    <span ref={ref} className="num">
      {value}
      {suffix}
    </span>
  );
}

export default function Clients() {
  return (
    <section data-nav="Our clients" className="on-paper section-tight overflow-hidden bg-paper-deep [--line:#CFCABE]">
      <div className="wrap">
        <div className="grid items-end gap-x-14 gap-y-9 lg:grid-cols-[1fr_1.35fr]">
          <h2 className="type-title">The people behind the projects</h2>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="type-small mt-1.5 text-muted">{stat.label}</dt>
                <dd className="text-[clamp(2.25rem,3.4vw,3.125rem)] font-semibold leading-none tracking-[-0.045em] [font-stretch:110%]">
                  <Counter value={stat.value} suffix={stat.suffix} plain={"plain" in stat} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <ul
          tabIndex={0}
          aria-label="Clients"
          className="no-scrollbar relative -mx-[clamp(1.25rem,4.2vw,3.5rem)] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.25rem,4.2vw,3.5rem)] [scroll-padding-inline:clamp(1.25rem,4.2vw,3.5rem)] xl:mx-0 xl:grid xl:grid-cols-6 xl:overflow-visible xl:px-0"
        >
          {clients.map((client) => (
            <li key={client.name} className="group w-[11.5rem] flex-none snap-start xl:w-auto">
              <div className="relative aspect-square overflow-hidden rounded-[4px] bg-ink-900">
                {client.photo ? (
                  <Image src={client.photo} alt={client.name} fill sizes="220px" className="object-cover grayscale transition-[filter,transform] duration-500 group-focus-within:grayscale-0 group-hover:scale-[1.04] group-hover:grayscale-0" />
                ) : (
                  <span aria-hidden="true" className="flex h-full items-end p-4 text-[3.75rem] font-light leading-[0.8] tracking-[-0.05em] text-volt-light">
                    {client.name
                      .split(" ")
                      .filter((part) => /^[A-Z]/.test(part))
                      .map((part) => part[0])
                      .join("")}
                  </span>
                )}
              </div>
              <p className="mt-3 font-semibold leading-tight">{client.name}</p>
              <p className="type-small text-muted">
                {client.projectHref ? (
                  <Link href={client.projectHref} className="inline-block min-w-6 py-1 underline decoration-volt decoration-2 underline-offset-4 hover:text-volt">
                    {client.project}
                  </Link>
                ) : (
                  client.project
                )}
              </p>
              {client.linkedin && (
                <a href={client.linkedin} target="_blank" rel="noopener noreferrer" className="type-small inline-block py-1 text-muted underline-offset-4 hover:text-volt hover:underline">
                  LinkedIn<span className="sr-only"> profile of {client.name} (opens in a new tab)</span>
                </a>
              )}
              {client.quote && <blockquote className="type-small mt-2">“{client.quote}”</blockquote>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
