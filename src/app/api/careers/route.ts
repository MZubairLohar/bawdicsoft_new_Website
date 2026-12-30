import { NextResponse } from "next/server";
import { RESUME_EXTENSIONS, RESUME_MAX_BYTES } from "@/content/careers";
import connectDB from "@/lib/db";
import { looksAutomated, tooMany } from "@/lib/server/guard";
import { notifyTeam } from "@/lib/server/mailer";
import { clean, emailError, linkedinError, phoneError, resumeError, type Errors } from "@/lib/validation";
import JobApplication from "@/models/jobApplication";
import Lead from "@/models/lead";

export const runtime = "nodejs";

const types: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

/** Checks the first bytes, so a renamed file is not accepted. */
function matchesType(extension: string, data: Buffer) {
  if (extension === ".pdf") return data.subarray(0, 1024).includes("%PDF-");
  if (extension === ".docx") return data.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  return data.subarray(0, 4).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0]));
}

const fail = (error: string, status: number, fields?: Errors) => NextResponse.json({ ok: false, error, fields }, { status });

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length")) > RESUME_MAX_BYTES + 200_000) {
    return fail("Please check the highlighted fields.", 413, { resume: "Use a file smaller than 4 MB." });
  }
  const form = await request.formData().catch(() => null);
  if (!form) return fail("The form could not be read. Please try again.", 400);

  if (looksAutomated(form.get("website"), form.get("elapsed"))) return NextResponse.json({ ok: true });
  if (tooMany(request, "careers", 5)) return fail("Please wait ten minutes before sending another application.", 429);

  const text = (name: string, max: number) => clean(form.get(name), max);
  const application = {
    name: text("name", 120),
    email: text("email", 200).toLowerCase(),
    phone: text("phone", 40),
    department: text("department", 60),
    role: text("role", 80),
    experience: text("experience", 40),
    linkedin: text("linkedin", 300),
    message: text("message", 3000),
  };
  const upload = form.get("resume");
  const file = upload instanceof File ? upload : null;

  const fields: Errors = {};
  if (!application.name) fields.name = "Enter your name.";
  if (emailError(application.email)) fields.email = emailError(application.email);
  if (phoneError(application.phone, true)) fields.phone = phoneError(application.phone, true);
  if (!application.department) fields.department = "Choose a department.";
  if (!application.experience) fields.experience = "Choose your experience.";
  if (linkedinError(application.linkedin)) fields.linkedin = linkedinError(application.linkedin);
  const fileProblem = resumeError(file, RESUME_EXTENSIONS, RESUME_MAX_BYTES);
  if (fileProblem) fields.resume = fileProblem;

  let data: Buffer | null = null;
  const extension = RESUME_EXTENSIONS.find((item) => file?.name.toLowerCase().endsWith(item)) ?? ".pdf";
  if (file && !fileProblem) {
    data = Buffer.from(await file.arrayBuffer());
    if (!matchesType(extension, data)) fields.resume = "This file does not look like a PDF or Word document.";
  }
  if (Object.keys(fields).length || !file || !data) return fail("Please check the highlighted fields.", 422, fields);

  const filename = file.name.replace(/[^\w .()-]/g, "_").slice(-120);
  const contentType = types[extension];

  const save = async () => {
    await connectDB();
    const record = await JobApplication.create({ ...application, resume: { filename, contentType, size: file.size, data } });
    // A matching lead makes the application visible in the existing CRM.
    await Lead.create({
      name: application.name,
      email: application.email,
      phone: application.phone,
      service: `Careers: ${application.role || application.department}`,
      message: [
        application.message,
        `Department: ${application.department}`,
        `Experience: ${application.experience}`,
        application.linkedin && `LinkedIn: ${application.linkedin}`,
        `Resume: /api/admin/applications/${record._id}/resume`,
      ]
        .filter(Boolean)
        .join("\n"),
      source: "Careers application",
      status: "New",
      pageCapturedFrom: "/careers",
    });
  };

  const [saved, emailed] = await Promise.allSettled([
    save(),
    notifyTeam({
      subject: `Job application from ${application.name}`,
      replyTo: application.email,
      rows: [
        ["Name", application.name],
        ["Email", application.email],
        ["Phone", application.phone],
        ["Role", application.role],
        ["Department", application.department],
        ["Experience", application.experience],
        ["LinkedIn", application.linkedin],
        ["Message", application.message],
      ],
      attachment: { filename, content: data, contentType },
    }),
  ]);

  if (saved.status === "rejected") console.error("[careers] could not save application:", saved.reason?.message);
  if (emailed.status === "rejected") console.error("[careers] could not send email:", emailed.reason?.message);

  const delivered = saved.status === "fulfilled" || (emailed.status === "fulfilled" && emailed.value);
  if (!delivered) return fail("We could not save your application. Please email your resume to info@bawdicsoft.com.", 503);
  return NextResponse.json({ ok: true });
}
