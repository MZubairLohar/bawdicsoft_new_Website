"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ServiceGlyph } from "@/components/visuals/iso";
import { company } from "@/content/company";
import { sendContact } from "@/lib/contact-client";
import { matchKind } from "@/lib/matchServices";
import { emailError, phoneError, type Errors } from "@/lib/validation";
import { Arrow, BookCallButton } from "../Button";
import { IDEA_KEY } from "../idea";
import { FormAlert, Sent, TextArea, TextField, Trap, focusFirstError } from "./parts";

const kinds = [
  { name: "AI or automation", glyph: "agents" },
  { name: "Blockchain or Web3", glyph: "token" },
  { name: "SaaS or MVP", glyph: "mvp" },
  { name: "Web application", glyph: "web" },
  { name: "Mobile app", glyph: "mobile" },
  { name: "Not sure yet", glyph: "custom" },
];

const budgets = ["Under $5,000", "$5,000 to $15,000", "$15,000 to $50,000", "Over $50,000", "Not decided"];
const steps = ["The project", "The idea", "You"];

const empty = { kind: "", budget: "", message: "", firstName: "", lastName: "", email: "", phone: "", company: "" };
type Values = typeof empty;

export default function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [problem, setProblem] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
    try {
      const idea = sessionStorage.getItem(IDEA_KEY);
      if (idea) {
        setValues((current) => ({ ...current, message: idea, kind: matchKind(idea) }));
        sessionStorage.removeItem(IDEA_KEY);
      }
    } catch {
      /* Nothing was carried over. */
    }
  }, []);

  const set = (key: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors(({ [key]: _, ...rest }) => rest);
  };

  const bind = (key: keyof Values) => ({
    name: key,
    value: values[key],
    error: errors[key],
    onChange: (event: { target: { value: string } }) => set(key, event.target.value),
  });

  const check = (index: number): Errors => {
    const found: Errors = {};
    if (index === 0 && !values.kind) found.kind = "Choose the closest match. “Not sure yet” is fine.";
    if (index === 1 && values.message.trim().length < 10) found.message = "Tell us a little more. One or two sentences is enough.";
    if (index === 2) {
      if (!values.firstName.trim()) found.firstName = "Enter your first name.";
      if (!values.lastName.trim()) found.lastName = "Enter your last name.";
      if (emailError(values.email.trim())) found.email = emailError(values.email.trim());
      if (phoneError(values.phone.trim())) found.phone = phoneError(values.phone.trim());
    }
    return found;
  };

  const go = (next: number) => {
    setStep(next);
    setErrors({});
    setProblem("");
    requestAnimationFrame(() => heading.current?.focus());
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const found = check(step);
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(form.current);
    if (step < steps.length - 1) return go(step + 1);

    const trap = String(new FormData(event.currentTarget).get("website") || "");
    setStatus("sending");
    setProblem("");
    const result = await sendContact({
      name: `${values.firstName.trim()} ${values.lastName.trim()}`,
      email: values.email.trim(),
      phone: values.phone.trim(),
      company: values.company.trim(),
      service: values.kind,
      budget: values.budget,
      message: values.message.trim(),
      source: "Contact form",
      website: trap,
      elapsed: Date.now() - openedAt.current,
    });

    if (result.ok) return setStatus("sent");
    setStatus("idle");
    setProblem(result.error);
    if (result.fields) {
      setErrors(result.fields);
      focusFirstError(form.current);
    }
  };

  if (status === "sent") {
    return (
      <Sent title={`Thank you, ${values.firstName.trim()}.`}>
        <p>Your enquiry has reached us. {company.responseTime}</p>
        <p>Want to move faster? Pick a time now and we will come prepared.</p>
        <div>
          <BookCallButton topic="After enquiry" />
        </div>
      </Sent>
    );
  }

  return (
    <form ref={form} onSubmit={submit} noValidate>
      <ol className="flex gap-2" aria-label="Progress">
        {steps.map((name, index) => (
          <li key={name} className="flex-1" aria-current={index === step ? "step" : undefined}>
            <span className={`block h-[5px] origin-left transition-colors duration-300 ${index <= step ? "bg-volt" : "bg-line"}`} />
            <span className={`mt-2.5 block text-[0.9375rem] ${index === step ? "font-semibold" : "text-muted"}`}>
              {index < step ? (
                <button type="button" onClick={() => go(index)} className="underline-offset-4 hover:text-fg hover:underline">
                  {name}
                </button>
              ) : (
                name
              )}
            </span>
          </li>
        ))}
      </ol>

      <div key={step} className="swap-in mt-10 min-h-[22rem]">
        {step === 0 && (
          <fieldset aria-describedby={errors.kind ? "kind-error" : undefined}>
            <legend>
              <h2 ref={heading} tabIndex={-1} className="type-sub !text-[1.625rem] outline-none">
                What would you like to build?
              </h2>
            </legend>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {kinds.map((kind) => {
                const chosen = values.kind === kind.name;
                return (
                  <label
                    key={kind.name}
                    className={`flex cursor-pointer items-center gap-4 rounded border p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-volt ${
                      chosen ? "border-volt bg-volt text-white" : "border-[#AEAAA0] bg-surface hover:border-fg"
                    }`}
                  >
                    <input type="radio" name="kind" value={kind.name} checked={chosen} onChange={() => set("kind", kind.name)} className="sr-only" aria-invalid={Boolean(errors.kind)} />
                    <ServiceGlyph slug={kind.glyph} className={`h-10 w-10 flex-none ${chosen ? "text-white" : "text-volt"}`} />
                    <span className="font-semibold">{kind.name}</span>
                  </label>
                );
              })}
            </div>
            {errors.kind && (
              <p id="kind-error" className="field-error field">
                {errors.kind}
              </p>
            )}
          </fieldset>
        )}

        {step === 1 && (
          <div className="grid gap-8">
            <h2 ref={heading} tabIndex={-1} className="type-sub !text-[1.625rem] outline-none">
              Tell us about the idea
            </h2>
            <TextArea
              label="What should it do, and for whom?"
              hint="Plain words are best. A rough idea is enough to start."
              maxLength={5000}
              rows={6}
              {...bind("message")}
            />
            <fieldset className="field">
              <legend>
                Rough budget in US dollars <span className="font-normal text-muted">(optional)</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {budgets.map((budget) => (
                  <label key={budget} className="choice bg-surface">
                    <input type="radio" name="budget" value={budget} checked={values.budget === budget} onChange={() => set("budget", budget)} className="sr-only" />
                    {budget}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5">
            <h2 ref={heading} tabIndex={-1} className="type-sub !text-[1.625rem] outline-none">
              Who should we reply to?
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="First name" autoComplete="given-name" maxLength={60} {...bind("firstName")} />
              <TextField label="Last name" autoComplete="family-name" maxLength={60} {...bind("lastName")} />
              <TextField label="Email" type="email" autoComplete="email" maxLength={200} {...bind("email")} />
              <TextField label="Phone" optional type="tel" autoComplete="tel" maxLength={40} hint="Include your country code." {...bind("phone")} />
            </div>
            <TextField label="Company" autoComplete="organization" maxLength={160} optional {...bind("company")} />
          </div>
        )}
      </div>

      <Trap />
      {problem && (
        <div className="mt-6">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-6">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary">
          <span>{status === "sending" ? "Sending" : step === steps.length - 1 ? "Send enquiry" : "Continue"}</span>
          <span className="btn-arrow">
            <Arrow />
          </span>
        </button>
        {step > 0 && (
          <button type="button" onClick={() => go(step - 1)} className="link">
            Back
          </button>
        )}
        <p className="type-small ml-auto text-muted">Covered by our confidentiality practice. No spam.</p>
      </div>
    </form>
  );
}
