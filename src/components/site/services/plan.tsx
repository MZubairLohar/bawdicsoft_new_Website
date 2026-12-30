"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useState, type ReactNode } from "react";
import { services, type Service } from "@/content/services";
import { IDEA_KEY } from "../idea";

function usePlanState() {
  const router = useRouter();
  const [chosen, setChosen] = useState<string[]>([]);

  const toggle = (slug: string) => setChosen((list) => (list.includes(slug) ? list.filter((item) => item !== slug) : [...list, slug]));

  const plan = chosen.map((slug) => services.find((service) => service.slug === slug) as Service);

  /** Carries the plan into the enquiry form. */
  const send = () => {
    const names = plan.map((service) => service.name);
    const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0];
    try {
      if (list) sessionStorage.setItem(IDEA_KEY, `I am planning a project that needs ${list}. `);
    } catch {
      /* Without storage the visitor simply starts with an empty form. */
    }
    router.push("/contact-us");
  };

  return { chosen, setChosen, toggle, plan, send };
}

const PlanContext = createContext<ReturnType<typeof usePlanState> | null>(null);

/** The services a visitor has added while browsing. */
export function PlanProvider({ children }: { children: ReactNode }) {
  return <PlanContext.Provider value={usePlanState()}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const context = useContext(PlanContext);
  if (!context) throw new Error("usePlan must be used inside PlanProvider");
  return context;
}

export function AddButton({ service, className = "" }: { service: Service; className?: string }) {
  const { chosen, toggle } = usePlan();
  const added = chosen.includes(service.slug);
  return (
    <button
      type="button"
      aria-pressed={added}
      onClick={() => toggle(service.slug)}
      className={`relative z-10 inline-flex min-h-11 flex-none items-center gap-2.5 whitespace-nowrap rounded-[4px] border px-4 font-semibold transition-colors ${
        added ? "border-[var(--fg)] bg-[var(--fg)] text-[color:var(--on-fg)]" : "border-[color-mix(in_srgb,var(--fg)_45%,transparent)] text-fg hover:border-[var(--fg)]"
      } ${className}`}
    >
      <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 transition-transform duration-300 ${added ? "rotate-45" : ""}`} stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <path d="M8 1.5v13M1.5 8h13" />
      </svg>
      {added ? "Remove" : "Add to my project"}
      <span className="sr-only">: {service.name}</span>
    </button>
  );
}
