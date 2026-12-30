"use client";

import { openConsentSettings } from "@/lib/consent";

export default function CookieSettingsButton() {
  return (
    <button type="button" onClick={openConsentSettings} className="transition-colors hover:text-fg">
      Cookie choices
    </button>
  );
}
