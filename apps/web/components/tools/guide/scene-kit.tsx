import type { ReactNode } from "react";

/**
 * Drawing blocks for the tool-page illustrations (see tool-scenes.tsx). They
 * are plain SVG groups centred on (x, y), coloured with the `--scene-*` and
 * `--brand-*` variables, so one drawing works for red PDF tools, blue image
 * tools, light mode and dark mode, and weighs almost nothing.
 */

export const BRAND = "var(--brand-500)";
export const SOFT = "var(--scene-soft)";
export const MID = "var(--scene-mid)";
export const PAPER = "var(--scene-paper)";
export const LINE = "var(--scene-line)";
export const EDGE = "var(--scene-edge)";
export const INK = "var(--scene-ink)";
/** Labels written straight on the backdrop (not on paper), so they flip with the theme. */
export const TEXT = "var(--scene-text)";
export const TEXT_BRAND = "var(--scene-text-brand)";
export const GOOD = "#16a34a";
export const BAD = "#dc2626";
export const SUN = "#fbbf24";

interface Pos {
  x?: number;
  y?: number;
}

const at = (x = 0, y = 0, extra = "") => `translate(${x} ${y})${extra ? ` ${extra}` : ""}`;

export function Txt({
  x = 0,
  y = 0,
  t,
  s = 11,
  fill = INK,
  weight = 700,
}: Pos & { t: string; s?: number; fill?: string; weight?: number }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={s}
      fontWeight={weight}
      fill={fill}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily="Arial, Helvetica, sans-serif"
      direction="ltr"
    >
      {t}
    </text>
  );
}

