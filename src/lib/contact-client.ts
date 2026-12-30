export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
  source: string;
  /** Hidden field. People leave it empty, bots fill it in. */
  website?: string;
  /** Milliseconds between opening the form and sending it. */
  elapsed: number;
};

export type SendResult = { ok: true } | { ok: false; error: string; fields?: Record<string, string> };

export async function sendContact(payload: ContactPayload): Promise<SendResult> {
  return readResult(
    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, page: window.location.pathname }),
      keepalive: true,
    }),
  );
}

export async function readResult(request: Promise<Response>): Promise<SendResult> {
  const fallback = "We could not send this. Email info@bawdicsoft.com or message us on WhatsApp.";
  try {
    const response = await request;
    const body = await response.json().catch(() => null);
    if (response.ok && body?.ok) return { ok: true };
    return { ok: false, error: body?.error || fallback, fields: body?.fields };
  } catch {
    return { ok: false, error: `You seem to be offline. ${fallback}` };
  }
}
