/* Shapes for BlockField. Each is a height map on a 24 by 24 grid.
   Tone 0 is the ground, 1 the main colour, 2 its light tint, 3 the highlight. */

export const GRID = 24;

export type Cell = { h: number; tone: number };

/** x, y, width, depth, height, tone. Later blocks overwrite earlier ones. */
type Block = [number, number, number, number, number, number];

const C = GRID / 2 - 0.5;

function blocks(list: Block[]) {
  return (x: number, y: number): Cell => {
    let cell: Cell = { h: 0.35, tone: 0 };
    for (const [bx, by, w, d, h, tone] of list) if (x >= bx && x < bx + w && y >= by && y < by + d) cell = { h, tone };
    return cell;
  };
}

const ground: Cell = { h: 0.35, tone: 0 };
const radius = (x: number, y: number, cx = C, cy = C) => Math.hypot(x - cx, y - cy);

/** The same number every time for the same place. */
const chance = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

const team = [[2, 2, 7], [10, 2, 5], [18, 2, 8], [2, 10, 6], [18, 10, 5], [2, 18, 8], [10, 18, 4]].map(
  ([x, y, h], index): Block => [x, y, 4, 4, h, index % 3 === 1 ? 2 : index % 3 === 2 ? 3 : 1],
);
const table: Block = [8, 8, 8, 8, 1.6, 2];
const lone = (x: number, y: number) => x >= 8 && x < 11 && y >= 8 && y < 11;
const tiles = [0, 1, 2].flatMap((a) => [0, 1, 2].map((b): Block => [2 + a * 7, 2 + b * 7, 6, 6, 5, 2])).filter((_, index) => index !== 4);

