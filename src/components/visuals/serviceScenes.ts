/* One small scene per service, drawn in the logo's 30 degree projection.
   Units are roughly one pixel in a 210 by 160 frame, with 0,0,0 in the middle. */

export type Rgb = [number, number, number];
/** main, light and high carry the drawing. dim is for surfaces, line for outlines. */
export type Tones = { main: Rgb; light: Rgb; high: Rgb; dim: Rgb; line: Rgb };

export type Moment = {
  /** Seconds of movement so far. It only runs while the scene is awake. */
  t: number;
  /** 0 when the panel is at rest, 1 when it is the chosen one. */
  open: number;
  /** The mouse, from -1 to 1 on each axis. 0,0 when it is elsewhere. */
  px: number;
  py: number;
  tones: Tones;
};

type Point = [number, number, number];

const COS = Math.cos(Math.PI / 6);
const clamp = (n: number, low = 0, high = 1) => Math.max(low, Math.min(high, n));
const ease = (n: number) => {
  const x = clamp(n);
  return x * x * (3 - 2 * x);
};
const mix = (a: number, b: number, n: number) => a + (b - a) * n;
const chance = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
const bump = (distance: number, width: number) => Math.exp(-(distance * distance) / (width * width));

export class Pen {
  constructor(private c: CanvasRenderingContext2D) {}

  private at([x, y, z]: Point): [number, number] {
    return [(x - y) * COS, (x + y) * 0.5 - z];
  }

  private ink([r, g, b]: Rgb, shade = 1, alpha = 1) {
    return `rgba(${(r * shade) | 0},${(g * shade) | 0},${(b * shade) | 0},${alpha})`;
  }

  face(points: Point[], tone: Rgb, shade = 1, alpha = 1) {
    this.c.beginPath();
    points.forEach((point, index) => {
      const [x, y] = this.at(point);
      if (index) this.c.lineTo(x, y);
      else this.c.moveTo(x, y);
    });
    this.c.closePath();
    this.c.fillStyle = this.ink(tone, shade, alpha);
    this.c.fill();
  }

  box(x: number, y: number, z: number, w: number, d: number, h: number, tone: Rgb, alpha = 1) {
    const top = z + h;
    if (h > 0.1) {
      this.face([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, top], [x, y + d, top]], tone, 0.8, alpha);
      this.face([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, top], [x + w, y, top]], tone, 0.64, alpha);
    }
    this.face([[x, y, top], [x + w, y, top], [x + w, y + d, top], [x, y + d, top]], tone, 1, alpha);
  }

  line(points: Point[], tone: Rgb, width = 1, alpha = 1, close = false) {
    this.c.beginPath();
    points.forEach((point, index) => {
      const [x, y] = this.at(point);
      if (index) this.c.lineTo(x, y);
      else this.c.moveTo(x, y);
    });
    if (close) this.c.closePath();
    this.c.strokeStyle = this.ink(tone, 1, alpha);
    this.c.lineWidth = width;
    this.c.stroke();
  }

  /** The outline of a box, as it looks on a plan. */
  wire(x: number, y: number, z: number, w: number, d: number, h: number, tone: Rgb, alpha = 1) {
    const top = z + h;
    this.line([[x, y, top], [x + w, y, top], [x + w, y + d, top], [x, y + d, top]], tone, 0.9, alpha, true);
    if (h < 0.1) return;
    this.line([[x, y + d, top], [x, y + d, z], [x + w, y + d, z], [x + w, y, z], [x + w, y, top]], tone, 0.9, alpha);
    this.line([[x + w, y + d, z], [x + w, y + d, top]], tone, 0.9, alpha);
  }

  disc(x: number, y: number, z: number, r: number, h: number, tone: Rgb, alpha = 1) {
    const [cx, base] = this.at([x, y, z]);
    const wide = r * 1.2247;
    const flat = r * 0.7071;
    this.c.fillStyle = this.ink(tone, 0.7, alpha);
    this.c.beginPath();
    this.c.ellipse(cx, base, wide, flat, 0, 0, Math.PI);
    this.c.lineTo(cx - wide, base - h);
    this.c.ellipse(cx, base - h, wide, flat, 0, Math.PI, 0, true);
    this.c.fill();
    this.c.fillStyle = this.ink(tone, 1, alpha);
    this.c.beginPath();
    this.c.ellipse(cx, base - h, wide, flat, 0, 0, Math.PI * 2);
    this.c.fill();
  }

  dot(point: Point, r: number, tone: Rgb, alpha = 1) {
    const [x, y] = this.at(point);
    this.c.fillStyle = this.ink(tone, 1, alpha);
    this.c.beginPath();
    this.c.arc(x, y, r, 0, Math.PI * 2);
    this.c.fill();
  }
}

