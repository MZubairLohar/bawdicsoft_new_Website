"use client";

import { useEffect, useRef, useState } from "react";
import { Box, iso } from "@/components/visuals/iso";

/* The path folds at 30 degrees, like the mark. The block travels to the
   active stage. Where dragging is on, the buttons below do the same by keyboard. */
const STEP = 190;
const START = 95;
const RISE = STEP * Math.tan(Math.PI / 6);
const TOP = 44;
const SIZE = 34;
const [centreX, centreY] = iso(SIZE / 2, SIZE / 2);

const nodeAt = (index: number) => ({ x: START + index * STEP, y: index % 2 ? TOP : TOP + RISE });

function pointAt(position: number) {
  const from = nodeAt(Math.floor(position));
  const to = nodeAt(Math.min(Math.ceil(position), Math.floor(position) + 1));
  const part = position % 1;
  return { x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part };
}

export default function ProcessTrack({ count, active, onChange, light = false }: { count: number; active: number; /** Without this the block cannot be dragged. */ onChange?: (index: number) => void; light?: boolean }) {
  // Colours of the stretch not reached yet, on dark or light sections.
  const ahead = light ? { path: "#D3CEC2", top: "#C4BEB0", left: "#A9A394", right: "#97907F" } : { path: "#292E35", top: "#3B424B", left: "#23282F", right: "#1A1E24" };
  const block = light ? { top: "#3B424B", left: "#23282F", right: "#14171B" } : { top: "#FFFFFF", left: "#B9C8F2", right: "#8DA6EA" };
  const [position, setPosition] = useState(active);
  const [dragging, setDragging] = useState(false);
  const current = useRef(active);
  const svg = useRef<SVGSVGElement>(null);
  const last = count - 1;
  const path = Array.from({ length: count }, (_, index) => `${index ? "L" : "M"}${nodeAt(index).x} ${nodeAt(index).y}`).join("");

  const place = (next: number) => {
    current.current = next;
    setPosition(next);
  };

  /* When not held, the block travels along the path to the chosen stage. */
  useEffect(() => {
    if (dragging || current.current === active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return place(active);
    const from = current.current;
    const length = Math.min(900, 260 + Math.abs(active - from) * 190);
    let frame = 0;
    let begin = 0;
    const travel = (now: number) => {
      begin ||= now;
      const progress = Math.min(1, (now - begin) / length);
      place(from + (active - from) * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(travel);
    };
    frame = requestAnimationFrame(travel);
    return () => cancelAnimationFrame(frame);
  }, [active, dragging]);

  const follow = (event: React.PointerEvent) => {
    const box = svg.current!.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * (START * 2 + STEP * last);
    const next = Math.max(0, Math.min(last, (x - START) / STEP));
    place(next);
    onChange?.(Math.round(next));
  };

  const spot = pointAt(position);

  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${START * 2 + STEP * last} ${TOP + RISE + 40}`}
      aria-hidden="true"
      data-hint={onChange && !dragging ? "Drag" : undefined}
      className={`w-full touch-pan-y select-none overflow-visible ${onChange ? (dragging ? "cursor-grabbing" : "cursor-grab") : "pointer-events-none"}`}
      onPointerDown={(event) => {
        if (!onChange) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
        follow(event);
      }}
      onPointerMove={(event) => dragging && follow(event)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      <rect x="0" y="0" width="100%" height="100%" fill="transparent" />
      <path d={path} fill="none" stroke={ahead.path} strokeWidth="13" />
      <path d={path} fill="none" stroke="#1B55FF" strokeWidth="13" pathLength={last} strokeDasharray={`${position} ${count + 1}`} />
      {Array.from({ length: count }, (_, index) => {
        const node = nodeAt(index);
        const reached = index <= position + 0.02;
        return (
          <g key={index} transform={`translate(${node.x - centreX} ${node.y - centreY})`}>
            <Box at={[0, 0, 0]} size={[SIZE, SIZE, 9]} top={reached ? "#1B55FF" : ahead.top} left={reached ? "#0E3BC4" : ahead.left} right={reached ? "#0B2E9B" : ahead.right} />
          </g>
        );
      })}
      <g transform={`translate(${spot.x - centreX} ${spot.y - centreY - (dragging ? 18 : 9)})`}>
        <Box at={[3, 3, 0]} size={[SIZE - 6, SIZE - 6, 26]} top={block.top} left={block.left} right={block.right} />
      </g>
    </svg>
  );
}
