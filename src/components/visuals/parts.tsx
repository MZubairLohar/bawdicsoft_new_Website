import type { ReactNode } from "react";

/** Title bar shared by every product window. */
export function WindowBar({ title, children, dark = false }: { title: string; children?: ReactNode; dark?: boolean }) {
  return (
    <div className={`flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-4 py-2 sm:px-5 ${dark ? "border-white/10" : "border-[#E3DFD6]"}`}>
      <p className="text-[0.9375rem] font-semibold">{title}</p>
      {children}
    </div>
  );
}

export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  dark = false,
}: {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  dark?: boolean;
}) {
  return (
    <div role="group" aria-label={label} className={`inline-flex rounded p-[3px] ${dark ? "bg-white/10" : "bg-[#E8E5DD]"}`}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={`min-h-9 rounded-[3px] px-3 text-[0.875rem] font-semibold transition-colors ${
            value === option.id
              ? dark
                ? "bg-paper text-ink-900"
                : "bg-white text-ink-900 shadow-sm"
              : dark
                ? "text-ink-300 hover:text-white"
                : "text-ink-500 hover:text-ink-900"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Illustrative({ children = "Illustrative interface" }: { children?: ReactNode }) {
  return <p className="type-small mt-3 text-muted">{children}</p>;
}

export function Tick({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
      <path d="m3 8.5 3.2 3.2L13 4.8" />
    </svg>
  );
}
