"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { onConsentSettingsOpen, readConsent, saveConsent, type Consent } from "@/lib/consent";

const none: Consent = { necessary: true, functional: false, analytics: false, targeting: false };
const all: Consent = { necessary: true, functional: true, analytics: true, targeting: true };

const categories = [
  { key: "functional", title: "Functional", text: "Remembers preferences between visits." },
  { key: "analytics", title: "Analytics", text: "Shows us which pages are useful." },
  { key: "targeting", title: "Advertising", text: "Measures advertising and remarketing." },
] as const;

const plain =
  "min-h-11 rounded border border-line px-4 text-[0.9375rem] font-semibold transition-colors hover:border-fg";

export default function CookieConsent() {
  const [banner, setBanner] = useState(false);
  const [draft, setDraft] = useState<Consent>(none);
  const dialog = useRef<HTMLDialogElement>(null);

  const openSettings = () => {
    setDraft(readConsent() ?? none);
    dialog.current?.showModal();
  };

  useEffect(() => {
    setBanner(!readConsent());
    return onConsentSettingsOpen(openSettings);
  }, []);

  const choose = (consent: Consent) => {
    saveConsent(consent);
    setBanner(false);
    dialog.current?.close();
  };

  return (
    <>
      {banner && (
        <section
          aria-label="Cookie choices"
          className="on-dark swap-in fixed inset-x-3 bottom-3 z-[60] rounded-[10px] border border-line bg-ink-900 p-4 text-fg shadow-2xl sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-[26rem] sm:p-5"
        >
          <p className="text-[0.9375rem] leading-normal">
            We would like to use cookies to see which pages are useful. Nothing optional runs until you choose.{" "}
            <Link href="/privacy" className="link">
              Privacy notice
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className={plain} onClick={() => choose(all)}>
              Accept
            </button>
            <button type="button" className={plain} onClick={() => choose(none)}>
              Reject
            </button>
            <button type="button" className={`${plain} border-transparent`} onClick={openSettings}>
              Choose
            </button>
          </div>
        </section>
      )}

      <dialog ref={dialog} className="site-dialog on-paper !w-[min(100%-2rem,32rem)]" aria-labelledby="cookie-title">
        <div className="p-6 sm:p-8">
          <h2 id="cookie-title" className="type-sub">
            Cookie choices
          </h2>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            <li className="flex items-center justify-between gap-6 py-4">
              <div>
                <p className="font-semibold">Necessary</p>
                <p className="type-small text-muted">Keeps the site working.</p>
              </div>
              <span className="type-small text-muted">Always on</span>
            </li>
            {categories.map(({ key, title, text }) => (
              <li key={key}>
                <label className="flex cursor-pointer items-center justify-between gap-6 py-4">
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="type-small block text-muted">{text}</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={draft[key]}
                    onChange={(event) => setDraft({ ...draft, [key]: event.target.checked })}
                    className="h-6 w-6 flex-none accent-volt"
                  />
                </label>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" className={`${plain} border-volt bg-volt text-white hover:bg-volt-deep`} onClick={() => choose(draft)}>
              Save choices
            </button>
            <button type="button" className={plain} onClick={() => choose(all)}>
              Accept all
            </button>
            <button type="button" className={plain} onClick={() => choose(none)}>
              Reject all
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
