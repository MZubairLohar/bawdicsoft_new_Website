"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { RESUME_EXTENSIONS, RESUME_MAX_BYTES, departments, experienceLevels, roles } from "@/content/careers";
import { readResult } from "@/lib/contact-client";
import { emailError, linkedinError, phoneError, resumeError, type Errors } from "@/lib/validation";
import { Arrow } from "../Button";
import { FormAlert, SelectField, Sent, TextArea, TextField, Trap, focusFirstError } from "./parts";

export const ROLE_EVENT = "bawdic:role";

export default function ApplicationForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [problem, setProblem] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [sentTo, setSentTo] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const openedAt = useRef(0);

  /* "Apply" on a role above fills in the role and department here. */
  useEffect(() => {
    openedAt.current = Date.now();
    const choose = (event: Event) => {
      const title = (event as CustomEvent<string>).detail;
      setRole(title);
      setDepartment(roles.find((item) => item.title === title)?.department ?? "");
    };
    window.addEventListener(ROLE_EVENT, choose);
    return () => window.removeEventListener(ROLE_EVENT, choose);
  }, []);

  const clear = (name: string) => errors[name] && setErrors(({ [name]: _, ...rest }) => rest);

  const pick = (next: File | null) => {
    setFile(next);
    const error = next ? resumeError(next, RESUME_EXTENSIONS, RESUME_MAX_BYTES) : "";
    setErrors(({ resume: _, ...rest }) => (error ? { ...rest, resume: error } : rest));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    const get = (name: string) => String(data.get(name) || "").trim();

    const found: Errors = {};
    if (!get("name")) found.name = "Enter your name.";
    if (emailError(get("email"))) found.email = emailError(get("email"));
    if (phoneError(get("phone"), true)) found.phone = phoneError(get("phone"), true);
    if (!get("department")) found.department = "Choose a department.";
    if (!get("experience")) found.experience = "Choose your experience.";
    if (linkedinError(get("linkedin"))) found.linkedin = linkedinError(get("linkedin"));
    const fileError = resumeError(file, RESUME_EXTENSIONS, RESUME_MAX_BYTES);
    if (fileError) found.resume = fileError;
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(form.current);

    data.set("resume", file!);
    data.set("elapsed", String(Date.now() - openedAt.current));
    setStatus("sending");
    setProblem("");
    const result = await readResult(fetch("/api/careers", { method: "POST", body: data }));
    if (result.ok) {
      setSentTo(get("email"));
      return setStatus("sent");
    }
    setStatus("idle");
    setProblem(result.error);
    if (result.fields) {
      setErrors(result.fields);
      focusFirstError(form.current);
    }
  };

  if (status === "sent") {
    return (
      <Sent title="Application received.">
        <p>Thank you. The team reads each one. If there is a match, we will write to {sentTo}.</p>
      </Sent>
    );
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-5" onChange={(event) => clear((event.target as unknown as HTMLInputElement).name)}>
      <TextField label="Full name" name="name" autoComplete="name" maxLength={120} error={errors.name} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Email" name="email" type="email" autoComplete="email" maxLength={200} error={errors.email} />
        <TextField label="Phone" name="phone" type="tel" autoComplete="tel" maxLength={40} error={errors.phone} />
        <SelectField label="Role" name="role" optional placeholder="General application" options={roles.map((item) => item.title)} value={role} onChange={(event) => setRole(event.target.value)} />
        <SelectField label="Department" name="department" placeholder="Choose one" options={departments} value={department} onChange={(event) => setDepartment(event.target.value)} error={errors.department} />
        <SelectField label="Experience" name="experience" placeholder="Choose one" options={experienceLevels} error={errors.experience} />
        <TextField label="LinkedIn" name="linkedin" type="url" inputMode="url" optional maxLength={300} error={errors.linkedin} />
      </div>

      <div className="field">
        <label htmlFor="resume">Resume</label>
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            pick(event.dataTransfer.files[0] ?? null);
          }}
          className={`relative flex min-h-[5.5rem] items-center justify-between gap-4 rounded border border-dashed px-5 py-4 transition-colors focus-within:border-accent focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent ${
            dragging ? "border-accent bg-[#DCE6FF]" : errors.resume ? "border-[#c42b1c]" : "border-[#AEAAA0] hover:border-fg"
          }`}
        >
          <span className="min-w-0">
            <span className="block truncate font-semibold">{file ? file.name : "Choose a file, or drop it here"}</span>
            <span className="type-small block text-muted">{file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : "PDF or Word, up to 4 MB"}</span>
          </span>
          <span className="link relative z-10 flex-none">
            {file ? (
              <button
                type="button"
                onClick={() => {
                  pick(null);
                  if (picker.current) picker.current.value = "";
                }}
              >
                Remove
              </button>
            ) : (
              <span aria-hidden="true" className="pointer-events-none">
                Browse
              </span>
            )}
          </span>
          <input
            ref={picker}
            id="resume"
            type="file"
            accept={RESUME_EXTENSIONS.join(",")}
            onChange={(event) => pick(event.target.files?.[0] ?? null)}
            aria-invalid={Boolean(errors.resume)}
            aria-describedby={errors.resume ? "resume-error" : undefined}
            aria-required
            className="absolute inset-0 cursor-pointer opacity-0"
          />
        </div>
        {errors.resume && (
          <p id="resume-error" className="field-error">
            {errors.resume}
          </p>
        )}
      </div>

      <TextArea label="Something you are proud of building" name="message" optional maxLength={3000} rows={4} />
      <Trap />
      {problem && <FormAlert>{problem}</FormAlert>}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary">
          <span>{status === "sending" ? "Sending" : "Send application"}</span>
          <span className="btn-arrow">
            <Arrow />
          </span>
        </button>
        <p className="type-small max-w-[22rem] text-muted">We use these details only to consider your application.</p>
      </div>
    </form>
  );
}
