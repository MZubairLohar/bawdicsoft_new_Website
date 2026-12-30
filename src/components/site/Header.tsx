"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ServiceGlyph } from "@/components/visuals/iso";
import { disciplines, servicePath, servicesIn } from "@/content/services";
import { company } from "@/content/company";
import { Arrow, BookCallButton } from "./Button";
import Logo from "./Logo";

const links = [
  { label: "Our work", href: "/portfolio", match: ["/portfolio", "/casestudies"] },
  { label: "About", href: "/about-us", match: ["/about-us"] },
  { label: "Careers", href: "/careers", match: ["/careers"] },
  { label: "Contact", href: "/contact-us", match: ["/contact-us"] },
];

const navItem = "relative flex h-full items-center px-4 font-medium text-[1rem] outline-offset-[-6px]";

function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="wrap grid grid-cols-[1fr_1fr_1fr_minmax(13rem,0.72fr)] gap-x-8 py-9 xl:gap-x-12">
      {disciplines.map((discipline) => (
        <div key={discipline.id}>
          <p className="border-b border-line pb-3 font-semibold">{discipline.name}</p>
          <ul className="mt-2">
            {servicesIn(discipline.id).map((service) => (
              <li key={service.slug}>
                <Link
                  href={servicePath(service)}
                  onClick={onNavigate}
                  className="group -mx-3 flex items-center gap-3.5 rounded p-3 transition-colors hover:bg-[color-mix(in_srgb,var(--fg)_7%,transparent)]"
                >
                  <ServiceGlyph
                    slug={service.slug}
                    className="h-9 w-9 flex-none text-accent transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  <span>
                    <span className="block font-semibold leading-snug">{service.name}</span>
                    <span className="block text-[0.875rem] leading-snug text-muted">{service.menu}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="flex flex-col justify-between border-l border-line pl-8">
        <div>
          <p className="type-sub">Not sure where your idea fits?</p>
          <p className="type-small mt-3 text-muted">
            Many products need more than one of these. Compare them side by side, or tell us the idea and we will point you to the right one.
          </p>
        </div>
        <div className="grid justify-items-start gap-3 pt-6">
          <Link href="/services" onClick={onNavigate} className="link">
            All services
          </Link>
          <Link href="/contact-us" onClick={onNavigate} className="link">
            Describe your idea
          </Link>
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ dialog }: { dialog: React.RefObject<HTMLDialogElement | null> }) {
  const close = () => dialog.current?.close();
  return (
    <dialog
      ref={dialog}
      aria-label="Menu"
      className="on-dark m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-ink-950 p-0 text-fg backdrop:bg-ink-950"
    >
      <div className="flex min-h-full flex-col">
        <div className="wrap flex h-[var(--header-h)] flex-none items-center justify-between">
          <Link href="/" onClick={close} aria-label="BawdicSoft home">
            <Logo />
          </Link>
          <button type="button" onClick={close} className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label="Close menu">
            <svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m4 4 14 14M18 4 4 18" />
            </svg>
          </button>
        </div>

        <nav aria-label="Main" className="wrap flex-1 pb-8 pt-4">
          <p className="pb-2 text-muted">Services</p>
          {disciplines.map((discipline) => (
            <details key={discipline.id} name="mobile-services" className="group border-t border-line">
              <summary className="flex min-h-[3.75rem] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[1.25rem] font-semibold leading-tight tracking-[-0.015em] [&::-webkit-details-marker]:hidden">
                {discipline.name}
                <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2" className="flex-none transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                  <path d="M8 2v12M2 8h12" />
                </svg>
              </summary>
              <ul className="pb-4">
                {servicesIn(discipline.id).map((service) => (
                  <li key={service.slug}>
                    <Link href={servicePath(service)} onClick={close} className="flex min-h-12 items-center gap-3.5 py-1.5">
                      <ServiceGlyph slug={service.slug} className="h-8 w-8 flex-none text-accent" />
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <ul className="border-t border-line pt-3">
            {[{ label: "All services", href: "/services" }, ...links].map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} className="flex min-h-12 items-center text-[1.25rem] font-semibold tracking-[-0.015em]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="wrap grid gap-3 border-t border-line py-6">
          <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line justify-between">
            <span>WhatsApp us</span>
            <span className="btn-arrow">
              <Arrow external />
            </span>
          </a>
          <div onClick={close}>
            <BookCallButton topic="Mobile menu" className="w-full justify-between" />
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const mobile = useRef<HTMLDialogElement>(null);
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const close = useCallback(() => {
    clearTimeout(timer.current);
    setOpen(false);
  }, []);

  /* The indicator rests under the current page and follows the pointer. */
  const moveIndicator = useCallback((target?: HTMLElement | null) => {
    const indicator = bar.current;
    const item = target ?? list.current?.querySelector<HTMLElement>("[data-current]");
    if (!indicator) return;
    if (!item) {
      indicator.style.opacity = "0";
      return;
    }
    indicator.style.opacity = "1";
    indicator.style.left = `${item.offsetLeft + 16}px`;
    indicator.style.width = `${item.offsetWidth - 32}px`;
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    close();
    moveIndicator();
    const onResize = () => {
      moveIndicator();
      if (window.innerWidth >= 1024) mobile.current?.close();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pathname, close, moveIndicator]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        trigger.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  const hover = (next: boolean) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), next ? 90 : 220);
  };

  /* The panel follows the whole bar in the page, so Tab is guided: from the
     trigger into the panel, and from its last link on to the next item. */
  const panel = useRef<HTMLDivElement>(null);
  const onTriggerKey = (event: React.KeyboardEvent) => {
    if (!open || !((event.key === "Tab" && !event.shiftKey) || event.key === "ArrowDown")) return;
    event.preventDefault();
    panel.current?.querySelector<HTMLElement>("a")?.focus();
  };
  const onPanelKey = (event: React.KeyboardEvent) => {
    if (event.key !== "Tab") return;
    const items = panel.current!.querySelectorAll<HTMLElement>("a");
    if (event.shiftKey && event.target === items[0]) {
      event.preventDefault();
      trigger.current?.focus();
    } else if (!event.shiftKey && event.target === items[items.length - 1]) {
      event.preventDefault();
      close();
      list.current?.querySelector<HTMLElement>("a")?.focus();
    }
  };

  const servicesCurrent = pathname.startsWith("/services");

  return (
    <header
      ref={root}
      data-scrolled={scrolled || undefined}
      data-open={open || undefined}
      className="site-header fixed inset-x-0 top-0 z-50"
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) close();
      }}
    >
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" aria-label="BawdicSoft home" className="flex-none">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul ref={list} className="relative flex h-full items-stretch" onPointerLeave={() => moveIndicator()}>
            <li
              data-current={servicesCurrent || undefined}
              onPointerEnter={(event) => {
                moveIndicator(event.currentTarget);
                hover(true)(event);
              }}
              onPointerLeave={hover(false)}
            >
              <button
                ref={trigger}
                type="button"
                aria-expanded={open}
                aria-controls="services-menu"
                onKeyDown={onTriggerKey}
                onClick={() => {
                  clearTimeout(timer.current);
                  setOpen(!open);
                }}
                className={`${navItem} gap-1.5`}
              >
                Services
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.9" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="m1.5 3.5 4 4 4-4" />
                </svg>
              </button>
            </li>
            {links.map((link) => {
              const current = link.match.some((path) => pathname.startsWith(path));
              return (
                <li key={link.href} data-current={current || undefined} onPointerEnter={(event) => moveIndicator(event.currentTarget)}>
                  <Link href={link.href} aria-current={current ? "page" : undefined} className={navItem}>
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <span
              ref={bar}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[18px] left-0 h-[2px] w-0 bg-accent opacity-0 transition-[left,width,opacity] duration-300 ease-[cubic-bezier(.2,.7,.2,1)]"
            />
          </ul>
        </nav>

        <div className="hidden lg:block">
          <BookCallButton topic="Navigation" className="!min-h-[2.75rem] !text-[0.9688rem]">
            Book a call
          </BookCallButton>
        </div>

        <button
          type="button"
          onClick={() => mobile.current?.showModal()}
          className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
          aria-label="Open menu"
          aria-haspopup="dialog"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 8h18M3 16h18" />
          </svg>
        </button>
      </div>

      <div
        ref={panel}
        id="services-menu"
        onKeyDown={onPanelKey}
        className="mega-menu absolute inset-x-0 top-full hidden border-t border-line lg:block"
        inert={!open}
        onPointerEnter={hover(true)}
        onPointerLeave={hover(false)}
      >
        <MegaMenu onNavigate={close} />
      </div>
      <span className="scroll-progress" aria-hidden="true" />
      <MobileMenu dialog={mobile} />
    </header>
  );
}
