import "server-only";
import nodemailer from "nodemailer";

type Row = [label: string, value: string | undefined];

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);

const oneLine = (text: string) => text.replace(/[\r\n]+/g, " ").slice(0, 160);

/** Emails the team using the Gmail account already used for leads. Returns false when it is not configured. */
export async function notifyTeam({
  subject,
  rows,
  replyTo,
  attachment,
}: {
  subject: string;
  rows: Row[];
  replyTo: string;
  attachment?: { filename: string; content: Buffer; contentType: string };
}) {
  const { EMAIL_USER, EMAIL_PASS, SALES_EMAIL } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) return false;

  const filled = rows.filter((row): row is [string, string] => Boolean(row[1]));
  await nodemailer.createTransport({ service: "gmail", auth: { user: EMAIL_USER, pass: EMAIL_PASS } }).sendMail({
    from: `"BawdicSoft website" <${EMAIL_USER}>`,
    to: SALES_EMAIL || EMAIL_USER,
    replyTo,
    subject: oneLine(subject),
    text: filled.map(([label, value]) => `${label}: ${value}`).join("\n"),
    html: `<table cellpadding="8" style="border-collapse:collapse;font:15px/1.5 Arial,sans-serif">${filled
      .map(
        ([label, value]) =>
          `<tr><td style="border-bottom:1px solid #ddd;color:#555;vertical-align:top">${escape(label)}</td><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escape(value)}</td></tr>`,
      )
      .join("")}</table>`,
    attachments: attachment ? [attachment] : undefined,
  });
  return true;
}
