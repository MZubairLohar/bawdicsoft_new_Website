/* Shared by the forms and the API, so both apply the same rules. */

export type Errors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "";

export function emailError(value: string) {
  if (!value) return "Enter your email address.";
  if (!EMAIL.test(value) || value.length > 200) return "Enter an email address like name@company.com.";
  return "";
}

/** Phone numbers vary by country. Only the obviously wrong ones are refused. */
export function phoneError(value: string, required = false) {
  if (!value) return required ? "Enter your phone number." : "";
  const digits = value.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15 || /[^\d\s()+.\-/extEXT]/.test(value)) return "Enter a phone number with its country code.";
  return "";
}

export function linkedinError(value: string) {
  if (!value) return "";
  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    if (/(^|\.)linkedin\.com$/.test(url.hostname)) return "";
  } catch {
    /* handled below */
  }
  return "Enter a LinkedIn address, or leave this empty.";
}

export function resumeError(file: { name: string; size: number } | null, extensions: readonly string[], maxBytes: number) {
  if (!file || !file.size) return "Attach your resume.";
  if (!extensions.some((extension) => file.name.toLowerCase().endsWith(extension))) return "Use a PDF or Word document.";
  if (file.size > maxBytes) return `Use a file smaller than ${Math.round(maxBytes / 1024 / 1024)} MB.`;
  return "";
}