const shapes: Record<string, (x: number, y: number) => Cell> = {
  // About: one small studio, then everything that grew around it
  studio: (x, y) => (lone(x, y) ? { h: 5, tone: 3 } : ground),
  company: (x, y) => (lone(x, y) ? { h: 12, tone: 3 } : skyline("team of 22")(x, y)),
  // Careers: a table with one free place
  seat: blocks([table, ...team, [18, 18, 4, 4, 1, 1], [19, 19, 2, 2, 0.35, 0]]),
  // Case studies: a tangle, then the same blocks in order
  tangle: (x, y) => {
    const a = Math.floor(x / 2);
    const b = Math.floor(y / 2);
    const n = chance(a, b);
    if (radius(x, y) > 10.5 || n < 0.42) return ground;
    return { h: chance(b, a) * 11 + 0.8, tone: n > 0.88 ? 3 : n > 0.66 ? 1 : 2 };
  },
  solved: blocks([[3, 3, 3, 18, 2.5, 2], [8, 3, 3, 18, 4.5, 1], [13, 3, 3, 18, 7, 1], [18, 3, 3, 18, 10, 3]]),
  // Not found: a missing piece, then the piece
  gap: blocks(tiles),
  found: blocks([...tiles, [9, 9, 6, 6, 9, 1]]),
  // Steps of a task, climbing away from the viewer
  agents: blocks([[2, 4, 5, 16, 11, 2], [8, 4, 4, 16, 7.5, 1], [13, 4, 4, 16, 4.5, 1], [18, 4, 4, 16, 2, 1], [3, 9, 3, 6, 14, 3]]),
  // Two speech bubbles
  chat: blocks([[2, 2, 14, 7, 5, 1], [3, 9, 3, 2, 3, 1], [5, 5, 1, 1, 8, 3], [8, 5, 1, 1, 8, 3], [11, 5, 1, 1, 8, 3], [8, 13, 14, 7, 5, 3], [18, 20, 3, 2, 3, 3]]),
  // A spark
  custom: (x, y) => {
    const a = Math.sqrt(Math.abs(x - C)) + Math.sqrt(Math.abs(y - C));
    if (a > 3.35) return ground;
    return a < 1.7 ? { h: 12, tone: 3 } : { h: 9 - a * 1.7, tone: a < 2.6 ? 2 : 1 };
  },
  // Clusters found in data
  "ml-nlp": (x, y) => {
    const hills = [[6.5, 7, 9, 1], [17, 9, 12, 3], [10, 17.5, 7, 2]] as const;
    let best = ground;
    for (const [cx, cy, top, tone] of hills) {
      const h = top * Math.exp(-(radius(x, y, cx, cy) ** 2) / 9);
      if (h > 0.9 && h > best.h) best = { h, tone };
    }
    return best;
  },
  // A coin with a raised rim
  token: (x, y) => {
    const r = radius(x, y);
    if (r > 10.6) return ground;
    if (r > 8.6) return { h: 7.5, tone: 2 };
    return r < 3.2 ? { h: 8.5, tone: 3 } : { h: 4.5, tone: 1 };
  },
  // Two linked rings
  defi: (x, y) => {
    const a = radius(x, y, 8, 8);
    const b = radius(x, y, 15, 15);
    const inA = a > 4 && a < 7.2;
    const inB = b > 4 && b < 7.2;
    if (inA && inB) return { h: 9, tone: 2 };
    if (inA) return { h: 6, tone: 1 };
    return inB ? { h: 6, tone: 3 } : ground;
  },
  wallet: blocks([[2, 5, 20, 15, 5, 1], [2, 5, 20, 3, 8, 2], [15, 11, 7, 5, 8, 3]]),
  // A document with lines of text
  contracts: blocks([[4, 1, 16, 22, 3, 1], [6, 4, 8, 2, 6, 3], [6, 8, 12, 1, 5, 2], [6, 11, 12, 1, 5, 2], [6, 14, 9, 1, 5, 2], [14, 18, 4, 3, 8, 3]]),
  // One finished thing among plans
  mvp: blocks([[2, 2, 6, 6, 0.9, 2], [16, 2, 6, 6, 0.9, 2], [2, 16, 6, 6, 0.9, 2], [16, 16, 6, 6, 0.9, 2], [8, 8, 8, 8, 9, 1], [10, 10, 4, 4, 12.5, 3]]),
  // A browser window
  web: blocks([[1, 2, 22, 20, 1.6, 1], [1, 2, 22, 3, 4, 3], [2, 6, 5, 15, 3.6, 2], [8, 6, 14, 6, 6, 1], [8, 13, 6, 8, 7.5, 3], [15, 13, 7, 8, 4, 2]]),
  mobile: blocks([[6, 0, 12, 24, 3.5, 1], [7, 3, 10, 7, 7, 3], [7, 11, 10, 3, 5.5, 2], [7, 15, 10, 3, 5.5, 2], [10, 20, 4, 2, 5.5, 3]]),
  // A bar chart over a table
  dashboard: blocks([[1, 1, 22, 22, 0.9, 1], [2, 3, 3, 9, 3, 2], [6, 3, 3, 9, 5, 2], [10, 3, 3, 9, 4.2, 2], [14, 3, 3, 9, 8, 2], [18, 3, 4, 9, 11.5, 3], [2, 15, 20, 2, 2.4, 2], [2, 19, 20, 2, 2.4, 2]]),
};

/** Ideas nobody planned for still build something: a skyline of their own. */
function skyline(seed: string) {
  let hash = 2166136261;
  for (const letter of seed) hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619);
  return (x: number, y: number): Cell => {
    const bx = Math.floor(x / 4);
    const by = Math.floor(y / 4);
    let n = Math.imul(hash ^ (bx * 73856093) ^ (by * 19349663), 2654435761);
    n = (n ^ (n >>> 15)) >>> 0;
    if (x % 4 === 3 || y % 4 === 3 || radius(x, y) > 11) return ground;
    const level = n % 11;
    return level < 3 ? { h: 0.9, tone: 1 } : { h: level, tone: level > 8 ? 3 : level % 2 ? 1 : 2 };
  };
}

export function shapeOf(name: string) {
  return shapes[name] ?? skyline(name);
}
