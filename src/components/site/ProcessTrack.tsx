"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Box, iso } from "@/components/visuals/iso";

/* The path folds at 30 degrees, like the mark. The block travels to the
   active stage, or glides on without stopping while the stages play. Where dragging
   is on, the buttons below do the same by keyboard. */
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

const smooth = (n: number) => n * n * (3 - 2 * n);

/** Plays the stages: the block needs `stay` milliseconds from one to the next. */
type Play = { stay: number; running: boolean; onProgress: (part: number) => void; onArrive: () => void };

export default function ProcessTrack({
  count,
  active,
  onChange,
  play,
  light = false,
}: {
  count: number;
  active: number;
  /** Without this the block cannot be dragged. */
  onChange?: (index: number) => void;
  play?: Play;
  light?: boolean;
}) {
  // Colours of the stretch not reached yet, on dark or light sections.
  const ahead = light ? { path: "#D3CEC2", top: "#C4BEB0", left: "#A9A394", right: "#97907F" } : { path: "#292E35", top: "#3B424B", left: "#23282F", right: "#1A1E24" };
  const block = light ? { top: "#3B424B", left: "#23282F", right: "#14171B" } : { top: "#FFFFFF", left: "#B9C8F2", right: "#8DA6EA" };
  const [first] = useState(active);
  const [reached, setReached] = useState(active);
  const [dragging, setDragging] = useState(false);
  const current = useRef(active);
  const part = useRef(0);
  const svg = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const cube = useRef<SVGGElement>(null);
  const handlers = useRef(play);
  const last = count - 1;
  const path = Array.from({ length: count }, (_, index) => `${index ? "L" : "M"}${nodeAt(index).x} ${nodeAt(index).y}`).join("");
  const playing = Boolean(play);
  const running = Boolean(play?.running);
  const stay = play?.stay ?? 0;

  useEffect(() => {
    handlers.current = play;
  });

  const spotAt = (position: number, lift = 9) => {
    const spot = pointAt(position);
    return `translate(${spot.x - centreX} ${spot.y - centreY - lift})`;
  };

  /* Moves the drawing directly. React only hears about it when another stage is reached. */
  const place = useCallback((next: number, lift = 9) => {
    current.current = next;
    line.current?.setAttribute("stroke-dasharray", `${next} ${count + 1}`);
    cube.current?.setAttribute("transform", spotAt(next, lift));
    setReached(Math.floor(next + 0.02));
  }, [count]);

  // Each stage starts its own stretch of the path.
  useEffect(() => {
    part.current = 0;
  }, [active, playing]);

  useEffect(() => {
    if (dragging) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return place(active);

    // Where the block belongs now. A stage that is playing is already part of the way to the next.
    const goal = () => active + (playing && active < last ? part.current : 0);
    const from = current.current;
    const distance = Math.abs(goal() - from);
    const length = Math.min(1300, 460 + distance * 220);
    let trip = distance > 0.002 ? 0 : 1;
    let frame = 0;
    let before = 0;

    const tick = (now: number) => {
      const passed = before ? Math.min(100, now - before) : 0;
      before = now;
      if (trip < 1) {
        trip = Math.min(1, trip + passed / length);
        place(from + (goal() - from) * smooth(trip));
      } else {
        if (!running) return;
        part.current = Math.min(1, part.current + passed / stay);
        place(goal());
        handlers.current?.onProgress(part.current);
        if (part.current >= 1) return handlers.current?.onArrive();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, dragging, playing, running, stay, last, place]);

  const follow = (event: React.PointerEvent) => {
    const box = svg.current!.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * (START * 2 + STEP * last);
    const next = Math.max(0, Math.min(last, (x - START) / STEP));
    place(next, 18);
    onChange?.(Math.round(next));
  };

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
      <path ref={line} d={path} fill="none" stroke="#1B55FF" strokeWidth="13" pathLength={last} strokeDasharray={`${first} ${count + 1}`} />
      {Array.from({ length: count }, (_, index) => {
        const node = nodeAt(index);
        const passed = index <= reached;
        return (
          <g key={index} transform={`translate(${node.x - centreX} ${node.y - centreY})`}>
            <Box at={[0, 0, 0]} size={[SIZE, SIZE, 9]} top={passed ? "#1B55FF" : ahead.top} left={passed ? "#0E3BC4" : ahead.left} right={passed ? "#0B2E9B" : ahead.right} />
          </g>
        );
      })}
      <g ref={cube} data-block transform={spotAt(first)}>
        <Box at={[3, 3, 0]} size={[SIZE - 6, SIZE - 6, 26]} top={block.top} left={block.left} right={block.right} />
      </g>
    </svg>
  );
}
