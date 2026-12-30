"use client";

import { useState } from "react";
import { roles } from "@/content/careers";
import { ROLE_EVENT } from "./forms/ApplicationForm";

export default function Roles() {
  const names = ["All", ...new Set(roles.map((role) => role.department))];
  const [filter, setFilter] = useState("All");
  const shown = roles.filter((role) => filter === "All" || role.department === filter);

  const apply = (title: string) => {
    window.dispatchEvent(new CustomEvent(ROLE_EVENT, { detail: title }));
    document.getElementById("apply")?.scrollIntoView();
  };

  return (
    <div>
      <div role="group" aria-label="Filter by department" className="flex flex-wrap gap-2">
        {names.map((name) => (
          <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className="choice">
            {name}
          </button>
        ))}
      </div>
      <ul className="mt-8 border-t border-ink-900">
        {shown.map((role) => (
          <li key={role.title} className="swap-in border-b border-line">
            <details className="faq group" name="roles">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-x-8 py-5 transition-colors hover:text-volt [&::-webkit-details-marker]:hidden">
                <span className="type-title !text-[clamp(1.375rem,2.3vw,2rem)]">{role.title}</span>
                <span className="flex items-center gap-5 text-muted">
                  <span className="hidden whitespace-nowrap sm:inline">{role.open ? "Open now" : role.department}</span>
                  <svg width="18" height="18" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2" className="flex-none self-center" aria-hidden="true">
                    <path d="M8 2v12M2 8h12" />
                  </svg>
                </span>
              </summary>
              <div className="grid gap-x-12 gap-y-5 pb-8 md:grid-cols-[1fr_1fr_auto]">
                <div>
                  <h3 className="font-semibold">The work</h3>
                  <p className="mt-1 text-muted">{role.work}</p>
                </div>
                <div>
                  <h3 className="font-semibold">What you need</h3>
                  <p className="mt-1 text-muted">{role.requirements}</p>
                </div>
                <div className="self-end">
                  <button type="button" onClick={() => apply(role.title)} className="link">
                    Apply<span className="sr-only"> as {role.title}</span>
                  </button>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
