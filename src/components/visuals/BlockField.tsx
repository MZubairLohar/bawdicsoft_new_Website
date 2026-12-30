"use client";

import { useEffect, useRef } from "react";
import { GRID, shapeOf } from "./blockShapes";

type Rgb = [number, number, number];
type Palette = { back: Rgb; tones: [Rgb, Rgb, Rgb, Rgb] };

const palettes = {
  dark: { back: [14, 16, 19], tones: [[34, 39, 46], [27, 85, 255], [143, 176, 255], [243, 241, 236]] },
  soft: { back: [20, 23, 27], tones: [[38, 43, 51], [27, 85, 255], [143, 176, 255], [243, 241, 236]] },
  paper: { back: [232, 229, 221], tones: [[218, 214, 204], [27, 85, 255], [143, 176, 255], [28, 32, 37]] },
  volt: { back: [27, 85, 255], tones: [[42, 97, 255], [255, 255, 255], [188, 206, 255], [20, 23, 27]] },
} satisfies Record<string, Palette>;

const COS = Math.cos(Math.PI / 6);
const SIZE = GRID * GRID;
const STEP = 1000 / 60;

/**
 * A field of blocks drawn at the logo's 30 degree angle. It rises into the
 * named shape.
 * Drawing stops as soon as everything is at rest.
 *
 * With `backdrop`, the ground reaches the edges of the whole section and slow waves
 * keep passing through it. It also lifts under the pointer and ripples when pressed. The shape stands where the element just before it is.
 */
