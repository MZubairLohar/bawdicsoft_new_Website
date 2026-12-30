"use client";

import { useEffect, useRef } from "react";
import { Pen, scenes, type Rgb, type Tones } from "./serviceScenes";

const white: Rgb = [255, 255, 255];
const ink: Rgb = [20, 23, 27];
const paper: Rgb = [243, 241, 236];
const volt: Rgb = [27, 85, 255];
const sky: Rgb = [143, 176, 255];

const onVolt: Tones = { main: white, light: [178, 200, 255], high: ink, dim: [62, 113, 255], line: [158, 185, 255] };
const onInk: Tones = { main: volt, light: sky, high: paper, dim: [47, 53, 62], line: [98, 107, 119] };

/* Colours before and after a panel is chosen. They match the panel behind them. */
const palettes = {
  paper: { rest: { main: volt, light: sky, high: ink, dim: [208, 203, 191], line: [160, 155, 142] }, lit: onVolt },
  ink: { rest: onInk, lit: onVolt },
  volt: { rest: { main: white, light: sky, high: [8, 30, 105], dim: [32, 82, 226], line: [112, 150, 255] }, lit: onInk },
} satisfies Record<string, { rest: Tones; lit: Tones }>;

const AWAKE = 3400;

/**
 * The drawing on a service panel. It moves while the mouse is on the panel and
 * for a moment after the panel is chosen. The rest of the time nothing is drawn.
 */
export default function ServiceScene({ slug, on, lit, className = "" }: { slug: string; /** The colour of the panel at rest. */ on: keyof typeof palettes; lit: boolean; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const choose = useRef<((lit: boolean) => void) | null>(null);
  const first = useRef(lit);

  useEffect(() => {
    first.current = lit;
    choose.current?.(lit);
  }, [lit]);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    const scene = scenes[slug];
    if (!element || !context || !scene) return;
    const panel = element.closest<HTMLElement>("[data-panel]") ?? element;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pen = new Pen(context);
    const { rest, lit: bright } = palettes[on];
    const [across, down] = scene.frame ?? [210, 164];

    let width = 0;
    let height = 0;
    let ratio = 1;
    let frame = 0;
    let last = 0;
    let t = scene.start;
    let pace = 0;
    let open = first.current ? 1 : 0;
    let target = open;
    // Colours follow the choice. The pose also opens under the mouse.
    let tint = open;
    let awake = 0;
    let inside = false;
    let visible = false;
    let px = 0;
    let py = 0;
    let aimX = 0;
    let aimY = 0;

    const draw = () => {
      const tones = Object.fromEntries(
        (Object.keys(rest) as (keyof Tones)[]).map((key) => [key, rest[key].map((value, i) => value + (bright[key][i] - value) * tint)]),
      ) as Tones;
      const scale = Math.min(width / across, height / down) * ratio;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, element.width, element.height);
      context.setTransform(scale, 0, 0, scale, (width * ratio) / 2, (height * ratio) / 2);
      context.lineJoin = context.lineCap = "round";
      scene.draw(pen, { t, open, px, py, tones });
    };

    const tick = (now: number) => {
      const step = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      const drift = 1 - Math.exp(-step * 7);
      // A story is told to its end before the scene rests.
      const midway = scene.loop ? pace > 0.5 && (t - scene.start) % scene.loop > step * 1.5 : false;
      pace += ((inside || now < awake || midway ? 1 : 0) - pace) * (1 - Math.exp(-step * 4));
      const pose = inside ? 1 : target;
      open += (pose - open) * drift;
      tint += (target - tint) * drift;
      px += (aimX - px) * drift;
      py += (aimY - py) * drift;
      t += step * pace;
      draw();
      const settled = pace < 0.01 && Math.abs(pose - open) < 0.004 && Math.abs(target - tint) < 0.004 && Math.abs(aimX - px) < 0.004 && Math.abs(aimY - py) < 0.004;
      frame = visible && !settled ? requestAnimationFrame(tick) : 0;
      if (!frame) last = 0;
    };
    const wake = () => {
      if (!still && visible && !frame) frame = requestAnimationFrame(tick);
    };

    choose.current = (next) => {
      target = next ? 1 : 0;
      if (still) {
        open = tint = target;
        draw();
        return;
      }
      if (next) awake = performance.now() + AWAKE;
      wake();
    };

    const move = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      inside = event.pointerType === "mouse";
      aimX = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1));
      aimY = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 1));
      awake = performance.now() + AWAKE;
      wake();
    };
    const leave = () => {
      inside = false;
      aimX = aimY = 0;
      wake();
    };

    const resize = new ResizeObserver(() => {
      const box = element.getBoundingClientRect();
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      draw();
    });
    resize.observe(element);
    const watch = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && target) awake = performance.now() + AWAKE;
        if (visible) wake();
      },
      { threshold: 0.35 },
    );
    watch.observe(element);
    if (!still) {
      panel.addEventListener("pointermove", move, { passive: true });
      panel.addEventListener("pointerleave", leave);
      panel.addEventListener("pointercancel", leave);
    }

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      panel.removeEventListener("pointermove", move);
      panel.removeEventListener("pointerleave", leave);
      panel.removeEventListener("pointercancel", leave);
      choose.current = null;
    };
  }, [slug, on]);

  return <canvas ref={canvas} aria-hidden="true" className={`block ${className}`} />;
}
