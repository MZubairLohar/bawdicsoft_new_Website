"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { disciplines } from "@/content/services";
import { company } from "@/content/company";
import { sendContact } from "@/lib/contact-client";

const BookingContext = createContext<{ openBooking: (topic?: string) => void } | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used inside BookingProvider");
  return context;
}

function calendarUrl(name: string, email: string) {
  const url = new URL(company.bookingUrl);
  url.searchParams.set("embed", "true");
  url.searchParams.set("layout", "month_view");
  url.searchParams.set("theme", "light");
  if (name) url.searchParams.set("name", name);
  if (email) url.searchParams.set("email", email);
  return url.toString();
}

/** Sends the same confirmation email the previous booking form sent. */
async function sendConfirmation(email: string) {
  try {
    const { default: emailjs } = await import("@emailjs/browser");
    await emailjs.send("service_2m771jj", "template_1xw3gfl", { email }, "z4o5tgemFmCOfORaC");
  } catch {
    /* The calendar sends its own confirmation once a time is chosen. */
  }
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const openedAt = useRef(0);
  const [topic, setTopic] = useState<string>();
  const [calendar, setCalendar] = useState<string | null>(null);

  const openBooking = useCallback((from?: string) => {
    setTopic(from);
    setCalendar(null);
    openedAt.current = Date.now();
    dialog.current?.showModal();
    // Ready to type with a keyboard. On touch screens this would open the on-screen one.
    if (window.matchMedia("(hover: hover)").matches) {
      requestAnimationFrame(() => dialog.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus());
    }
  }, []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();

    // The calendar opens straight away. Saving the lead never blocks a booking.
    setCalendar(calendarUrl(name, email));
    void sendContact({
      name,
      email,
      service: String(data.get("service") || ""),
      message: `Asked to book a free call${topic ? ` from: ${topic}` : ""}.`,
      source: "Booking dialog",
      website: String(data.get("website") || ""),
      elapsed: Date.now() - openedAt.current,
    });
    void sendConfirmation(email);
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
      <dialog
        ref={dialog}
        className={`site-dialog on-paper ${calendar ? "" : "!w-[min(100%-2rem,34rem)]"}`}
        aria-labelledby="booking-title"
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <div className="flex items-start justify-between gap-6 p-6 pb-0 sm:p-8 sm:pb-0">
          <div>
            <h2 id="booking-title" className="type-sub">
              {calendar ? "Pick a time" : "Book a free call"}
            </h2>
            <p className="type-small mt-1.5 text-muted">
              {calendar
                ? "Times are shown in your own time zone."
                : "30 minutes on your idea. You leave with clear next steps, whether or not we work together."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="-mr-2 -mt-1 flex h-11 w-11 flex-none items-center justify-center rounded hover:bg-paper"
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <path d="m3 3 12 12M15 3 3 15" />
            </svg>
          </button>
        </div>

        {calendar ? (
          <div className="p-3 pt-5 sm:p-5">
            <iframe title="Choose a time for your call" src={calendar} className="h-[min(68vh,640px)] w-full rounded border border-line bg-white" />
            <p className="type-small px-1 pt-3 text-muted">
              Calendar not loading?{" "}
              <a href={company.bookingUrl} target="_blank" rel="noopener noreferrer" className="link">
                Open the booking page
              </a>
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-5 p-6 sm:p-8">
            <div className="field">
              <label htmlFor="booking-name">Name</label>
              <input id="booking-name" name="name" autoComplete="name" required maxLength={100} />
            </div>
            <div className="field">
              <label htmlFor="booking-email">Work email</label>
              <input id="booking-email" name="email" type="email" autoComplete="email" required maxLength={200} />
            </div>
            <div className="field">
              <label htmlFor="booking-service">What are you building?</label>
              <select id="booking-service" name="service" defaultValue="Not sure yet">
                {disciplines.map((discipline) => (
                  <option key={discipline.id}>{discipline.name}</option>
                ))}
                <option>Not sure yet</option>
              </select>
            </div>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="booking-website">Leave this empty</label>
              <input id="booking-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <button type="submit" className="btn btn-primary">
                <span>Choose a time</span>
                <span className="btn-arrow">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <path d="M3 9h12M10 4l5 5-5 5" />
                  </svg>
                </span>
              </button>
              <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="link">
                Message us on WhatsApp
              </a>
            </div>
          </form>
        )}
      </dialog>
    </BookingContext.Provider>
  );
}