type Scene = {
  /** The moment shown at rest. */
  start: number;
  /** Seconds until the story repeats. The scene always comes to rest at `start`. */
  loop?: number;
  /** Width and height of the drawing, 210 by 164 unless set. */
  frame?: [number, number];
  draw: (pen: Pen, now: Moment) => void;
};

/* Three groups, for the points of the machine learning scene. */
const centres = [[-30, -8], [12, -30], [16, 24]];
const samples = Array.from({ length: 66 }, (_, i) => {
  const angle = chance(i + 300) * Math.PI * 2;
  const far = Math.sqrt(chance(i + 400)) * 17;
  const [cx, cy] = centres[i % 3];
  return {
    group: i % 3,
    loose: [chance(i) * 104 - 52, chance(i + 100) * 104 - 52, 6 + chance(i + 200) * 46] as Point,
    sorted: [cx + Math.cos(angle) * far, cy + Math.sin(angle) * far, 8 + chance(i + 500) * 26 + (i % 3) * 5] as Point,
  };
});

const codeLines = Array.from({ length: 9 }, (_, i) => ({ from: [0, 8, 8, 16, 16, 8, 0, 8, 8][i], length: 22 + chance(i + 40) * 30 }));
const shares = [0.38, 0.22, 0.16, 0.14, 0.1];
const firstRelease = [[1, 1], [2, 1], [1, 2], [2, 2], [3, 1]];