export function Chip({
  x,
  y,
  t,
  kind = "solid",
  s = 11,
}: Pos & { t: string; kind?: "solid" | "soft" | "good" | "ink"; s?: number }) {
  const w = t.length * s * 0.6 + s * 1.5;
  const h = s * 1.8;
  const fill = { solid: BRAND, soft: PAPER, good: GOOD, ink: "var(--scene-ink)" }[kind];
  const color = kind === "soft" ? INK : kind === "ink" ? PAPER : "#fff";
  return (
    <g transform={at(x, y)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={kind === "soft" ? EDGE : "none"} />
      <Txt t={t} s={s} fill={color} y={0.5} />
    </g>
  );
}

/** A landscape picture; `face` draws a portrait instead, `logo` a shape on a see-through background. */
export function Photo({
  x,
  y,
  w = 100,
  h = 72,
  kind = "land",
  rot = 0,
  flip = false,
  border = true,
}: Pos & { w?: number; h?: number; kind?: "land" | "face" | "logo" | "logo-white" | "shot"; rot?: number; flip?: boolean; border?: boolean }) {
  const l = -w / 2;
  const t = -h / 2;
  const px = (n: number) => l + n * w;
  const py = (n: number) => t + n * h;
  const m = Math.min(w, h);
  return (
    <g transform={at(x, y, `rotate(${rot})${flip ? " scale(-1 1)" : ""}`)}>
      {border && <rect x={l - 4} y={t - 4} width={w + 8} height={h + 8} rx={7} fill={PAPER} stroke={EDGE} className="scene-shadow" />}
      {kind === "land" && (
        <>
          <rect x={l} y={t} width={w} height={h} rx={4} fill={SOFT} />
          <circle cx={px(0.76)} cy={py(0.28)} r={m * 0.11} fill={SUN} />
          <path d={`M${l} ${py(0.78)} L${px(0.3)} ${py(0.36)} L${px(0.56)} ${py(0.74)} L${px(0.7)} ${py(0.55)} L${px(1)} ${py(0.86)} V${py(0.95)} Q${px(1)} ${py(1)} ${px(1) - 4} ${py(1)} H${l + 4} Q${l} ${py(1)} ${l} ${py(0.95)} Z`} fill={MID} />
          <path d={`M${l} ${py(0.92)} L${px(0.18)} ${py(0.7)} L${px(0.46)} ${py(1)} H${l + 4} Q${l} ${py(1)} ${l} ${py(0.94)} Z`} fill={BRAND} />
        </>
      )}
      {kind === "face" && (
        <>
          <rect x={l} y={t} width={w} height={h} rx={4} fill={SOFT} />
          <circle cx={0} cy={py(0.4)} r={m * 0.17} fill={BRAND} />
          <path d={`M${px(0.5) - m * 0.32} ${py(1)} a${m * 0.32} ${m * 0.3} 0 0 1 ${m * 0.64} 0 Z`} fill={MID} />
        </>
      )}
      {(kind === "logo" || kind === "logo-white") && (
        <>
          <rect x={l} y={t} width={w} height={h} rx={4} fill={kind === "logo" ? "url(#scene-checker)" : "#fff"} />
          <circle cx={-m * 0.12} cy={0} r={m * 0.24} fill={BRAND} />
          <path d={`M${m * 0.02} ${m * 0.22} L${m * 0.24} ${-m * 0.24} L${m * 0.42} ${m * 0.22} Z`} fill={SUN} />
        </>
      )}
      {kind === "shot" && (
        <>
          <rect x={l} y={t} width={w} height={h} rx={4} fill={SOFT} />
          <rect x={l} y={t} width={w} height={h * 0.16} rx={3} fill={MID} />
          <rect x={px(0.08)} y={py(0.28)} width={w * 0.38} height={h * 0.58} rx={3} fill={PAPER} />
          <rect x={px(0.54)} y={py(0.3)} width={w * 0.38} height={h * 0.09} rx={2} fill={BRAND} />
          <rect x={px(0.54)} y={py(0.48)} width={w * 0.32} height={h * 0.06} rx={2} fill={LINE} />
          <rect x={px(0.54)} y={py(0.62)} width={w * 0.36} height={h * 0.06} rx={2} fill={LINE} />
          <rect x={px(0.54)} y={py(0.76)} width={w * 0.24} height={h * 0.06} rx={2} fill={LINE} />
        </>
      )}
    </g>
  );
}

/** A sheet of paper with a folded corner. Everything on it is optional. */
export function Doc({
  x,
  y,
  w = 72,
  h = 94,
  rot = 0,
  lines = 5,
  head = true,
  pic = false,
  num,
  tag,
  dim = false,
  tone = "brand",
  flip = false,
  children,
}: Pos & {
  w?: number;
  h?: number;
  rot?: number;
  lines?: number;
  head?: boolean;
  /** Puts a photo in the upper half. */
  pic?: boolean;
  /** Page number printed at the bottom. */
  num?: string | number;
  /** Coloured label across the lower corner, e.g. "PDF". */
  tag?: string;
  dim?: boolean;
  tone?: "brand" | "ink";
  flip?: boolean;
  children?: ReactNode;
}) {
  const l = -w / 2;
  const t = -h / 2;
  const f = Math.min(w, h) * 0.2;
  const pad = w * 0.14;
  const gap = Math.max(6, h * 0.095);
  const top = t + h * (pic ? 0.56 : head ? 0.32 : 0.2);
  return (
    <g transform={at(x, y, `rotate(${rot})${flip ? " scale(-1 1)" : ""}`)} opacity={dim ? 0.4 : 1}>
      <path
        d={`M${l + 5} ${t} H${-l - f} L${-l} ${t + f} V${-t - 5} Q${-l} ${-t} ${-l - 5} ${-t} H${l + 5} Q${l} ${-t} ${l} ${-t - 5} V${t + 5} Q${l} ${t} ${l + 5} ${t} Z`}
        fill={PAPER}
        stroke={EDGE}
        className="scene-shadow"
      />
      <path d={`M${-l - f} ${t} V${t + f - 3} Q${-l - f} ${t + f} ${-l - f + 3} ${t + f} H${-l} Z`} fill={LINE} />
      {head && !pic && <rect x={l + pad} y={t + h * 0.15} width={w * 0.42} height={h * 0.065} rx={2} fill={tone === "brand" ? BRAND : MID} />}
      {pic && <Photo x={0} y={t + h * 0.33} w={w - pad * 2} h={h * 0.3} border={false} />}
      {Array.from({ length: lines }, (_, i) => {
        const ly = top + i * gap;
        if (ly > -t - h * (num !== undefined || tag ? 0.2 : 0.08)) return null;
        return <rect key={i} x={l + pad} y={ly} width={(w - pad * 2) * (i % 3 === 2 ? 0.62 : i % 3 === 1 ? 0.9 : 1)} height={Math.max(2.5, h * 0.034)} rx={1.5} fill={LINE} />;
      })}
      {num !== undefined && <Txt x={0} y={-t - h * 0.1} t={String(num)} s={Math.max(9, h * 0.13)} fill={BRAND} />}
      {tag && (
        <g transform={at(0, -t - h * 0.13)}>
          <rect x={-w * 0.32} y={-h * 0.085} width={w * 0.64} height={h * 0.17} rx={3} fill={BRAND} />
          <Txt t={tag} s={h * 0.115} fill="#fff" y={0.5} />
        </g>
      )}
      {children}
    </g>
  );
}

/** Several sheets behind each other. */
export function Stack({ x, y, n = 3, w = 66, h = 86, tag, pic }: Pos & { n?: number; w?: number; h?: number; tag?: string; pic?: boolean }) {
  return (
    <g transform={at(x, y)}>
      {Array.from({ length: n }, (_, i) => {
        const k = n - 1 - i;
        return <Doc key={i} x={k * 7 - (n - 1) * 3.5} y={-k * 6 + (n - 1) * 3} w={w} h={h} tag={k === 0 ? tag : undefined} pic={k === 0 && pic} lines={k === 0 ? 5 : 0} />;
      })}
    </g>
  );
}

export function ArrowDot({ x, y, flip = false, r = 15, turn = 0 }: Pos & { flip?: boolean; r?: number; turn?: number }) {
  return (
    <g transform={at(x, y, `rotate(${turn})${flip ? " scale(-1 1)" : ""}`)}>
      <circle r={r} fill={BRAND} className="scene-shadow" />
      <path d={`M${-r * 0.4} 0 H${r * 0.36} M${r * 0.02} ${-r * 0.36} L${r * 0.4} 0 L${r * 0.02} ${r * 0.36}`} stroke="#fff" strokeWidth={r * 0.17} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

/** Dashed connector; the dashes drift slowly along the path. */
export function Flow({ d }: { d: string }) {
  return <path d={d} fill="none" stroke={BRAND} strokeWidth={2.2} strokeLinecap="round" strokeDasharray="2 7" className="scene-flow" />;
}

export function Mark({ x, y, ok = true, r = 10 }: Pos & { ok?: boolean; r?: number }) {
  return (
    <g transform={at(x, y)}>
      <circle r={r + 1.5} fill={PAPER} />
      <circle r={r} fill={ok ? GOOD : BAD} />
      <path
        d={ok ? `M${-r * 0.42} ${r * 0.04} L${-r * 0.1} ${r * 0.36} L${r * 0.44} ${-r * 0.3}` : `M${-r * 0.34} ${-r * 0.34} L${r * 0.34} ${r * 0.34} M${r * 0.34} ${-r * 0.34} L${-r * 0.34} ${r * 0.34}`}
        stroke="#fff"
        strokeWidth={r * 0.22}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}

export function Cursor({ x, y }: Pos) {
  return (
    <g transform={at(x, y)}>
      <path className="scene-float" d="M0 0 L0 19 L5 14.6 L8.4 22 L12 20.4 L8.7 13.2 L15 12.6 Z" fill={INK} stroke={PAPER} strokeWidth={1.6} strokeLinejoin="round" />
    </g>
  );
}

/** Crop frame with corner handles. */
export function Frame({ x, y, w, h }: Pos & { w: number; h: number }) {
  const l = -w / 2;
  const t = -h / 2;
  return (
    <g transform={at(x, y)}>
      <g className="scene-breathe">
        <rect x={l} y={t} width={w} height={h} fill="none" stroke={BRAND} strokeWidth={2} strokeDasharray="6 4" />
        {[[l, t], [-l, t], [l, -t], [-l, -t]].map(([cx, cy]) => (
          <rect key={`${cx},${cy}`} x={cx - 4.5} y={cy - 4.5} width={9} height={9} rx={2} fill={PAPER} stroke={BRAND} strokeWidth={2.2} />
        ))}
      </g>
    </g>
  );
}

export function Slider({ x, y, w = 110, v = 0.5 }: Pos & { w?: number; v?: number }) {
  return (
    <g transform={at(x, y)}>
      <rect x={-w / 2} y={-3} width={w} height={6} rx={3} fill={LINE} />
      <rect x={-w / 2} y={-3} width={w * v} height={6} rx={3} fill={BRAND} />
      <circle cx={-w / 2 + w * v} r={8} fill={PAPER} stroke={BRAND} strokeWidth={3} className="scene-shadow" />
    </g>
  );
}

export function Zip({ x, y, s = 1 }: Pos & { s?: number }) {
  return (
    <g transform={at(x, y, `scale(${s})`)}>
      <path d="M-40 -26 Q-40 -32 -34 -32 H-12 L-4 -23 H34 Q40 -23 40 -17 V26 Q40 32 34 32 H-34 Q-40 32 -40 26 Z" fill={BRAND} className="scene-shadow" />
      <path d="M-40 -12 H40 V26 Q40 32 34 32 H-34 Q-40 32 -40 26 Z" fill={MID} />
      {[-9, -2, 5, 12, 19].map((zy, i) => (
        <rect key={zy} x={i % 2 ? 0 : -5} y={zy} width={5} height={5} fill={PAPER} />
      ))}
      <Txt x={22} y={21} t="ZIP" s={11} fill="#fff" />
    </g>
  );
}

/** Browser window; children are drawn relative to the centre of its content area. */
export function Browser({ x, y, w = 200, h = 130, children }: Pos & { w?: number; h?: number; children?: ReactNode }) {
  return (
    <g transform={at(x, y)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={9} fill={PAPER} stroke={EDGE} className="scene-shadow" />
      <path d={`M${-w / 2} ${-h / 2 + 18} V${-h / 2 + 9} Q${-w / 2} ${-h / 2} ${-w / 2 + 9} ${-h / 2} H${w / 2 - 9} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 9} V${-h / 2 + 18} Z`} fill={LINE} />
      {[BRAND, SUN, GOOD].map((c, i) => (
        <circle key={c} cx={-w / 2 + 12 + i * 10} cy={-h / 2 + 9} r={3} fill={c} />
      ))}
      <rect x={-w / 2 + 44} y={-h / 2 + 5} width={w * 0.5} height={8} rx={4} fill={PAPER} />
      <g transform={at(0, 9)}>{children}</g>
    </g>
  );
}

export function Phone({ x, y, w = 58, h = 108, rot = 0, children }: Pos & { w?: number; h?: number; rot?: number; children?: ReactNode }) {
  return (
    <g transform={at(x, y, `rotate(${rot})`)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={INK} className="scene-shadow" />
      <rect x={-w / 2 + 4} y={-h / 2 + 4} width={w - 8} height={h - 8} rx={7} fill={PAPER} />
      <rect x={-8} y={-h / 2 + 7} width={16} height={3.4} rx={1.7} fill={INK} />
      {children}
    </g>
  );
}

export function Envelope({ x, y, s = 1 }: Pos & { s?: number }) {
  return (
    <g transform={at(x, y, `scale(${s})`)}>
      <rect x={-50} y={-32} width={100} height={64} rx={7} fill={PAPER} stroke={EDGE} className="scene-shadow" />
      <path d="M-49 -28 L0 8 L49 -28" fill="none" stroke={BRAND} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-48 29 L-14 -2 M48 29 L14 -2" stroke={LINE} strokeWidth={2.4} />
    </g>
  );
}

export function Printer({ x, y, children }: Pos & { children?: ReactNode }) {
  return (
    <g transform={at(x, y)}>
      <Doc x={0} y={-36} w={58} h={50} lines={3} head={false} />
      <rect x={-52} y={-22} width={104} height={50} rx={8} fill={INK} className="scene-shadow" />
      <circle cx={38} cy={-9} r={3.4} fill={GOOD} />
      <rect x={-36} y={2} width={72} height={8} rx={3} fill={PAPER} opacity={0.35} />
      <g transform={at(0, 36)}>
        {children ?? <Doc w={62} h={52} lines={3} head={false} />}
      </g>
    </g>
  );
}

export function Lens({ x, y, r = 26, children }: Pos & { r?: number; children?: ReactNode }) {
  return (
    <g transform={at(x, y)} className="scene-shadow">
      <path d={`M${r * 0.7} ${r * 0.7} L${r * 1.45} ${r * 1.45}`} stroke={INK} strokeWidth={r * 0.26} strokeLinecap="round" />
      <circle r={r} fill={PAPER} stroke={BRAND} strokeWidth={r * 0.15} />
      {children}
    </g>
  );
}

export function Shield({ x, y, s = 1 }: Pos & { s?: number }) {
  return (
    <g transform={at(x, y, `scale(${s})`)} className="scene-shadow">
      <path d="M0 -24 L20 -16 V1 C20 14 10 21 0 26 C-10 21 -20 14 -20 1 V-16 Z" fill={GOOD} />
      <path d="M-8 1 L-2 7.5 L9 -6" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

export function Padlock({ x, y, s = 1, fill = BRAND }: Pos & { s?: number; fill?: string }) {
  return (
    <g transform={at(x, y, `scale(${s})`)}>
      <path d="M-8 -3 V-9 A8 8 0 0 1 8 -9 V-3" fill="none" stroke={INK} strokeWidth={3.6} />
      <rect x={-12} y={-4} width={24} height={19} rx={4} fill={fill} />
      <circle cy={5} r={2.8} fill="#fff" />
    </g>
  );
}

/** Small document label like a luggage tag: a row with a coloured key and a grey value. */
export function Field({ x, y, w = 96, filled = true, gone = false }: Pos & { w?: number; filled?: boolean; gone?: boolean }) {
  return (
    <g transform={at(x, y)} opacity={gone ? 0.35 : 1}>
      <rect x={-w / 2} y={-8} width={w} height={16} rx={5} fill={PAPER} stroke={EDGE} strokeDasharray={filled ? undefined : "3 3"} />
      <circle cx={-w / 2 + 10} r={3.4} fill={BRAND} />
      {filled && <rect x={-w / 2 + 19} y={-2} width={w * 0.52} height={4} rx={2} fill={LINE} />}
      {gone && <path d={`M${-w / 2 - 3} 0 H${w / 2 + 3}`} stroke={BAD} strokeWidth={2} />}
    </g>
  );
}

/** Thumbnails of a document's pages, `cols` × `rows`, with an optional mark per page. */
export function PageGrid({
  x,
  y,
  cols = 4,
  rows = 2,
  mark,
  order,
  sideways,
}: Pos & {
  cols?: number;
  rows?: number;
  mark?: Record<number, "ok" | "no">;
  order?: (string | number)[];
  sideways?: number[];
}) {
  const cw = 50;
  const ch = 64;
  return (
    <g transform={at(x, y)}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const gx = ((i % cols) - (cols - 1) / 2) * cw;
        const gy = (Math.floor(i / cols) - (rows - 1) / 2) * ch;
        const m = mark?.[i];
        return (
          <g key={i} transform={at(gx, gy)}>
            <Doc w={38} h={50} lines={3} head={i % 3 !== 1} pic={i % 3 === 1} num={order?.[i]} dim={m === "no"} rot={sideways?.includes(i) ? 90 : 0} />
            {m === "ok" && <rect x={-21} y={-27} width={42} height={54} rx={5} fill="none" stroke={BRAND} strokeWidth={2.4} />}
            {m && <Mark x={17} y={-23} r={7.5} ok={m === "ok"} />}
          </g>
        );
      })}
    </g>
  );
}

/**
 * Before → after. Drawn from the reading side: in Arabic the "before" sits on
 * the right and the arrow points left.
 */
export function Turn({ rtl, from, to, by = 0, gap = 78 }: { rtl: boolean; from: ReactNode; to: ReactNode; by?: number; gap?: number }) {
  const side = rtl ? -1 : 1;
  return (
    <>
      <g transform={at(160 - side * gap, 100)}>{from}</g>
      <g transform={at(160 + side * gap, 100)}>{to}</g>
      <ArrowDot x={160 + side * by} y={100} flip={rtl} />
    </>
  );
}

export function SceneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 320 200" aria-hidden focusable="false" className={`scene block h-auto w-full ${className ?? ""}`}>
      {children}
    </svg>
  );
}

/** Rendered once per page: the checkerboard that stands for transparency, shared by every scene. */
export function SceneDefs() {
  return (
    <svg width="0" height="0" aria-hidden focusable="false" className="absolute">
      <defs>
        <pattern id="scene-checker" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#fff" />
          <rect width="6" height="6" fill="#d7dbe5" />
          <rect x="6" y="6" width="6" height="6" fill="#d7dbe5" />
        </pattern>
      </defs>
    </svg>
  );
}
