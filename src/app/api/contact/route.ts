import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { looksAutomated, tooMany } from "@/lib/server/guard";
import { notifyTeam } from "@/lib/server/mailer";
import { clean, emailError, phoneError, type Errors } from "@/lib/validation";
import Lead from "@/models/lead";

export const runtime = "nodejs";

const fail = (error: string, status: number, fields?: Errors) => NextResponse.json({ ok: false, error, fields }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("The form could not be read. Please try again.", 400);

  // Bots receive a normal answer, so they learn nothing.
  if (looksAutomated(body.website, body.elapsed)) return NextResponse.json({ ok: true });
  if (tooMany(request, "contact", 8)) return fail("That is a lot of messages. Please wait ten minutes, or message us on WhatsApp.", 429);

  const lead = {
    name: clean(body.name, 120),
    email: clean(body.email, 200).toLowerCase(),
    phone: clean(body.phone, 40),
    company: clean(body.company, 160),
    service: clean(body.service, 120),
    budget: clean(body.budget, 60),
    message: clean(body.message, 5000),
    source: clean(body.source, 80) || "Contact form",
    page: clean(body.page, 200),
  };

  const fields: Errors = {};
  if (!lead.name) fields.name = "Enter your name.";
  if (emailError(lead.email)) fields.email = emailError(lead.email);
  if (phoneError(lead.phone)) fields.phone = phoneError(lead.phone);
  if (!lead.message) fields.message = "Tell us a little about the project.";
  if (Object.keys(fields).length) return fail("Please check the highlighted fields.", 422, fields);

  // The CRM shows one message field, so company and budget are added to it.
  const details = [lead.company && `Company: ${lead.company}`, lead.budget && `Budget: ${lead.budget}`].filter(Boolean).join("\n");

  const [saved, emailed] = await Promise.allSettled([
    connectDB().then(() =>
      Lead.create({
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        service: lead.service,
        message: [lead.message, details].filter(Boolean).join("\n\n"),
        source: lead.source,
        status: "New",
        pageCapturedFrom: lead.page || null,
      }),
    ),
    notifyTeam({
      subject: `New enquiry from ${lead.name}`,
      replyTo: lead.email,
      rows: [
        ["Name", lead.name],
        ["Email", lead.email],
        ["Phone", lead.phone],
        ["Company", lead.company],
        ["Interested in", lead.service],
        ["Budget", lead.budget],
        ["Message", lead.message],
        ["Source", lead.source],
        ["Page", lead.page],
      ],
    }),
  ]);

  if (saved.status === "rejected") console.error("[contact] could not save lead:", saved.reason?.message);
  if (emailed.status === "rejected") console.error("[contact] could not send email:", emailed.reason?.message);

  // Success is reported only when the message reached someone.
  const delivered = saved.status === "fulfilled" || (emailed.status === "fulfilled" && emailed.value);
  if (!delivered) return fail("We could not save your message. Please email info@bawdicsoft.com or message us on WhatsApp.", 503);
  return NextResponse.json({ ok: true });
}