export const scenes: Record<string, Scene> = {
  // The layers of a product: data, model, logic, screen
  custom: {
    start: 1.2,
    frame: [176, 192],
    draw(pen, { t, open, px, tones }) {
      const gap = 9 + open * 17 + px * 5;
      const low = -gap * 1.5 - 4;
      const at = (level: number) => low + gap * level;
      pen.box(-42, -42, at(0), 84, 84, 3, tones.dim);
      for (let x = -30; x <= 30; x += 15) for (let y = -30; y <= 30; y += 15) pen.dot([x, y, at(0) + 3], 1.3, tones.line);
      const rise = (level: number) => {
        for (let i = 0; i < 5; i++) {
          const along = (t * 0.55 + chance(i + level * 9)) % 1;
          pen.dot([chance(i + level * 20) * 60 - 30, chance(i + level * 31) * 60 - 30, at(level) + 3 + along * (gap - 3)], 1.5, tones.light, open * Math.sin(along * Math.PI));
        }
      };
      rise(0);
      pen.box(-42, -42, at(1), 84, 84, 3, tones.light, 0.94);
      const nodes: Point[] = [[-26, -20, 0], [-26, 20, 0], [2, -28, 0], [2, 0, 0], [2, 28, 0], [28, 0, 0]].map(([x, y]) => [x, y, at(1) + 3]);
      for (const a of [0, 1]) for (const b of [2, 3, 4]) pen.line([nodes[a], nodes[b]], tones.main, 1);
      for (const a of [2, 3, 4]) pen.line([nodes[a], nodes[5]], tones.main, 1);
      for (const node of nodes) pen.dot(node, 2.6, tones.main);
      rise(1);
      pen.box(-42, -42, at(2), 84, 84, 3, tones.main, 0.96);
      rise(2);
      pen.box(-42, -42, at(3), 84, 84, 3, tones.high);
      const top = at(3) + 3;
      pen.box(-35, -35, top, 70, 9, 2, tones.main);
      pen.box(-35, -19, top, 20, 54, 2, tones.dim);
      pen.box(-9, -19, top, 44, 24, 3 + open * (4 + Math.sin(t * 2) * 2), tones.light);
      pen.box(-9, 12, top, 19, 23, 3 + open * (3 + Math.sin(t * 2 + 1) * 2), tones.main);
      pen.box(16, 12, top, 19, 23, 3 + open * (3 + Math.sin(t * 2 + 2) * 2), tones.main);
    },
  },

  // A job handed from step to step
  agents: {
    start: 2,
    loop: 4.67,
    frame: [188, 124],
    draw(pen, { t, open, px, tones }) {
      const count = 5;
      const trip = (t * 1.2) % (count + 0.6);
      const on = Math.min(count - 1, Math.floor(trip));
      const hop = on < count - 1 ? ease((trip - on - 0.35) / 0.65) : 0;
      const place = (i: number) => (i - 2) * 20.5;
      const height = (i: number) => 9 + i * (4 + open * 6.5) + bump(px * 2.6 - (i - 2), 0.9) * 7 * Math.abs(px);
      const level = -26;
      for (let i = 0; i < count; i++) {
        const s = place(i);
        const reached = i <= on;
        pen.box(s - 9, -s - 9, level, 18, 18, height(i), reached ? tones.main : tones.dim);
        if (!reached) pen.wire(s - 9, -s - 9, level, 18, 18, height(i), tones.line, 0.8);
        else if (i < on || hop > 0) {
          const z = level + height(i) + 0.6;
          pen.line([[s - 4, -s, z], [s - 1, -s + 4, z], [s + 5, -s - 4, z]], tones.high, 2);
        }
      }
      const s = mix(place(on), place(Math.min(count - 1, on + 1)), hop);
      const z = level + mix(height(on), height(Math.min(count - 1, on + 1)), hop) + Math.sin(hop * Math.PI) * 26 + 1;
      pen.box(s - 6, -s - 6, z, 12, 12, 12, tones.light);
    },
  },

  // Two people talking, as sound
  chat: {
    start: 0.7,
    frame: [184, 104],
    draw(pen, { t, open, px, tones }) {
      const row = (depth: number, tone: Rgb, turn: number, seed: number) => {
        for (let i = 0; i < 17; i++) {
          const s = (i - 8) * 5.7;
          const wave = Math.abs(Math.sin(t * 3.1 + i * 0.9 + seed) * 0.6 + Math.sin(t * 4.7 + i * 1.7 + seed) * 0.4);
          const shape = bump(i - 8 - px * 7, 5.2);
          const h = 4 + shape * (0.25 + wave) * (14 + open * 34) * (0.3 + 0.7 * turn);
          pen.box(s + depth - 2.1, -s + depth - 2.1, -24, 4.2, 4.2, h, tone);
        }
      };
      const turn = ease(0.5 + Math.sin(t * 0.9) * 0.9);
      row(-15, tones.light, turn, 0);
      row(13, tones.main, 1 - turn, 4);
    },
  },

  // Loose points that turn out to belong together
  "ml-nlp": {
    start: 0,
    frame: [188, 138],
    draw(pen, { t, open, px, py, tones }) {
      const order = 0.12 + ease(open) * 0.88;
      const floor = -30;
      for (let i = -52; i <= 52; i += 13) {
        pen.line([[i, -52, floor], [i, 52, floor]], tones.line, 0.7, 0.45);
        pen.line([[-52, i, floor], [52, i, floor]], tones.line, 0.7, 0.45);
      }
      const colours = [tones.main, tones.light, tones.high];
      centres.forEach(([x, y], group) => {
        pen.disc(x, y, floor, 21 * ease(open), 0.1, colours[group], 0.24 * open);
      });
      const points = samples.map(({ loose, sorted, group }, i) => {
        const float = Math.sin(t * 1.6 + i) * 2.2;
        const point: Point = [mix(loose[0], sorted[0], order), mix(loose[1], sorted[1], order), floor + mix(loose[2], sorted[2], order) + float];
        return { point, group };
      });
      points.sort((a, b) => a.point[0] + a.point[1] - b.point[0] - b.point[1]);
      for (const { point, group } of points) {
        const near = px || py ? bump(Math.hypot((point[0] - point[1]) * COS - px * 92, (point[0] + point[1]) * 0.5 - point[2] - py * 66), 26) : 0;
        pen.line([point, [point[0], point[1], floor]], tones.line, 0.7, 0.5);
        pen.dot(point, 2.7 + near * 3, open > 0.35 || group === 0 ? colours[group] : tones.line);
      }
    },
  },

  // A supply, cut into its shares
  token: {
    start: 1,
    draw(pen, { t, open, px, tones }) {
      const turn = t * 0.32 + px * 0.9;
      const colours = [tones.main, tones.light, tones.high, tones.light, tones.main];
      const slices = 70;
      const parts: { depth: number; draw: () => void }[] = [];
      for (let i = 0; i < slices; i++) {
        const middle = (i + 0.5) / slices;
        let part = 0;
        let sum = shares[0];
        while (middle > sum) sum += shares[++part];
        const edge = [0, ...shares.map((_, k) => shares.slice(0, k + 1).reduce((a, b) => a + b, 0))].some((cut) => Math.abs(cut - middle) < 0.0075 || Math.abs(cut - middle) > 0.9925);
        if (edge) continue;
        const a = turn + (i / slices) * Math.PI * 2;
        const b = turn + ((i + 1.12) / slices) * Math.PI * 2;
        const m = (a + b) / 2;
        const h = 12 + (part % 2 ? 5 : 0) + open * (7 + 9 * Math.sin(t * 1.5 + part * 1.4));
        const z = -18;
        const on = (angle: number, r: number, up: number): Point => [Math.cos(angle) * r, Math.sin(angle) * r, up];
        parts.push({
          depth: Math.cos(m) + Math.sin(m),
          draw: () => {
            const tone = colours[part];
            // Inner wall, seen on the far side. Outer wall, seen on the near side.
            if (Math.cos(m) + Math.sin(m) < 0) pen.face([on(a, 33, z), on(b, 33, z), on(b, 33, z + h), on(a, 33, z + h)], tone, 0.6);
            else pen.face([on(a, 58, z), on(b, 58, z), on(b, 58, z + h), on(a, 58, z + h)], tone, 0.72 + Math.sin(m - 0.8) * 0.1);
            pen.face([on(a, 33, z + h), on(b, 33, z + h), on(b, 58, z + h), on(a, 58, z + h)], tone);
          },
        });
      }
      parts.sort((a, b) => a.depth - b.depth);
      const half = parts.findIndex((part) => part.depth > 0);
      parts.slice(0, half).forEach((part) => part.draw());
      for (let i = 0; i < 4; i++) pen.disc(0, 0, -18 + i * (4 + open * 3.4), 19, 3.4, i % 2 ? tones.light : tones.main);
      pen.disc(0, 0, -18 + 4 * (4 + open * 3.4), 19, 3.4, tones.high);
      parts.slice(half).forEach((part) => part.draw());
    },
  },

  // Two sides of a pool. When one goes up, the other comes down.
  defi: {
    start: 0.8,
    draw(pen, { t, open, px, tones }) {
      const swing = Math.sin(t * 1.1);
      const left = clamp(0.5 + swing * 0.2 * open + px * 0.28, 0.27, 0.92);
      const right = clamp(0.25 / left, 0.27, 0.92);
      const tall = 58;
      const low = -34;
      const tank = (s: number, level: number, tone: Rgb) => {
        pen.box(s - 24, -s - 24, low - 4, 48, 48, 4, tones.dim);
        pen.box(s - 19, -s - 19, low, 38, 38, tall * level, tone);
        const z = low + tall * level;
        pen.line([[s - 11, -s, z], [s + 11, -s, z]], tones.high, 1.6, 0.9);
        pen.wire(s - 19, -s - 19, low, 38, 38, tall, tones.line, 0.9);
      };
      tank(-29, left, tones.main);
      tank(29, right, tones.light);
      const direction = Math.cos(t * 1.1) > 0 ? -1 : 1;
      for (let i = 0; i < 9; i++) {
        const along = (t * 0.5 + i / 9) % 1;
        const s = (direction > 0 ? along : 1 - along) * 58 - 29;
        pen.dot([s, -s, low + tall + 6 + Math.sin(along * Math.PI) * 22], 2.3, i % 3 ? tones.light : tones.high, Math.sin(along * Math.PI) * (0.35 + open * 0.65));
      }
    },
  },

  // Two of three keys release the card
  wallet: {
    start: 2.7,
    loop: 4.8,
    frame: [176, 150],
    draw(pen, { t, open, px, tones }) {
      const cycle = t % 4.8;
      const signed = cycle > 0.6 && cycle < 4.4 ? (cycle > 1.3 ? 2 : 1) : 0;
      const free = ease((cycle - 1.5) / 0.7) - ease((cycle - 4) / 0.6);
      const low = -36;
      pen.box(-46, -30, low, 92, 60, 24, tones.dim);
      pen.wire(-46, -30, low, 92, 60, 24, tones.line, 0.7);
      const top = low + 24;
      pen.face([[-37, -13, top], [37, -13, top], [37, -7, top], [-37, -7, top]], tones.high, 0.5);
      const up = 14 + (10 + 28 * free) * (0.4 + 0.6 * open);
      const lean = px * 3;
      const card = (x: number, z: number): Point => [x + (lean * (z - top)) / 40, -10, z];
      pen.face([card(34, top), [34 + (lean * up) / 40, -14, top + up], [34 + (lean * up) / 40, -10, top + up], card(34, top)], tones.main, 0.6);
      pen.face([[-34 + (lean * up) / 40, -14, top + up], [34 + (lean * up) / 40, -14, top + up], card(34, top + up), card(-34, top + up)], tones.light);
      pen.face([card(-34, top), card(34, top), card(34, top + up), card(-34, top + up)], tones.main);
      const chip = Math.max(top, top + up - 22);
      if (up > 13) pen.face([card(-26, chip), card(-12, chip), card(-12, top + up - 9), card(-26, top + up - 9)], tones.high);
      pen.line([card(0, top + up - 10), card(26, top + up - 10)], tones.light, 2.2);
      [-25, 0, 25].forEach((x, i) => {
        const on = i < signed;
        pen.disc(x, 14, top, 8.5, on ? 6 : 2, on ? tones.main : tones.line);
        if (on) pen.line([[x - 3, 14, top + 6.4], [x - 1, 17, top + 6.4], [x + 4, 11, top + 6.4]], tones.high, 1.8);
      });
    },
  },

  // Every line is read before anything goes live
  contracts: {
    start: 2.1,
    loop: 4.5,
    frame: [192, 168],
    draw(pen, { t, open, py, tones }) {
      const pass = clamp(((t * 0.3) % 1.35) + py * 0.2, 0, 1.15);
      const low = -18;
      pen.box(-37 + 9, -52 + 9, low - 12 - open * 8, 74, 104, 2.5, tones.dim, 0.75);
      pen.box(-37 + 4.5, -52 + 4.5, low - 6 - open * 4, 74, 104, 2.5, tones.light, 0.55);
      pen.box(-37, -52, low, 74, 104, 2.5, tones.dim);
      pen.wire(-37, -52, low, 74, 104, 2.5, tones.line, 0.6);
      const z = low + 2.5;
      const scan = -46 + pass * 92;
      codeLines.forEach(({ from, length }, i) => {
        const y = -43 + i * 10.4;
        const read = y + 3 < scan;
        const lift = 2 + bump(y + 3 - scan, 11) * (5 + open * 13);
        pen.box(-29 + from, y, z, length, 5, lift, read ? (i % 3 === 0 ? tones.high : tones.main) : tones.line);
        if (read) pen.dot([31, y + 2.5, z + 1], 2.3, tones.light);
      });
      if (pass < 1.05) {
        pen.face([[-44, scan, z], [44, scan, z], [44, scan, z + 30 * (0.4 + open * 0.6)], [-44, scan, z + 30 * (0.4 + open * 0.6)]], tones.light, 1, 0.26);
        pen.line([[-44, scan, z], [44, scan, z]], tones.light, 1.8);
      }
    },
  },

  // Many ideas on the plan, five of them built first
  mvp: {
    start: 2.6,
    loop: 4.8,
    frame: [206, 150],
    draw(pen, { t, open, px, tones }) {
      const cycle = t % 4.8;
      const low = -22;
      pen.box(-56, -56, low - 3, 112, 112, 3, tones.dim, 0.6);
      for (let sum = 0; sum <= 6; sum++)
        for (let a = 0; a < 4; a++) {
          const b = sum - a;
          if (b < 0 || b > 3) continue;
          const x = -52 + a * 27;
          const y = -52 + b * 27;
          const turn = firstRelease.findIndex(([m, n]) => m === a && n === b);
          pen.wire(x, y, low, 23, 23, turn < 0 ? 5 : 0, tones.line, 0.85);
          if (turn < 0) continue;
          const landed = ease((cycle - 0.25 - turn * 0.32) / 0.5) * (1 - ease((cycle - 4.3) / 0.45));
          const tall = turn === 0 ? 30 : 13 + ((turn * 7) % 12);
          const tone = [tones.main, tones.light, tones.main, tones.high, tones.light][turn];
          if (landed > 0.01) pen.box(x, y, low + (1 - landed) * 52, 23, 23, tall * (0.6 + open * 0.4) + bump(px * 2 - (a - b) * 0.6, 0.8) * 8 * Math.abs(px), tone, landed);
        }
    },
  },

  // One page, rearranging itself for the width it has
  web: {
    start: 0,
    draw(pen, { t, open, px, tones }) {
      const narrow = ease(0.5 - Math.cos(t * 1.1) * 0.75 * open - px * 0.8 - (1 - open) * 0.5);
      const low = -14;
      const half = mix(64, 29, narrow);
      pen.box(-half, -48, low - 4, half * 2, 96, 4, tones.dim);
      pen.wire(-half, -48, low - 4, half * 2, 96, 4, tones.line, 0.7);
      pen.box(-half, -48, low, half * 2, 9, 3, tones.high);
      const blocks: { wide: number[]; slim: number[]; h: number; tone: Rgb }[] = [
        { wide: [-58, -33, 70, 32], slim: [-23, -34, 46, 20], h: 9, tone: tones.main },
        { wide: [18, -33, 40, 32], slim: [-23, -10, 46, 9], h: 5, tone: tones.light },
        { wide: [-58, 6, 35, 34], slim: [-23, 3, 46, 11], h: 7, tone: tones.light },
        { wide: [-17, 6, 35, 34], slim: [-23, 18, 46, 11], h: 12, tone: tones.main },
        { wide: [23, 6, 35, 34], slim: [-23, 33, 46, 11], h: 7, tone: tones.light },
      ];
      for (const { wide, slim, h, tone } of blocks) {
        const [x, y, w, d] = wide.map((value, i) => mix(value, slim[i], narrow));
        pen.box(x, y, low, w, d, h * (0.6 + open * 0.6) + Math.sin(narrow * Math.PI) * 7, tone);
      }
    },
  },

  // The parts of an app, lifted off the phone
  mobile: {
    start: 0.5,
    frame: [186, 156],
    draw(pen, { t, open, px, tones }) {
      const low = -26 - open * 6;
      const lift = open * 15 + px * 5 + 2;
      pen.box(-31, -56, low, 62, 112, 6, tones.high);
      pen.box(-27, -52, low + 6, 54, 104, 0.2, tones.dim);
      const screen = low + 6.2;
      const step = 24;
      const slide = (t * 9) % step;
      for (let i = -1; i < 4; i++) {
        const y = -28 + i * step - slide + step;
        const shown = ease((y + 34) / 12) * (1 - ease((y - 24) / 14));
        if (shown <= 0.02) continue;
        pen.box(-22, y, screen + lift * 0.75, 44, 18, 3, (Math.round(i + Math.floor((t * 9) / step)) & 1) ? tones.light : tones.main, shown);
        pen.line([[-6, y + 6, screen + lift * 0.75 + 3], [14, y + 6, screen + lift * 0.75 + 3]], tones.high, 1.8, shown);
        pen.line([[-6, y + 12, screen + lift * 0.75 + 3], [6, y + 12, screen + lift * 0.75 + 3]], tones.high, 1.4, shown * 0.6);
        pen.disc(-14, y + 9, screen + lift * 0.75 + 3, 4, 0.1, tones.high, shown);
      }
      pen.box(-24, -50, screen + lift * 1.15, 48, 13, 3, tones.main);
      pen.box(-24, 37, screen + lift * 1.7, 48, 12, 4 + Math.sin(t * 2.4) * 1.4 * open, tones.light);
    },
  },

  // Numbers that react when something happens
  dashboard: {
    start: 0.4,
    frame: [190, 156],
    draw(pen, { t, open, px, tones }) {
      const low = -26;
      pen.box(-58, -34, low - 4, 116, 70, 4, tones.dim);
      const rows = [tones.high, tones.light, tones.main];
      const tops: Point[] = [];
      rows.forEach((tone, row) => {
        for (let i = 0; i < 8; i++) {
          const x = -53 + i * 13.6;
          const y = -28 + row * 21;
          const wave = 0.5 + 0.5 * Math.sin(i * 0.75 - t * 1.5 + row * 1.3);
          const h = 5 + (i * 1.7 + wave * 20) * (0.45 + open * 0.55) + bump(i - 3.5 - px * 4, 1.5) * 16 * Math.min(1, Math.abs(px) * 4);
          if (row === 0) tops.push([x + 4.5, y + 6, low + h + 20]);
          pen.box(x, y, low, 9, 12, h, tone);
        }
      });
      pen.line(tops, tones.light, 2, open);
      const lead = tops[Math.floor((t * 2.2) % 8)];
      if (lead) pen.dot(lead, 3.4, tones.main, open);
    },
  },
};
