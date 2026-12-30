"use client";

import { useEffect, useRef, useState } from "react";

type Stop = { label: string; element: HTMLElement };

const SECTIONS = "main > section, .site > footer";
const EDGES = ".edge, .window, .mark-light";
const HEADINGS = "h2.type-title, h2.type-page";

/** Lights nearby edges under the mouse and shows the hint next to it. */
function usePointerLight(hint: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let at = { x: 0, y: 0 };
    let over: Element | null = null;
    let current: HTMLElement | null = null;
    let edges: HTMLElement[] = [];

    const leave = () => {
      for (const edge of edges) edge.removeAttribute("data-near");
      edges = [];
    };

    const paint = () => {
      frame = 0;
      const section = over?.closest<HTMLElement>(SECTIONS) ?? null;
      if (section !== current) {
        leave();
        current = section;
      }
      if (section) {
        // Demos swap their contents, so the list is read again each time.
        edges = [...section.querySelectorAll<HTMLElement>(EDGES)];
        const boxes = edges.map((edge) => edge.getBoundingClientRect());

        edges.forEach((edge, index) => {
          const { left, right, top, bottom } = boxes[index];
          const near = at.x > left - 260 && at.x < right + 260 && at.y > top - 260 && at.y < bottom + 260;
          edge.toggleAttribute("data-near", near);
          if (!near) return;
          edge.style.setProperty("--ex", `${at.x - left}px`);
          edge.style.setProperty("--ey", `${at.y - top}px`);
        });
      }

      const badge = hint.current;
      if (!badge) return;
      const source = over?.closest<HTMLElement>("[data-hint], a, button, input, select, textarea");
      const words = source?.dataset.hint ?? "";
      if (words) {
        badge.firstElementChild!.textContent = words;
        badge.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
      }
      badge.toggleAttribute("data-on", Boolean(words));
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      at = { x: event.clientX, y: event.clientY };
      over = event.target instanceof Element ? event.target : null;
      frame ||= requestAnimationFrame(paint);
    };
    const out = () => {
      over = null;
      frame ||= requestAnimationFrame(paint);
    };
    // While scrolling, what is under the mouse changes without a move event.
    const scroll = () => hint.current?.removeAttribute("data-on");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", out);
    return () => {
      cancelAnimationFrame(frame);
      leave();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", out);
    };
  }, [hint]);
}

/** Headings below the fold unroll along the 30 degree cut. Without this script they simply show. */
function foldHeadings(main: HTMLElement, observer: IntersectionObserver) {
  for (const heading of main.querySelectorAll<HTMLElement>(HEADINGS)) {
    if (heading.dataset.fold || heading.closest(".reveal, form, [data-no-fold]")) continue;
    if (heading.getBoundingClientRect().top < window.innerHeight) {
      heading.dataset.fold = "done";
      continue;
    }
    heading.dataset.fold = "wait";
    observer.observe(heading);
  }
}

function findStops(main: HTMLElement): Stop[] {
  return [...main.querySelectorAll<HTMLElement>(":scope > section")].flatMap((element) => {
    const label =
      element.dataset.nav ?? (element.dataset.hero ? "Top" : (element.getAttribute("aria-label") ?? element.querySelector("h2")?.textContent?.trim()));
    return label ? [{ label, element }] : [];
  });
}

/** Marks for each section, on the right edge of wide screens. */
function SectionRail({ stops }: { stops: Stop[] }) {
  const [active, setActive] = useState(0);
  const [colour, setColour] = useState("#f3f1ec");

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight / 2;
      const index = stops.findLastIndex((stop) => stop.element.getBoundingClientRect().top <= line);
      setActive(Math.max(0, index));
      // The rail sits over the page, so it borrows the text colour of whatever is behind it.
      const behind = [...document.querySelectorAll<HTMLElement>(SECTIONS)].find((element) => {
        const box = element.getBoundingClientRect();
        return box.top <= line && box.bottom > line;
      });
      if (behind) setColour(getComputedStyle(behind).color);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [stops]);

  const go = (element: HTMLElement, index: number) => {
    const header = document.querySelector(".site-header")?.clientHeight ?? 0;
    const top = index ? element.getBoundingClientRect().top + window.scrollY - header + 1 : 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: still ? "instant" : "smooth" });
    element.tabIndex = -1;
    element.focus({ preventScroll: true });
  };

  return (
    <nav aria-label="Sections of this page" className="rail" style={{ color: colour }}>
      <ol>
        {stops.map((stop, index) => (
          <li key={index}>
            <button type="button" aria-current={index === active ? "true" : undefined} onClick={() => go(stop.element, index)}>
              <span className="rail-label">{stop.label}</span>
              <svg viewBox="0 0 14 14" aria-hidden="true">
                <path d="M7 3 14 7 7 11 0 7Z" />
              </svg>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The layer of light, motion and wayfinding shared by every page. */
export default function Polish() {
  const hint = useRef<HTMLDivElement>(null);
  const [stops, setStops] = useState<Stop[]>([]);
  usePointerLight(hint);

  useEffect(() => {
    const main = document.getElementById("content");
    if (!main) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.fold = "in";
          seen.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const scan = () => {
      setStops(findStops(main));
      if (!still) foldHeadings(main, seen);
    };
    // The sections of a new page replace the old ones as direct children.
    const watch = new MutationObserver(scan);
    watch.observe(main, { childList: true });
    scan();
    return () => {
      watch.disconnect();
      seen.disconnect();
      // Never leave a heading hidden with nothing left to show it.
      for (const heading of main.querySelectorAll<HTMLElement>('[data-fold="wait"]')) delete heading.dataset.fold;
    };
  }, []);

  return (
    <>
      {stops.length > 3 && <SectionRail stops={stops} />}
      <div ref={hint} className="hint" aria-hidden="true">
        <span />
      </div>
    </>
  );
}
