"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import BlockField from "./BlockField";

/** Builds one shape, then turns it into another. Pressing switches between the two, if there is a `hint` to say so. */
export default function BlockScene({
  from,
  to,
  hint,
  className = "",
  ...field
}: { from: string; to: string; hint?: string; className?: string } & Omit<ComponentProps<typeof BlockField>, "shape" | "className">) {
  const [shape, setShape] = useState(from);
  const [pressed, setPressed] = useState(false);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = area.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShape(to);
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      timer = setTimeout(() => setShape((now) => (now === from ? to : now)), 1500);
    }, { threshold: 0.3 });
    watch.observe(element);
    return () => {
      watch.disconnect();
      clearTimeout(timer);
    };
  }, [from, to]);

  return (
    // Decoration only: the same story is told in words beside it.
    <div
      ref={area}
      aria-hidden="true"
      data-hint={pressed ? undefined : hint}
      className={`${hint ? "cursor-pointer" : ""} ${className}`}
      onClick={() => {
        if (!hint) return;
        setPressed(true);
        setShape((now) => (now === from ? to : from));
      }}
    >
      <BlockField {...field} shape={shape} />
    </div>
  );
}
