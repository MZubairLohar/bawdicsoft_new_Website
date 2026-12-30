export type Consent = {
  necessary: true;
  functional: boolean;
  analytics: boolean;
  targeting: boolean;
};

const KEY = "bawdic_cookie_consent";
const CHANGED = "bawdic:consent";
const OPEN = "bawdic:consent-open";

export function readConsent(): Consent | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    return saved ? { ...saved, necessary: true } : null;
  } catch {
    return null;
  }
}

export function saveConsent(consent: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify(consent));
  } catch {
    /* Private browsing can block storage. The choice still applies to this page. */
  }
  const state = (allowed: boolean) => (allowed ? "granted" : "denied");
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("consent", "update", {
    analytics_storage: state(consent.analytics),
    functionality_storage: state(consent.functional),
    ad_storage: state(consent.targeting),
    ad_user_data: state(consent.targeting),
    ad_personalization: state(consent.targeting),
  });
  window.dispatchEvent(new CustomEvent<Consent>(CHANGED, { detail: consent }));
}

export function onConsentChange(listener: (consent: Consent) => void) {
  const handler = (event: Event) => listener((event as CustomEvent<Consent>).detail);
  window.addEventListener(CHANGED, handler);
  return () => window.removeEventListener(CHANGED, handler);
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN));
}

export function onConsentSettingsOpen(listener: () => void) {
  window.addEventListener(OPEN, listener);
  return () => window.removeEventListener(OPEN, listener);
}
