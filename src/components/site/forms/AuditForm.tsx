"use client";

import { useRef, useState, type FormEvent } from "react";
import { emailError, type Errors } from "@/lib/validation";
import { Arrow, BookCallButton } from "../Button";
import { FormAlert, TextField, focusFirstError } from "./parts";

function websiteError(value: string) {
  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    return url.hostname.includes(".") ? "" : "Enter a website such as example.com.";
  } catch {
    return "Enter a website such as example.com.";
  }
}

export default function AuditForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState("");
  const [working, setWorking] = useState(false);
  const [report, setReport] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const website = String(data.get("website") || "").trim();
    const email = String(data.get("email") || "").trim();
    const found: Errors = {};
    if (websiteError(website)) found.website = websiteError(website);
    if (emailError(email)) found.email = emailError(email);
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(form.current);

    setWorking(true);
    setProblem("");
    try {
      const response = await fetch("/api/audit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ website, email }) });
      const body = await response.json();
      if (!response.ok || !body.report) throw new Error();
      setReport(String(body.report).replace(/[*#]/g, "").trim());
    } catch {
      setProblem("The report could not be written just now. Please try again later, or book a call and we will go through it with you.");
    } finally {
      setWorking(false);
    }
  };

  const download = async () => {
    const { default: jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold").setFontSize(20).text("AI readiness audit", 20, 22);
    doc.setFont("helvetica", "normal").setFontSize(11);
    let y = 36;
    for (const line of doc.splitTextToSize(report, 170) as string[]) {
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, 20, y);
      y += 6;
    }
    doc.save("BawdicSoft-AI-audit.pdf");
  };

  if (report) {
    return (
      <div className="swap-in edge on-paper rounded-[4px] bg-paper-bright p-6 sm:p-9">
        <h2 className="type-sub">Your report</h2>
        <div className="mt-5 whitespace-pre-line border-t border-ink-900 pt-5">{report}</div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <button type="button" onClick={download} className="link">
            Download as PDF
          </button>
          <button type="button" onClick={() => setReport("")} className="link">
            Check another website
          </button>
        </div>
        <div className="mt-7">
          <BookCallButton topic="AI audit">Talk through the report</BookCallButton>
        </div>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid content-start gap-5 lg:pt-4">
      <TextField label="Website" name="website" inputMode="url" autoComplete="url" placeholder="example.com" error={errors.website} />
      <TextField label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      {problem && <FormAlert>{problem}</FormAlert>}
      <div>
        <button type="submit" disabled={working} className="btn btn-primary">
          <span>{working ? "Writing your report" : "Write my report"}</span>
          <span className="btn-arrow">
            <Arrow />
          </span>
        </button>
      </div>
      <p className="type-small text-muted">Your email is added to our contact list so we can follow up. You can ask us to remove it at any time.</p>
    </form>
  );
}
