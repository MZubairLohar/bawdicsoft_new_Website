"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { useBooking } from "./Booking";

type Variant = "primary" | "line" | "white";

export function Arrow({ external = false, className = "" }: { external?: boolean; className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
      {external ? <path d="M5 13 13 5M6.5 5H13v6.5" /> : <path d="M3 9h12M10 4l5 5-5 5" />}
    </svg>
  );
}

function Face({ children, external }: { children: ReactNode; external?: boolean }) {
  return (
    <>
      <span>{children}</span>
      <span className="btn-arrow">
        <Arrow external={external} />
      </span>
    </>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const external = /^https?:/.test(href);
  const classes = `btn btn-${variant} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        <Face external>{children}</Face>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      <Face>{children}</Face>
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button type="button" className={`btn btn-${variant} ${className}`} {...rest}>
      <Face>{children}</Face>
    </button>
  );
}

/** Opens the booking dialog. `topic` tells the team which page the visitor came from. */
export function BookCallButton({
  children = "Book a free call",
  variant = "primary",
  topic,
  className = "",
}: {
  children?: ReactNode;
  variant?: Variant;
  topic?: string;
  className?: string;
}) {
  const { openBooking } = useBooking();
  return (
    <Button variant={variant} className={className} onClick={() => openBooking(topic)} aria-haspopup="dialog">
      {children}
    </Button>
  );
}
