"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { Tick } from "@/components/visuals/parts";

type Shared = { label: string; name: string; error?: string; hint?: string; optional?: boolean };

function Wrapper({ label, error, hint, optional, id, children }: Omit<Shared, "name"> & { id: string; children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.875rem] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

const described = (id: string, error?: string, hint?: string) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined);

export function TextField({ label, name, error, hint, optional, ...rest }: Shared & Omit<ComponentProps<"input">, "name">) {
  const id = useId();
  return (
    <Wrapper {...{ label, error, hint, optional, id }}>
      <input id={id} name={name} aria-invalid={Boolean(error)} aria-describedby={described(id, error, hint)} aria-required={!optional} {...rest} />
    </Wrapper>
  );
}

export function TextArea({ label, name, error, hint, optional, ...rest }: Shared & Omit<ComponentProps<"textarea">, "name">) {
  const id = useId();
  return (
    <Wrapper {...{ label, error, hint, optional, id }}>
      <textarea id={id} name={name} aria-invalid={Boolean(error)} aria-describedby={described(id, error, hint)} aria-required={!optional} {...rest} />
    </Wrapper>
  );
}

export function SelectField({ label, name, error, hint, optional, options, placeholder, ...rest }: Shared & { options: readonly string[]; placeholder: string } & Omit<ComponentProps<"select">, "name">) {
  const id = useId();
  return (
    <Wrapper {...{ label, error, hint, optional, id }}>
      <select id={id} name={name} aria-invalid={Boolean(error)} aria-describedby={described(id, error, hint)} aria-required={!optional} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Wrapper>
  );
}

/** Hidden from people. Only automated form fillers complete it. */
export function Trap() {
  return (
    <div className="hidden" aria-hidden="true">
      <label>
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormAlert({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded border border-[#c42b1c]/40 bg-[#FCEBE8] px-4 py-3 font-medium text-[#8E1D12]">
      {children}
    </p>
  );
}

export function Sent({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="status" className="swap-in flex min-h-[24rem] flex-col justify-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-[4px] bg-volt text-white">
        <Tick className="h-8 w-8" />
      </span>
      <h2 className="type-title mt-7">{title}</h2>
      <div className="mt-4 grid max-w-[34rem] gap-5 text-[1.125rem] text-muted">{children}</div>
    </div>
  );
}

export function focusFirstError(form: HTMLElement | null) {
  requestAnimationFrame(() => form?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
}
