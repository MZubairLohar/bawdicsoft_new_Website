/* Isometric drawing kit. True 30 degree projection, matching the folds in the
   BawdicSoft mark. Works in server components: it only computes SVG paths. */

const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

export function iso(x: number, y: number, z = 0): [number, number] {
  return [(x - y) * COS, (x + y) * SIN - z];
}

export function isoPath(points: [number, number, number?][], close = true) {
  return (
    points
      .map(([x, y, z], index) => {
        const [px, py] = iso(x, y, z ?? 0);
        return `${index ? "L" : "M"}${px.toFixed(2)} ${py.toFixed(2)}`;
      })
      .join("") + (close ? "Z" : "")
  );
}

type BoxProps = {
  at: [number, number, number];
  size: [number, number, number];
  top?: string;
  left?: string;
  right?: string;
  tone?: number;
  className?: string;
};

/** A solid with three visible faces. Defaults to tints of the current colour. */
export function Box({ at: [x, y, z], size: [w, d, h], top, left, right, tone = 1, className }: BoxProps) {
  return (
    <g className={className}>
      <path d={isoPath([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={top ?? "currentColor"} opacity={top ? undefined : tone} />
      <path d={isoPath([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]])} fill={left ?? "currentColor"} opacity={left ? undefined : 0.58 * tone} />
      <path d={isoPath([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]])} fill={right ?? "currentColor"} opacity={right ? undefined : 0.34 * tone} />
    </g>
  );
}

/** A coin or cylinder lying flat. */
export function Disc({
  at: [x, y, z],
  r,
  h,
  top,
  side,
  tone = 1,
  className,
}: {
  at: [number, number, number];
  r: number;
  h: number;
  top?: string;
  side?: string;
  tone?: number;
  className?: string;
}) {
  const [cx, bottom] = iso(x, y, z);
  const cy = bottom - h;
  const rx = r * 1.2247;
  const ry = r * 0.7071;
  return (
    <g className={className}>
      <path d={`M${cx - rx} ${cy}V${cy + h}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy + h}V${cy}Z`} fill={side ?? "currentColor"} opacity={side ? undefined : 0.45 * tone} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={top ?? "currentColor"} opacity={top ? undefined : tone} />
    </g>
  );
}

const glyphs: Record<string, React.ReactNode> = {
  custom: (
    <>
      <Box at={[0, 0, 0]} size={[10, 10, 1.4]} tone={0.5} />
      <Box at={[2.6, 2.6, 2.6]} size={[4.8, 4.8, 4.8]} />
    </>
  ),
  agents: (
    <>
      <Box at={[0, 0, 0]} size={[3, 9, 7.5]} tone={0.5} />
      <Box at={[3.6, 0, 0]} size={[3, 9, 4.6]} tone={0.72} />
      <Box at={[7.2, 0, 0]} size={[3, 9, 1.8]} />
    </>
  ),
  chat: (
    <>
      <Box at={[0, 0, 4]} size={[8, 4.4, 1.5]} tone={0.5} />
      <Box at={[2.4, 5.4, 0]} size={[8, 4.4, 1.5]} />
    </>
  ),
  "ml-nlp": (
    <>
      <Box at={[0, 0, 0]} size={[2.6, 2.6, 3]} tone={0.5} />
      <Box at={[3.6, 0, 0]} size={[2.6, 2.6, 6.4]} />
      <Box at={[0, 3.6, 0]} size={[2.6, 2.6, 5]} tone={0.7} />
      <Box at={[7.2, 0, 0]} size={[2.6, 2.6, 2]} tone={0.5} />
      <Box at={[3.6, 3.6, 0]} size={[2.6, 2.6, 2.4]} tone={0.5} />
      <Box at={[0, 7.2, 0]} size={[2.6, 2.6, 1.4]} tone={0.5} />
    </>
  ),
  token: (
    <>
      <Disc at={[5, 5, 0]} r={4.8} h={1.5} tone={0.5} />
      <Disc at={[5, 5, 2.6]} r={4.8} h={1.5} tone={0.72} />
      <Disc at={[5, 5, 5.2]} r={4.8} h={1.5} />
    </>
  ),
  defi: (
    <>
      <Box at={[0, 0, 0]} size={[10, 10, 1.2]} tone={0.45} />
      <Disc at={[3, 3, 1.4]} r={2.2} h={4.6} tone={0.7} />
      <Disc at={[7, 7, 1.4]} r={2.2} h={2} />
    </>
  ),
  wallet: (
    <>
      <Box at={[2, 1, 2.8]} size={[7.5, 1.2, 5]} />
      <Box at={[0, 2.6, 0]} size={[10.5, 6, 5]} tone={0.6} />
    </>
  ),
  contracts: (
    <>
      <Box at={[0, 0, 0]} size={[10, 10, 1.2]} tone={0.45} />
      <Box at={[1.5, 2, 1.2]} size={[7, 1.2, 8]} />
      <Box at={[1.5, 5.6, 1.2]} size={[7, 1.2, 3.4]} tone={0.7} />
    </>
  ),
  mvp: (
    <>
      <Box at={[0, 0, 0]} size={[4.6, 4.6, 1]} tone={0.35} />
      <Box at={[5.4, 0, 0]} size={[4.6, 4.6, 1]} tone={0.35} />
      <Box at={[0, 5.4, 0]} size={[4.6, 4.6, 1]} tone={0.35} />
      <Box at={[5.4, 5.4, 0]} size={[4.6, 4.6, 4.6]} />
    </>
  ),
  web: (
    <>
      <Box at={[0, 0, 0]} size={[11, 9, 1.1]} tone={0.42} />
      <Box at={[0.8, 0.8, 1.6]} size={[9.4, 1.6, 1]} tone={0.8} />
      <Box at={[0.8, 3.4, 1.6]} size={[4.2, 4.6, 1]} />
      <Box at={[6, 3.4, 1.6]} size={[4.2, 4.6, 2.6]} tone={0.75} />
    </>
  ),
  mobile: (
    <>
      <Box at={[0, 0, 0]} size={[6, 11, 1.2]} tone={0.5} />
      <Box at={[0.8, 1, 2.6]} size={[4.4, 8.6, 0.8]} />
    </>
  ),
  dashboard: (
    <>
      <Box at={[0, 0, 0]} size={[10, 10, 1.1]} tone={0.42} />
      <Box at={[1, 1, 1.1]} size={[2, 3.4, 3]} tone={0.7} />
      <Box at={[4, 1, 1.1]} size={[2, 3.4, 6]} />
      <Box at={[7, 1, 1.1]} size={[2, 3.4, 4.2]} tone={0.85} />
      <Box at={[1, 6, 1.1]} size={[8, 2.8, 0.9]} tone={0.7} />
    </>
  ),
};

export function ServiceGlyph({ slug, className = "h-10 w-10" }: { slug: string; className?: string }) {
  return (
    <svg viewBox="-10 -9 20 20" className={className} aria-hidden="true">
      {glyphs[slug]}
    </svg>
  );
}
