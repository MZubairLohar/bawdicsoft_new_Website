"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { onConsentChange, readConsent, type Consent } from "@/lib/consent";

const post = (url: string, body: unknown) =>
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => undefined);

function visitorSession() {
  const saved = document.cookie.match(/(?:^|; )bawdic_session_id=([^;]+)/)?.[1];
  if (saved) return saved;
  const id = `session_${crypto.randomUUID()}`;
  document.cookie = `bawdic_session_id=${id}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`;
  return id;
}

let counted: Promise<string | undefined> | undefined;

/**
 * Adds one to the visit count, once per visit and for everyone. It sends nothing about
 * the visitor and stores nothing in the browser, so it does not wait for a cookie choice.
 */
function countVisit() {
  counted ??= (async () => {
    // The preview on a developer's computer is not a visit.
    if (process.env.NODE_ENV === "development") return;
    const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const inside = document.referrer.startsWith(`${window.location.origin}/`);
    if (inside || (entry && entry.type !== "navigate")) return;
    const response = await post("/api/tracking", { type: "count" });
    return (await response?.json().catch(() => null))?.id;
  })();
  return counted;
}

const GA_ID = "G-HDV25HSV2B";

type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } & Record<string, unknown>;

/** Google Analytics is not requested at all until analytics are allowed. */
function setGoogleAnalytics(consent: Consent | null) {
  const page = window as unknown as AnalyticsWindow;
  const allowed = Boolean(consent?.analytics);
  page[`ga-disable-${GA_ID}`] = !allowed;
  if (!allowed || page.gtag) return;

  page.dataLayer = page.dataLayer || [];
  page.gtag = function gtag() {
    // Google's library reads the arguments object itself.
    // eslint-disable-next-line prefer-rest-params
    page.dataLayer!.push(arguments);
  };
  const ads = consent?.targeting ? "granted" : "denied";
  page.gtag("consent", "default", { analytics_storage: "granted", ad_storage: ads, ad_user_data: ads, ad_personalization: ads });
  page.gtag("js", new Date());
  page.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

/** An anonymous visit count for everyone. Details, for the admin dashboard and Google, only with consent. */
export default function VisitTracking() {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    void countVisit();
  }, []);

  useEffect(() => {
    const apply = (consent: Consent | null) => {
      setAllowed(Boolean(consent?.analytics));
      setGoogleAnalytics(consent);
    };
    apply(readConsent());
    return onConsentChange(apply);
  }, []);

  useEffect(() => {
    if (!allowed) return;
    // The visit is already counted, so the details are added to that record.
    void countVisit().then((visitId) => post("/api/tracking", { type: "visit", path: pathname, visitId }));
  }, [allowed, pathname]);

  useEffect(() => {
    if (!allowed) return;

    fetch("/api/ip")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) =>
        post("/api/track", {
          ip: data.query || data.ip,
          company: data.isp || data.org || "Unknown",
          city: data.city || "Unknown",
          country: data.country || "Unknown",
          device: navigator.userAgent,
          sessionId: visitorSession(),
          page: window.location.href,
          referrer: document.referrer || "Direct",
        }),
      )
      .catch(() => undefined);

    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("a, button");
      if (!target) return;
      const href = target.getAttribute("href") || "";
      const label = href.includes("wa.me") ? "whatsapp" : (target.textContent || "click").trim().slice(0, 40);
      post("/api/tracking", { type: "interaction", label });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [allowed]);

  return null;
}