export default function BlockField({
  shape,
  palette = "dark",
  zoom = 1,
  backdrop = false,
  className = "",
}: {
  shape: string;
  palette?: keyof typeof palettes;
  zoom?: number;
  backdrop?: boolean;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const build = useRef<((name: string) => void) | null>(null);
  const wanted = useRef(shape);

  useEffect(() => {
    wanted.current = shape;
    build.current?.(shape);
  }, [shape]);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const area = element.closest("section") ?? element;
    const anchor = (backdrop && element.previousElementSibling) || element;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { back, tones } = palettes[palette];
    const bright = palette === "volt" || palette === "paper";

    const height = new Float32Array(SIZE);
    const speed = new Float32Array(SIZE);
    const goal = new Float32Array(SIZE).fill(0.35);
    const wait = new Float32Array(SIZE);
    const next = new Float32Array(SIZE).fill(0.35);
    const colour = new Float32Array(SIZE * 3);
    const paint = new Float32Array(SIZE * 3);
    const nextPaint = new Float32Array(SIZE * 3);
    const fade = new Float32Array(SIZE);
    // 1 where the cell is open ground that the waves may move, 0 where a shape stands.
    const loose = new Float32Array(SIZE).fill(1);
    const nextLoose = new Uint8Array(SIZE).fill(1);

    for (let i = 0; i < SIZE; i++) {
      const x = i % GRID;
      const y = Math.floor(i / GRID);
      const away = Math.hypot(x - GRID / 2 + 0.5, y - GRID / 2 + 0.5) / (GRID / 2);
      fade[i] = Math.max(0, Math.min(1, (1.32 - away) * 1.9));
      for (let k = 0; k < 3; k++) colour[i * 3 + k] = paint[i * 3 + k] = back[k];
    }

    // Back to front, so nearer blocks cover the ones behind.
    const order = Array.from({ length: SIZE }, (_, i) => i).sort((a, b) => (a % GRID) + Math.floor(a / GRID) - (b % GRID) - Math.floor(b / GRID));

    let width = 0;
    let tall = 0;
    let unit = 10;
    let originX = 0;
    let originY = 0;
    let frame = 0;
    let last = 0;
    let visible = false;
    let pointer: { x: number; y: number } | null = null;
    // Where the raised hill under the mouse is now, and how high it stands.
    const hill = { x: 0, y: 0, rise: 0 };
    let ripple: { x: number; y: number; age: number } | null = null;

    /* Backdrop only. The ground outside the shape's own grid, back to front. */
    const floor = backdrop ? document.createElement("canvas") : null;
    let land: { x: number; y: number; light: number; tone: Rgb }[] = [];
    // The shape is built first. The ground wakes up once the page has settled.
    // With reduced motion the hills are simply there, and stay still.
    let clock = still ? 4 : 0;
    let awake = still ? 1 : 0;
    let drops: { x: number; y: number; age: number }[] = [];
    let untilDrop = 90;
    // A device that cannot keep up gets softer blocks first, then a still landscape.
    let ease: 0 | 1 | 2 = 0;
    let late = 0;
    const SPAN = 80;
    const waves = [0, 1, 2].map(() => new Float32Array(SPAN * 4));

    /** How far the waves lift the ground at a place. */
    const swell = (x: number, y: number, light: number) => {
      if (!awake) return 0;
      const sum = (waves[0][x + SPAN] + waves[1][y + SPAN] + waves[2][x + y + SPAN * 2]) / 3;
      let lift = sum > 0 ? sum * sum * 3.4 : 0;
      for (const drop of drops) {
        const gap = Math.hypot(x - drop.x, y - drop.y) - drop.age;
        if (gap > -4 && gap < 4) lift += 2.1 * Math.exp((-gap * gap) / 2.4) * (1 - drop.age / 30);
      }
      return lift * (0.3 + 0.7 * light) * awake;
    };

    // Building colour names is the slowest part of drawing, so near-equal colours share one.
    const names = new Map<number, string>();
    const face = (r: number, g: number, b: number, shade: number) => {
      const key = (((r * shade) >> 1) << 16) | (((g * shade) >> 1) << 8) | ((b * shade) >> 1);
      let name = names.get(key);
      if (!name) {
        name = `rgb(${((key >> 16) & 255) << 1},${((key >> 8) & 255) << 1},${(key & 255) << 1})`;
        names.set(key, name);
      }
      return name;
    };

    /** One block. Its colour moves towards blue as the waves lift it. */
    const block = (x: number, y: number, up: number, r: number, g: number, b: number) => {
      const half = unit * 0.46;
      const lift = Math.max(0, up) * unit * 0.52;
      const cx = originX + (x - y) * unit * COS;
      const cy = originY + (x + y) * unit * 0.5;
      const w = half * 2 * COS;
      const d = half;
      const top = cy - lift;
      if (lift > 0.6) {
        context.fillStyle = face(r, g, b, bright ? 0.82 : 0.62);
        context.beginPath();
        context.moveTo(cx - w, top);
        context.lineTo(cx, top + d);
        context.lineTo(cx, cy + d);
        context.lineTo(cx - w, cy);
        context.fill();
        context.fillStyle = face(r, g, b, bright ? 0.68 : 0.42);
        context.beginPath();
        context.moveTo(cx + w, top);
        context.lineTo(cx, top + d);
        context.lineTo(cx, cy + d);
        context.lineTo(cx + w, cy);
        context.fill();
      }
      context.fillStyle = face(r, g, b, 1);
      context.beginPath();
      context.moveTo(cx, top - d);
      context.lineTo(cx + w, top);
      context.lineTo(cx, top + d);
      context.lineTo(cx - w, top);
      context.fill();
    };

    // The hill is added while drawing, not through the springs, so it keeps up with the mouse.
    const under = (x: number, y: number) => {
      const far = (x - hill.x) ** 2 + (y - hill.y) ** 2;
      return hill.rise > 0.01 && far < 40 ? hill.rise * Math.exp(-far / 7) : 0;
    };

    const cell = (i: number) => {
      const x = i % GRID;
      const y = Math.floor(i / GRID);
      const [r, g, b] = [colour[i * 3], colour[i * 3 + 1], colour[i * 3 + 2]];
      if (!backdrop) {
        if (fade[i] > 0.02 || height[i] >= 0.5) block(x, y, height[i] + under(x, y), r, g, b);
        return;
      }
      const extra = under(x, y) + swell(x, y, fade[i]) * loose[i];
      const glow = Math.min(0.62, extra * 0.17) * loose[i];
      block(x, y, height[i] + extra, r + (27 - r) * glow, g + (85 - g) * glow, b + (255 - b) * glow);
    };

    const draw = () => {
      context.clearRect(0, 0, width, tall);
      if (!floor) {
        for (const i of order) cell(i);
        return;
      }
      for (let i = 0; i < SPAN * 4; i++) {
        waves[0][i] = Math.sin((i - SPAN) * 0.33 + clock * 0.85);
        waves[1][i] = Math.sin((i - SPAN) * 0.27 - clock * 0.65);
        waves[2][i] = Math.sin((i - SPAN * 2) * 0.17 + clock * 0.5);
      }
      if (floor.width) context.drawImage(floor, 0, 0, width, floor.height / (floor.width / width));
      let next = 0;
      // Anything raised by less than a pixel looks flat, and flat ground is already on the floor layer.
      const least = 1 / (unit * 0.52);
      const moved = awake > 0 || hill.rise > 0.01 || ripple;
      for (const { x, y, light, tone } of moved ? land : []) {
        while (next < SIZE && (order[next] % GRID) + Math.floor(order[next] / GRID) <= x + y) cell(order[next++]);
        let up = swell(x, y, light) + under(x, y);
        if (ripple) up += 3.4 * Math.exp(-((Math.hypot(x - ripple.x, y - ripple.y) - ripple.age) ** 2) / 2.2) * (1 - ripple.age / (GRID * 1.5));
        if (up < least) continue;
        const glow = Math.min(0.2 + 0.42 * light, up * 0.17);
        const [r, g, b] = tone;
        block(x, y, up + 0.1, r + (27 - r) * glow, g + (85 - g) * glow, b + (255 - b) * glow);
      }
      while (next < SIZE) cell(order[next++]);
    };

    /** Lays out the ground around the shape and paints the part that never moves. */
    const pave = (ratio: number, reach: number) => {
      if (!floor) return;
      const paintbrush = floor.getContext("2d")!;
      floor.width = element.width;
      floor.height = element.height;
      paintbrush.setTransform(ratio, 0, 0, ratio, 0, 0);
      const middleY = originY + (GRID - 1) * unit * 0.5;
      const lightAt = (x: number, y: number) => {
        const dx = (x - y) * unit * COS;
        const dy = originY + (x + y) * unit * 0.5 - middleY;
        return 0.2 + 0.8 * Math.exp(-(dx * dx + dy * dy * 2.2) / (reach * reach));
      };
      for (let i = 0; i < SIZE; i++) fade[i] = lightAt(i % GRID, Math.floor(i / GRID));
      land = [];
      const w = unit * 0.92 * COS;
      const d = unit * 0.46;
      for (let sum = Math.floor((-originY / unit) * 2) - 2; sum <= ((tall - originY) / unit) * 2 + 10; sum++)
        for (let x = -SPAN + 1; x < SPAN * 3; x++) {
          const y = sum - x;
          const cx = originX + (x - y) * unit * COS;
          if (cx < -unit * 2 || cx > width + unit * 2 || y <= -SPAN || y >= SPAN * 3 || sum <= -SPAN * 2 || sum >= SPAN * 2) continue;
          if (x >= 0 && x < GRID && y >= 0 && y < GRID) continue;
          const light = lightAt(x, y);
          const cy = originY + sum * unit * 0.5;
          const tone = back.map((value, k) => value + (tones[0][k] - value) * light) as Rgb;
          land.push({ x, y, light, tone });
          paintbrush.fillStyle = face(...tone, 1);
          paintbrush.beginPath();
          paintbrush.moveTo(cx, cy - d);
          paintbrush.lineTo(cx + w, cy);
          paintbrush.lineTo(cx, cy + d);
          paintbrush.lineTo(cx - w, cy);
          paintbrush.fill();
        }
    };

    /**
     * Moves everything on by `step`, where 1 is a sixtieth of a second. Using the
     * real time that passed keeps it even on any screen. Returns true while something moves.
     */
    const advance = (step: number) => {
      // The waves never settle. They stop when the section leaves the screen.
      let moving = backdrop && ease < 2;
      if (moving) {
        clock += step / 60;
        awake = Math.max(0, Math.min(1, (clock - 1.4) / 1.8));
        for (const drop of drops) drop.age += 0.2 * step;
        drops = drops.filter((drop) => drop.age < 30);
        if ((untilDrop -= step) <= 0 && land.length) {
          untilDrop = 130 + Math.random() * 120;
          const { x, y } = land[Math.floor(Math.random() * land.length)];
          drops.push({ x, y, age: 0 });
        }
      }
      const drag = 0.8 ** step;
      const blend = 1 - 0.87 ** step;
      if (ripple && (ripple.age += 0.42 * step) > GRID * 1.5) ripple = null;

      const rise = pointer ? 3.8 : 0;
      if (pointer) {
        // A hill that has gone flat starts again under the mouse. Otherwise it glides there.
        const follow = hill.rise < 0.05 ? 1 : 1 - 0.45 ** step;
        const dx = pointer.x - hill.x;
        const dy = pointer.y - hill.y;
        hill.x += dx * follow;
        hill.y += dy * follow;
        if (Math.abs(dx) + Math.abs(dy) > 0.02) moving = true;
      }
      if (Math.abs(rise - hill.rise) > 0.01) {
        hill.rise += (rise - hill.rise) * (1 - 0.8 ** step);
        moving = true;
      } else hill.rise = rise;

      for (let i = 0; i < SIZE; i++) {
        if (wait[i] > 0) {
          moving = true;
          if ((wait[i] -= step) <= 0) {
            goal[i] = next[i];
            loose[i] = nextLoose[i] ? Math.max(loose[i], 0.001) : 0;
            for (let k = 0; k < 3; k++) paint[i * 3 + k] = nextPaint[i * 3 + k];
          }
        }
        if (loose[i] > 0 && loose[i] < 1) loose[i] = Math.min(1, loose[i] + 0.02 * step);
        const x = i % GRID;
        const y = Math.floor(i / GRID);
        let target = goal[i];
        if (ripple) target += 3.4 * Math.exp(-((Math.hypot(x - ripple.x, y - ripple.y) - ripple.age) ** 2) / 2.2) * (1 - ripple.age / (GRID * 1.5));
        speed[i] = (speed[i] + (target - height[i]) * 0.085 * step) * drag;
        height[i] += speed[i] * step;
        if (Math.abs(speed[i]) > 0.004 || Math.abs(target - height[i]) > 0.02) moving = true;
        for (let k = i * 3; k < i * 3 + 3; k++) {
          const gap = paint[k] - colour[k];
          if (Math.abs(gap) > 0.8) {
            colour[k] += gap * blend;
            moving = true;
          }
        }
      }
      return moving || Boolean(ripple);
    };

    const tick = (now: number) => {
      if (backdrop && last && ease < 2) {
        // Counts frames slower than 40 a second. Good frames win the count back.
        const gap = now - last;
        late = gap > 25 && gap < 400 ? late + 1 : Math.max(0, late - 0.5);
        if (late > 24) {
          late = 0;
          ease = ease ? 2 : 1;
          if (ease === 2) element.dataset.calm = "";
          else measure();
        }
      }
      const passed = Math.min(last ? (now - last) / STEP : 1, 4);
      last = now;
      // Long gaps are split, so the springs stay steady after a slow frame.
      const parts = Math.max(1, Math.ceil(passed / 1.25));
      let moving = false;
      for (let part = 0; part < parts; part++) moving = advance(passed / parts);
      draw();
      frame = moving && visible ? requestAnimationFrame(tick) : 0;
      if (!frame) last = 0;
    };

    const wake = () => {
      if (!frame && visible && !still) frame = requestAnimationFrame(tick);
    };

    build.current = (name) => {
      const shapeAt = shapeOf(name);
      for (let i = 0; i < SIZE; i++) {
        const x = i % GRID;
        const y = Math.floor(i / GRID);
        const cell = shapeAt(x, y);
        next[i] = backdrop && !cell.tone ? 0 : cell.h;
        nextLoose[i] = cell.tone ? 0 : 1;
        // The new shape spreads from the middle outwards.
        wait[i] = 1 + Math.hypot(x - GRID / 2, y - GRID / 2) * 1.5;
        const strength = cell.tone ? 1 : fade[i];
        for (let k = 0; k < 3; k++) nextPaint[i * 3 + k] = back[k] + (tones[cell.tone][k] - back[k]) * strength;
      }
      if (still) {
        height.set(next);
        loose.set(nextLoose);
        colour.set(nextPaint);
        draw();
      } else wake();
    };

    const measure = () => {
      // The shape is fitted to the parent. A backdrop then grows to the whole section.
      const place = anchor.getBoundingClientRect();
      const box = element.getBoundingClientRect();
      const foot = backdrop ? area.querySelector(".hero-foot")?.getBoundingClientRect() : undefined;
      width = box.width;
      const whole = box.height;
      tall = foot ? foot.top - box.top : whole;
      // Very large screens get slightly softer blocks in exchange for steady movement.
      const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(7e6 / Math.max(1, width * tall)), ease ? 1 : 2);
      element.width = Math.round(width * ratio);
      element.height = Math.round(whole * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      unit = Math.min(place.width / (GRID * COS * 2), place.height / (GRID + 6)) * zoom;
      originX = place.left - box.left + place.width / 2;
      originY = place.top - box.top + place.height / 2 - (GRID - 1) * unit * 0.5 + unit * 2;
      pave(ratio, GRID * unit * 1.05);
      draw();
    };

    const toGrid = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      const px = (event.clientX - box.left - originX) / (unit * COS);
      const py = (event.clientY - box.top - originY) / (unit * 0.5);
      return { x: (px + py) / 2, y: (py - px) / 2 };
    };
    const inside = (spot: { x: number; y: number }) => backdrop || (spot.x > -3 && spot.y > -3 && spot.x < GRID + 3 && spot.y < GRID + 3);

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const spot = toGrid(event);
      const had = pointer;
      pointer = inside(spot) ? spot : null;
      if (pointer || had) wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };
    const onDown = (event: PointerEvent) => {
      if ((event.target as HTMLElement).closest("a, button, input, label")) return;
      const spot = toGrid(event);
      if (!inside(spot)) return;
      ripple = { ...spot, age: 0 };
      wake();
    };

    const resize = new ResizeObserver(measure);
    resize.observe(element);
    if (backdrop) resize.observe(anchor);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    watch.observe(element);

    const host = area as HTMLElement;
    if (!still && backdrop) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
      host.addEventListener("pointerdown", onDown);
    }
    measure();
    build.current(wanted.current);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
      build.current = null;
    };
  }, [palette, zoom, backdrop]);

  return <canvas ref={canvas} aria-hidden="true" data-shape={shape} className={`block h-full w-full ${className}`} />;
}
