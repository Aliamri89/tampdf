/**
 * Icons for the image converters: the source format above the target format
 * ("PNG" over "JPG"), so the six tools can be told apart at a glance. The
 * letters are drawn as strokes, like the Lucide icons beside them, rather than
 * SVG text: they don't depend on a font and add no words to the link's text.
 */
type Format = "JPG" | "PNG" | "WEBP";

const FORMAT_ICONS: Record<string, [from: Format, to: Format]> = {
  PngToJpg: ["PNG", "JPG"],
  JpgToPng: ["JPG", "PNG"],
  WebpToJpg: ["WEBP", "JPG"],
  JpgToWebp: ["JPG", "WEBP"],
  WebpToPng: ["WEBP", "PNG"],
  PngToWebp: ["PNG", "WEBP"],
};

export function isFormatIcon(name: string): boolean {
  return name in FORMAT_ICONS;
}

/** Each letter as [width, path], on a 7-unit cap height. */
const GLYPHS: Record<string, [number, string]> = {
  J: [4, "M4 0V4.8a2 2.2 0 0 1-4 0"],
  P: [4.2, "M0 7V0h2.2a2 2 0 0 1 0 4H0"],
  G: [4.6, "M4.5 1.7A2.3 2.3 0 0 0 0 2.4v2.2a2.3 2.4 0 0 0 4.6 0V3.9H2.7"],
  N: [4.4, "M0 7V0l4.4 7V0"],
  W: [6, "M0 0l1.4 7L3 1.8 4.6 7 6 0"],
  E: [3.8, "M3.8 0H0v7h3.8M0 3.4h3.2"],
  B: [4.2, "M0 3.4h2.3a1.7 1.7 0 0 0 0-3.4H0v7h2.4a1.8 1.8 0 0 0 0-3.6"],
};
const LETTER_GAP = 2;
const VIEW_BOX = 24;
const MAX_WORD_WIDTH = 22.4;
/** Below this size two lines of letters are unreadable, so only the target format is drawn. */
const COMPACT_BELOW = 20;

/** One format name, centred, its letters starting at `y`. Shrinks only if it would not fit. */
function Word({ text, y, scale, stroke, opacity }: { text: Format; y: number; scale: number; stroke: number; opacity?: number }) {
  const offsets: number[] = [];
  let width = -LETTER_GAP;
  for (const letter of text) {
    offsets.push(width + LETTER_GAP);
    width += LETTER_GAP + GLYPHS[letter][0];
  }
  const fitted = Math.min(scale, MAX_WORD_WIDTH / width);
  const x = (VIEW_BOX - width * fitted) / 2;
  const top = y + (7 * (scale - fitted)) / 2;
  return (
    <g
      opacity={opacity}
      strokeWidth={(stroke / fitted).toFixed(2)}
      transform={`translate(${x.toFixed(2)} ${top.toFixed(2)}) scale(${fitted.toFixed(3)})`}
    >
      {[...text].map((letter, index) => (
        <path key={index} transform={`translate(${offsets[index].toFixed(2)} 0)`} d={GLYPHS[letter][1]} />
      ))}
    </g>
  );
}

export function FormatIcon({
  name,
  size = 24,
  className,
}: {
  name: string;
  size?: number | string;
  className?: string;
}) {
  const [from, to] = FORMAT_ICONS[name];
  const compact = Number(size) < COMPACT_BELOW;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={`0 0 ${VIEW_BOX} ${VIEW_BOX}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={compact ? 2.1 : 1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {compact ? (
        <>
          <path d="M12 1.5v7.2M8.6 5.6 12 8.9l3.4-3.3" />
          <Word text={to} y={13.4} scale={1.28} stroke={2.1} />
        </>
      ) : (
        <>
          <Word text={from} y={1.2} scale={1} stroke={1.7} opacity={0.72} />
          <path d="M9.4 10.8 12 13.2l2.6-2.4" />
          <Word text={to} y={15.8} scale={1} stroke={1.7} />
        </>
      )}
    </svg>
  );
}
