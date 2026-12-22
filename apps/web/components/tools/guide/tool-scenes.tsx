/* eslint-disable react/display-name -- scenes are plain drawing functions, never used as components */
import type { ReactNode } from "react";
import {
  ArrowDot,
  BAD,
  BRAND,
  Browser,
  Chip,
  Cursor,
  Doc,
  EDGE,
  Envelope,
  Field,
  Flow,
  Frame,
  GOOD,
  INK,
  LINE,
  Lens,
  MID,
  Mark,
  PAPER,
  Padlock,
  PageGrid,
  Phone,
  Photo,
  Printer,
  SOFT,
  Shield,
  Slider,
  Stack,
  TEXT,
  TEXT_BRAND,
  Turn,
  Txt,
  Zip,
} from "./scene-kit";

/**
 * The five drawings on every tool page: three for the cards, then one for the
 * real-life example and one for the "good to know" note, in that order (the
 * matching text lives in content/tool-guides). Only file-format names, sizes
 * and page numbers are written inside the drawings, so they need no
 * translation. `rtl` flips anything that has a direction.
 */
export type Scene = (rtl: boolean) => ReactNode;
type Five = [Scene, Scene, Scene, Scene, Scene];

/* ---- shared compositions ---- */

/** Horizontal position in reading order: measured from the left, or from the right in Arabic. */
const across = (rtl: boolean) => (x: number) => (rtl ? 320 - x : x);

const levels =
  (kind: "doc" | "photo"): Scene =>
  (rtl) =>
    [1, 0.78, 0.56].map((k, i) => {
      const x = rtl ? 262 - i * 102 : 58 + i * 102;
      return (
        <g key={k}>
          {kind === "doc" ? <Doc x={x} y={128 - 47 * k} w={72 * k} h={94 * k} pic lines={4} /> : <Photo x={x} y={122 - 38 * k} w={92 * k} h={66 * k} />}
          <rect x={x - 34} y={150} width={68} height={8} rx={4} fill={LINE} />
          <rect x={rtl ? x + 34 - 68 * k : x - 34} y={150} width={68 * k} height={8} rx={4} fill={i === 1 ? BRAND : MID} />
          <circle cx={x} cy={174} r={i === 1 ? 6 : 4} fill={i === 1 ? BRAND : LINE} />
        </g>
      );
    });

const manyToZip =
  (what: (i: number) => ReactNode): Scene =>
  (rtl) => (
    <Turn
      rtl={rtl}
      gap={80}
      from={
        <>
          <g transform="translate(-22 -28)">{what(0)}</g>
          <g transform="translate(20 -4)">{what(1)}</g>
          <g transform="translate(-14 28)">{what(2)}</g>
        </>
      }
      to={<Zip s={1.15} />}
    />
  );

const mini = (kind: "land" | "face" | "shot" = "land", rot = 0) => <Photo w={52} h={38} kind={kind} rot={rot} />;

const formatTile = (label: string, kind: "land" | "logo" | "logo-white" = "land") => (
  <>
    <Photo y={-12} w={86} h={64} kind={kind} />
    <Chip y={42} t={label} s={13} />
  </>
);

const convert =
  (from: string, to: string): Scene =>
  (rtl) => <Turn rtl={rtl} from={formatTile(from)} to={formatTile(to)} />;

const qualitySlider: Scene = () => (
  <>
    <Photo x={92} y={82} w={96} h={70} />
    <Photo x={228} y={82} w={96} h={70} />
    <g opacity={0.55}>
      {[0, 1, 2, 3].flatMap((c) => [0, 1, 2].map((r) => <rect key={`${c}${r}`} x={46 + c * 24} y={49 + r * 23} width={12} height={11.5} fill={(c + r) % 2 ? MID : SOFT} />))}
    </g>
    <Slider x={160} y={154} w={210} v={0.86} />
    <Txt x={160} y={180} t="86%" s={12} fill={TEXT_BRAND} />
  </>
);

const biggerPng: Scene = (rtl) => {
  const a = rtl ? 214 : 106;
  const b = rtl ? 106 : 214;
  return (
    <>
      <path d="M50 160 H270" stroke={LINE} strokeWidth={3} strokeLinecap="round" />
      <rect x={a - 28} y={108} width={56} height={52} rx={6} fill={MID} />
      <Chip x={a} y={92} t="JPG" kind="soft" />
      <rect x={b - 28} y={50} width={56} height={110} rx={6} fill={BRAND} />
      <Chip x={b} y={34} t="PNG" kind="soft" />
      <Txt x={a} y={136} t="1×" s={16} fill="#fff" />
      <Txt x={b} y={108} t="3×" s={18} fill="#fff" />
    </>
  );
};

const smaller =
  (from: string, to: string, ratio = 0.5): Scene =>
  (rtl) => {
    const bar = (y: number, k: number, label: string, main: boolean) => (
      <g>
        <Chip x={rtl ? 270 : 50} y={y} t={label} kind={main ? "solid" : "soft"} s={12} />
        <rect x={rtl ? 226 - 176 * k : 94} y={y - 13} width={176 * k} height={26} rx={7} fill={main ? BRAND : MID} />
      </g>
    );
    return (
      <>
        {bar(72, 1, from, false)}
        {bar(120, ratio, to, true)}
      </>
    );
  };

const animated: Scene = (rtl) => (
  <Turn
    rtl={rtl}
    from={
      <>
        <Photo x={-10} y={-20} w={70} h={50} />
        <Photo x={0} y={-6} w={70} h={50} />
        <Photo x={10} y={8} w={70} h={50} />
        <circle cx={10} cy={8} r={13} fill={INK} opacity={0.75} />
        <path d="M6 1 L18 8 L6 15 Z" fill="#fff" />
        <Chip y={58} t="WEBP" kind="soft" />
      </>
    }
    to={
      <>
        <Photo y={-6} w={78} h={56} />
        <Chip y={46} t="1" />
      </>
    }
  />
);

const uploadForm =
  (bad: string, good: string): Scene =>
  () => (
    <Browser x={160} y={100} w={236} h={148}>
      <rect x={-96} y={-46} width={90} height={7} rx={3} fill={LINE} />
      <rect x={-96} y={-32} width={192} height={36} rx={7} fill={SOFT} />
      <Txt x={-40} y={-14} t={bad} s={13} fill={INK} />
      <Mark x={76} y={-14} ok={false} />
      <rect x={-96} y={14} width={192} height={36} rx={7} fill={SOFT} stroke={BRAND} strokeWidth={2} />
      <Txt x={-40} y={32} t={good} s={13} fill={BRAND} />
      <Mark x={76} y={32} />
    </Browser>
  );

const pickOrder =
  (kind: "doc" | "photo"): Scene =>
  (rtl) =>
    [1, 2, 3].map((n, i) => {
      const x = rtl ? 250 - i * 90 : 70 + i * 90;
      const lift = n === 2 ? -10 : 0;
      return (
        <g key={n}>
          {n === 2 && <rect x={x - 38} y={52} width={76} height={98} rx={9} fill="none" stroke={BRAND} strokeWidth={2} strokeDasharray="5 5" />}
          {kind === "doc" ? <Doc x={x} y={100 + lift} w={66} h={86} rot={n === 2 ? (rtl ? 5 : -5) : 0} lines={4} /> : <Photo x={x} y={96 + lift} w={66} h={72} rot={n === 2 ? (rtl ? 5 : -5) : 0} kind={n === 2 ? "face" : "land"} />}
          <circle cx={x - 28} cy={56 + lift} r={11} fill={BRAND} />
          <Txt x={x - 28} y={56.5 + lift} t={String(n)} s={12} fill="#fff" />
          {n === 2 && <Cursor x={x + 14} y={112} />}
        </g>
      );
    });

const lossless: Scene = (rtl) => (
  <Turn
    rtl={rtl}
    from={
      <>
        <Doc w={82} h={106} pic />
      </>
    }
    to={
      <>
        <Doc w={82} h={106} pic />
        <Mark x={38} y={-50} r={12} />
      </>
    }
  />
);

const transparent =
  (from: string, to: string, keep: boolean): Scene =>
  (rtl) => (
    <Turn
      rtl={rtl}
      from={formatTile(from, "logo")}
      to={
        <>
          {formatTile(to, keep ? "logo" : "logo-white")}
          {keep && <Mark x={44} y={-46} r={11} />}
        </>
      }
    />
  );

const mirrorAxis =
  (vertical: boolean, kind: "doc" | "photo"): Scene =>
  () => {
    const item = kind === "doc" ? <Doc w={64} h={80} pic lines={4} /> : <Photo w={92} h={64} />;
    return vertical ? (
      <>
        <g transform="translate(160 54)">{kind === "doc" ? <Photo w={92} h={58} /> : item}</g>
        <path d="M70 100 H250" stroke={BRAND} strokeWidth={2.4} strokeDasharray="6 6" />
        <g transform="translate(160 146) scale(1 -1)" opacity={0.85}>
          {kind === "doc" ? <Photo w={92} h={58} /> : item}
        </g>
      </>
    ) : (
      <>
        <g transform="translate(92 100)">{item}</g>
        <path d="M160 34 V166" stroke={BRAND} strokeWidth={2.4} strokeDasharray="6 6" />
        <g transform="translate(228 100) scale(-1 1)" opacity={0.85}>
          {item}
        </g>
      </>
    );
  };

const backwards: Scene = (rtl) => (
  <Turn
    rtl={rtl}
    from={
      <>
        <rect x={-50} y={-42} width={100} height={84} rx={9} fill={PAPER} stroke={EDGE} className="scene-shadow" />
        <Txt t="OPEN" s={26} fill={BRAND} />
      </>
    }
    to={
      <>
        <rect x={-50} y={-42} width={100} height={84} rx={9} fill={PAPER} stroke={EDGE} className="scene-shadow" />
        <g transform="scale(-1 1)">
          <Txt t="OPEN" s={26} fill={BRAND} />
        </g>
      </>
    }
  />
);

const pixels =
  (a: string, b: string, k: number): Scene =>
  (rtl) => (
    <Turn
      rtl={rtl}
      by={k < 1 ? 18 : -18}
      from={
        <>
          <Photo w={k < 1 ? 112 : 60} h={k < 1 ? 80 : 43} y={-10} />
          <Chip y={52} t={a} kind="soft" />
        </>
      }
      to={
        <>
          <Photo w={k < 1 ? 60 : 112} h={k < 1 ? 43 : 80} y={-10} />
          <Chip y={52} t={b} />
        </>
      }
    />
  );

/* ---- one entry per tool ---- */

export const toolScenes: Record<string, Five> = {
  "compress-pdf": [
    levels("doc"),
    () => (
      <>
        <Doc x={96} y={92} w={80} h={104} lines={9} />
        <rect x={56} y={160} width={80} height={9} rx={4.5} fill={LINE} />
        <rect x={56} y={160} width={66} height={9} rx={4.5} fill={MID} />
        <Doc x={224} y={92} w={80} h={104} lines={0} head={false}>
          <Photo y={-26} w={60} h={34} border={false} />
          <Photo y={18} w={60} h={34} border={false} />
        </Doc>
        <rect x={184} y={160} width={80} height={9} rx={4.5} fill={LINE} />
        <rect x={184} y={160} width={24} height={9} rx={4.5} fill={BRAND} />
      </>
    ),
    (rtl) => (
      <Turn
        rtl={rtl}
        from={
          <>
            <Doc y={-10} w={84} h={108} pic />
            <Chip y={62} t="12.4 MB" kind="soft" />
          </>
        }
        to={
          <>
            <Doc y={6} w={62} h={80} pic />
            <Chip y={62} t="3.1 MB" />
          </>
        }
      />
    ),
    (rtl) => (
      <>
        <Flow d={rtl ? "M236 96 C200 40 150 40 118 78" : "M84 96 C120 40 170 40 202 78"} />
        <Doc x={rtl ? 244 : 76} y={112} w={66} h={86} pic />
        <Chip x={rtl ? 244 : 76} y={168} t="3.1 MB" />
        <Envelope x={rtl ? 100 : 220} y={112} s={1.25} />
        <Mark x={rtl ? 44 : 276} y={76} r={13} />
      </>
    ),
    () => (
      <>
        <Doc x={128} y={100} w={120} h={156} lines={9}>
          <rect x={-47} y={-17} width={84} height={12} rx={2.5} fill={BRAND} opacity={0.3} />
          <rect x={-47} y={-2.3} width={60} height={12} rx={2.5} fill={BRAND} opacity={0.3} />
        </Doc>
        <Cursor x={156} y={110} />
        <Lens x={240} y={80} r={34}>
          <Txt t="Aa" s={26} fill={INK} />
        </Lens>
      </>
    ),
  ],

  "pdf-to-jpg": [
    (rtl) => (
      <Turn
        rtl={rtl}
        from={<Stack w={76} h={98} tag="PDF" />}
        to={
          <>
            <Photo x={-8} y={-30} w={74} h={50} rot={-4} />
            <Photo x={8} y={24} w={74} h={50} rot={4} />
            <Chip x={24} y={62} t="JPG" />
          </>
        }
      />
    ),
    manyToZip((i) => mini(i === 1 ? "shot" : "land")),
    () => (
      <>
        <Slider x={160} y={148} w={200} v={0.5} />
        {[72, 108, 144].map((d, i) => (
          <g key={d}>
            <Photo x={70 + i * 90} y={82} w={40 + i * 18} h={30 + i * 13} />
            <Txt x={70 + i * 90} y={174} t={`${d} dpi`} s={11} fill={i === 1 ? TEXT_BRAND : TEXT} />
          </g>
        ))}
      </>
    ),
    (rtl) => (
      <>
        <Phone x={rtl ? 94 : 226} y={100} w={86} h={164}>
          <rect x={-34} y={-54} width={46} height={18} rx={8} fill={SOFT} />
          <Photo x={6} y={-8} w={52} h={40} border={false} />
          <rect x={-20} y={14} width={54} height={14} rx={6} fill={BRAND} />
          <rect x={-34} y={38} width={36} height={14} rx={6} fill={SOFT} />
        </Phone>
        <Doc x={rtl ? 228 : 92} y={100} w={82} h={106} pic tag="PDF" />
        <ArrowDot x={160} y={100} flip={rtl} />
      </>
    ),
    () => (
      <>
        <Photo x={116} y={100} w={150} h={108} kind="shot" />
        <Lens x={232} y={92} r={42}>
          {[0, 1, 2, 3, 4].flatMap((c) =>
            [0, 1, 2, 3, 4].map((r) =>
              (c * 3 + r * 5) % 4 < 2 ? <rect key={`${c}-${r}`} x={-25 + c * 10} y={-25 + r * 10} width={10} height={10} fill={(c + r) % 3 ? BRAND : MID} /> : null,
            ),
          )}
        </Lens>
      </>
    ),
  ],

  "merge-pdf": [
    (rtl) => (
      <Turn
        rtl={rtl}
        gap={84}
        by={8}
        from={
          <>
            <Doc x={-26} y={-24} w={50} h={64} rot={-8} lines={3} />
            <Doc x={20} y={-10} w={50} h={64} rot={6} pic lines={2} />
            <Doc x={-10} y={30} w={50} h={64} rot={-2} lines={3} />
          </>
        }
        to={<Doc w={88} h={114} tag="PDF" lines={7} />}
      />
    ),
    pickOrder("doc"),
    lossless,
    (rtl) => {
      const x = rtl ? 232 : 88;
      const y = rtl ? 84 : 236;
      return (
        <>
          <Doc x={x} y={50} w={58} h={66} lines={3}>
            <circle cx={16} cy={-18} r={7} fill={MID} />
          </Doc>
          <g transform={`translate(${x} 108)`}>
            <rect x={-34} y={-20} width={68} height={40} rx={5} fill={PAPER} stroke={EDGE} className="scene-shadow" />
            <Photo x={-18} w={22} h={26} kind="face" border={false} />
            <rect x={0} y={-10} width={26} height={4} rx={2} fill={BRAND} />
            <rect x={0} y={0} width={22} height={3} rx={1.5} fill={LINE} />
            <rect x={0} y={8} width={26} height={3} rx={1.5} fill={LINE} />
          </g>
          <Doc x={x} y={164} w={74} h={48} lines={2}>
            <circle cx={24} cy={10} r={7} fill="#fbbf24" />
          </Doc>
          <Flow d={rtl ? "M190 50 Q150 54 134 84" : "M130 50 Q170 54 186 84"} />
          <Flow d={rtl ? "M190 108 H138" : "M130 108 H182"} />
          <Flow d={rtl ? "M186 162 Q150 156 134 128" : "M134 162 Q170 156 186 128"} />
          <Stack x={y} y={104} w={86} h={112} tag="PDF" />
        </>
      );
    },
    (rtl) => {
      const at = across(rtl);
      return (
        <>
          <Doc x={at(80)} y={100} w={76} h={98} num={1} />
          <Doc x={at(164)} y={114} w={54} h={70} num={2} lines={3} />
          <Doc x={at(246)} y={118} w={84} h={62} num={3} lines={2} />
          <path d="M34 156 H286" stroke={LINE} strokeWidth={3} strokeLinecap="round" />
          <Chip x={at(80)} y={174} t="A4" kind="soft" />
          <Chip x={at(164)} y={174} t="A5" kind="soft" />
          <Chip x={at(246)} y={174} t="A4 ↔" kind="soft" />
        </>
      );
    },
  ],

  "rotate-pdf": [
    (rtl) => (
      <>
        <Turn rtl={rtl} from={<Doc rot={90} w={80} h={104} pic />} to={<Doc w={80} h={104} pic />} />
        <path d={rtl ? "M182 64 A40 40 0 0 0 138 64" : "M138 64 A40 40 0 0 1 182 64"} stroke={BRAND} strokeWidth={3} fill="none" strokeLinecap="round" />
      </>
    ),
    () => (
      <>
        <PageGrid x={160} y={100} sideways={[2]} />
        <rect x={157} y={42} width={56} height={52} rx={7} fill="none" stroke={BRAND} strokeWidth={2.4} />
        <Cursor x={196} y={80} />
      </>
    ),
    () => (
      <>
        {[90, 180, 270].map((d, i) => (
          <g key={d} transform={`translate(${68 + i * 92} 88)`}>
            <circle r={36} fill={PAPER} stroke={EDGE} className="scene-shadow" />
            <Doc w={34} h={44} rot={d} lines={3} />
            <Chip y={56} t={`${d}°`} kind={i === 0 ? "solid" : "soft"} />
          </g>
        ))}
      </>
    ),
    (rtl) => (
      <>
        <Phone x={rtl ? 232 : 88} y={100} w={82} h={156}>
          <Doc w={58} h={76} rot={90} lines={4} />
          <circle cy={60} r={9} fill={BRAND} />
        </Phone>
        <ArrowDot x={rtl ? 158 : 162} y={100} flip={rtl} />
        <Doc x={rtl ? 86 : 234} y={100} w={92} h={120} lines={7} />
        <Mark x={rtl ? 46 : 276} y={44} r={12} />
      </>
    ),
    (rtl) => <Turn rtl={rtl} from={<Doc w={76} h={98} lines={0}><Txt t="R" s={48} fill={BRAND} y={6} /></Doc>} to={<Doc w={76} h={98} rot={90} lines={0}><Txt t="R" s={48} fill={BRAND} y={6} /></Doc>} />,
  ],

  "compress-image": [
    levels("photo"),
    (rtl) => (
      <Turn
        rtl={rtl}
        by={14}
        from={
          <>
            <Photo y={-10} w={112} h={82} />
            <Chip y={54} t="5.8 MB" kind="soft" />
          </>
        }
        to={
          <>
            <Photo y={-10} w={72} h={52} />
            <Chip y={54} t="740 KB" />
          </>
        }
      />
    ),
    manyToZip((i) => mini((["land", "face", "land"] as const)[i])),
    () => (
      <Browser x={160} y={100} w={240} h={150}>
        <Photo x={0} y={-26} w={214} h={56} border={false} />
        {[0, 1, 2].map((i) => (
          <Photo key={i} x={-74 + i * 74} y={34} w={64} h={40} border={false} />
        ))}
        <g transform="translate(92 -54)">
          <circle r={19} fill={GOOD} className="scene-shadow" />
          <path d="M2 -11 L-7 2 H-1 L-3 11 L7 -2 H1 Z" fill="#fff" />
        </g>
      </Browser>
    ),
    (rtl) => (
      <>
        {[0, 1, 2].map((i) => {
          const x = rtl ? 262 - i * 102 : 58 + i * 102;
          return (
            <g key={i} opacity={1 - i * 0.12}>
              <Photo x={x} y={88} w={78} h={58} />
              {i > 0 &&
                Array.from({ length: i * 9 }, (_, k) => <rect key={k} x={x - 38 + ((k * 23) % 66)} y={60 + ((k * 17) % 48)} width={6 + i * 3} height={6 + i * 3} fill={k % 2 ? MID : SOFT} />)}
              <Mark x={x} y={146} ok={i === 0} />
              {i < 2 && <Flow d={rtl ? `M${x - 50} 88 h-6` : `M${x + 48} 88 h8`} />}
            </g>
          );
        })}
      </>
    ),
  ],

  "image-to-pdf": [
    (rtl) => (
      <Turn
        rtl={rtl}
        from={
          <>
            <Photo x={-12} y={-30} w={72} h={50} rot={-5} />
            <Photo x={10} y={20} w={72} h={50} rot={5} kind="face" />
            <Chip x={-20} y={60} t="JPG" kind="soft" />
          </>
        }
        to={<Doc w={88} h={114} lines={0} head={false} tag="PDF"><Photo y={-16} w={68} h={62} border={false} /></Doc>}
      />
    ),
    pickOrder("photo"),
    () => (
      <>
        <Photo x={96} y={98} w={112} h={76} />
        <Photo x={236} y={98} w={66} h={96} kind="face" />
        <path d="M40 152 H152 M203 162 H269" stroke={BRAND} strokeWidth={2.4} />
        <path d="M40 147 V157 M152 147 V157 M203 157 V167 M269 157 V167" stroke={BRAND} strokeWidth={2.4} />
      </>
    ),
    (rtl) => {
      const at = across(rtl);
      return (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${at(62 + i * 44)} ${96 + (i % 2) * 14}) rotate(${-8 + i * 7})`}>
              <path d="M-20 -44 L-15 -49 L-10 -44 L-5 -49 L0 -44 L5 -49 L10 -44 L15 -49 L20 -44 V44 L15 49 L10 44 L5 49 L0 44 L-5 49 L-10 44 L-15 49 L-20 44 Z" fill={PAPER} stroke={EDGE} className="scene-shadow" />
              <rect x={-12} y={-32} width={24} height={5} rx={2} fill={BRAND} />
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={-12} y={-18 + k * 10} width={k % 2 ? 18 : 24} height={3} rx={1.5} fill={LINE} />
              ))}
              <rect x={-12} y={26} width={24} height={7} rx={2} fill={MID} />
            </g>
          ))}
          <ArrowDot x={at(206)} y={100} flip={rtl} />
          <Stack x={at(264)} y={102} w={64} h={84} tag="PDF" />
        </>
      );
    },
    (rtl) => (
      <>
        <Phone x={rtl ? 254 : 66} y={100} w={70} h={134}>
          <Photo y={-6} w={50} h={58} border={false} />
          <Chip y={44} t="HEIC" kind="soft" s={10} />
        </Phone>
        <ArrowDot x={rtl ? 196 : 124} y={100} flip={rtl} r={12} />
        <g transform={`translate(${rtl ? 146 : 174} 100)`}>
          <Photo y={-6} w={58} h={44} />
          <Chip y={36} t="JPG" kind="soft" s={10} />
        </g>
        <ArrowDot x={rtl ? 96 : 224} y={100} flip={rtl} r={12} />
        <Doc x={rtl ? 48 : 272} y={98} w={58} h={76} tag="PDF" lines={3} />
      </>
    ),
  ],

  "rotate-images": [
    (rtl) => (
      <>
        <Turn rtl={rtl} from={<Photo w={96} h={70} rot={90} />} to={<Photo w={96} h={70} />} />
        <path d={rtl ? "M182 62 A40 40 0 0 0 138 62" : "M138 62 A40 40 0 0 1 182 62"} stroke={BRAND} strokeWidth={3} fill="none" strokeLinecap="round" />
      </>
    ),
    () => (
      <>
        {[0, 90, 0].map((r, i) => (
          <g key={i}>
            <Photo x={64 + i * 96} y={88} w={66} h={50} rot={r} kind={i === 2 ? "face" : "land"} />
            <g transform={`translate(${64 + i * 96} 152)`}>
              <circle r={13} fill={i === 1 ? BRAND : PAPER} stroke={i === 1 ? BRAND : EDGE} />
              <path d="M-5 -2 A6 6 0 1 1 -3 5 M-6 -6 V-1.5 H-1.5" stroke={i === 1 ? "#fff" : INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />
            </g>
          </g>
        ))}
        <Cursor x={166} y={156} />
      </>
    ),
    () => (
      <>
        {["JPG", "PNG", "WEBP"].map((f, i) => (
          <g key={f}>
            <Photo x={62 + i * 98} y={82} w={70} h={52} />
            <Chip x={62 + i * 98} y={136} t={f} kind={i === 0 ? "solid" : "soft"} />
          </g>
        ))}
      </>
    ),
    (rtl) => (
      <>
        <Phone x={rtl ? 246 : 74} y={100} w={76} h={146}>
          <Photo y={0} w={56} h={96} kind="face" border={false} />
        </Phone>
        <ArrowDot x={rtl ? 184 : 136} y={100} flip={rtl} />
        <Browser x={rtl ? 88 : 232} y={100} w={140} h={112}>
          <Photo y={0} w={56} h={84} rot={90} kind="face" border={false} />
        </Browser>
        <Mark x={rtl ? 24 : 298} y={50} ok={false} r={11} />
      </>
    ),
    (rtl) => {
      const at = across(rtl);
      return (
        <>
          <Photo x={at(92)} y={92} w={104} h={76} />
          <Chip x={at(92)} y={152} t="4000 × 3000" kind="soft" />
          <Photo x={at(236)} y={86} w={64} h={88} />
          <Chip x={at(236)} y={152} t="3000 × 4000" kind="soft" />
          <ArrowDot x={at(172)} y={92} r={13} flip={rtl} />
        </>
      );
    },
  ],

  "split-pdf": [
    (rtl) => (
      <Turn
        rtl={rtl}
        gap={86}
        by={-4}
        from={<Stack n={4} w={72} h={94} tag="1–10" />}
        to={
          <>
            <Doc x={-4} y={-56} w={42} h={54} num="1–3" lines={2} />
            <Doc x={26} y={2} w={42} h={54} num="5" lines={2} />
            <Doc x={-4} y={60} w={42} h={54} num="8–10" lines={2} />
          </>
        }
      />
    ),
    () => (
      <>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 42 + i * 44 + Math.floor(i / 2) * 12;
          return <Doc key={i} x={x} y={92} w={38} h={50} num={i + 1} lines={2} />;
        })}
        {[0, 1, 2].map((g) => (
          <g key={g}>
            <rect x={20 + g * 100} y={58} width={88} height={68} rx={8} fill="none" stroke={BRAND} strokeWidth={2} strokeDasharray="5 5" />
            <Chip x={64 + g * 100} y={144} t="2" />
          </g>
        ))}
      </>
    ),
    manyToZip((i) => <Doc w={42} h={54} num={i + 1} lines={2} />),
    () => (
      <>
        <g className="scene-shadow">
          <path d="M160 52 C130 36 84 36 58 46 V150 C84 140 130 140 160 156 C190 140 236 140 262 150 V46 C236 36 190 36 160 52 Z" fill={PAPER} stroke={EDGE} />
          <path d="M160 52 V156" stroke={LINE} strokeWidth={2.4} />
        </g>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={76} y={64 + i * 14} width={i % 2 ? 54 : 66} height={4} rx={2} fill={LINE} />
            <rect x={178} y={64 + i * 14} width={i % 2 ? 66 : 50} height={4} rx={2} fill={LINE} />
          </g>
        ))}
        {[BRAND, "#fbbf24", GOOD].map((c, i) => (
          <path key={c} d={`M${200 + i * 20} 34 h12 v30 l-6 -6 l-6 6 Z`} fill={c} />
        ))}
      </>
    ),
    (rtl) => {
      const at = across(rtl);
      return (
        <>
          <Doc x={at(106)} y={100} w={104} h={136} lines={5}>
            <rect x={-36} y={26} width={72} height={24} rx={4} fill={SOFT} stroke={BRAND} strokeDasharray="4 3" />
            <path d="M-28 42 C-18 24 -12 50 -4 36 C2 28 8 46 24 34" stroke={BRAND} strokeWidth={2.6} fill="none" strokeLinecap="round" />
          </Doc>
          <ArrowDot x={at(180)} y={100} flip={rtl} />
          <Doc x={at(244)} y={100} w={78} h={102} lines={5}>
            <rect x={-27} y={20} width={54} height={18} rx={4} fill={SOFT} stroke={LINE} strokeDasharray="4 3" />
          </Doc>
          <Mark x={at(278)} y={140} ok={false} />
        </>
      );
    },
  ],

  "delete-pdf-pages": [
    () => <PageGrid x={160} y={100} mark={{ 1: "no", 6: "no" }} />,
    (rtl) => (
      <>
        {[1, 2, 3, 4].map((n, i) => (
          <Doc key={n} x={rtl ? 262 - i * 68 : 58 + i * 68} y={62} w={46} h={58} num={n} lines={2} dim={n === 3} />
        ))}
        <Mark x={rtl ? 126 : 194} y={62} ok={false} r={12} />
        <ArrowDot x={160} y={108} turn={90} r={11} />
        {[1, 2, 4].map((n, i) => (
          <Doc key={n} x={rtl ? 228 - i * 68 : 92 + i * 68} y={156} w={46} h={58} num={n} lines={2} />
        ))}
      </>
    ),
    () => (
      <>
        <Doc x={112} y={100} w={86} h={112} />
        <Padlock x={112} y={106} s={1.5} />
        {[0, 1].map((i) => (
          <Doc key={i} x={196 + i * 56} y={100} w={48} h={62} dim lines={3} />
        ))}
        <Mark x={196} y={100} ok={false} />
        <Mark x={252} y={100} ok={false} />
      </>
    ),
    () => (
      <>
        <rect x={36} y={104} width={150} height={50} rx={9} fill={INK} className="scene-shadow" />
        <rect x={36} y={104} width={150} height={10} rx={5} fill={MID} />
        <rect x={48} y={98} width={126} height={5} rx={2.5} fill={BRAND} className="scene-flow" />
        <Doc x={112} y={64} w={74} h={66} lines={0} head={false} />
        <circle cx={168} cy={138} r={4} fill={GOOD} />
        <Doc x={222} y={86} w={54} h={70} />
        <Doc x={276} y={86} w={54} h={70} lines={0} head={false} dim />
        <Mark x={276} y={86} ok={false} r={12} />
        <Mark x={222} y={136} r={9} />
      </>
    ),
    (rtl) => (
      <Turn
        rtl={rtl}
        from={
          <>
            <Doc y={-10} w={74} h={96} pic />
            <Chip y={56} t="9.0 MB" kind="soft" />
          </>
        }
        to={
          <>
            <Doc y={-10} w={74} h={96} pic />
            <Chip y={56} t="8.7 MB" kind="soft" />
          </>
        }
      />
    ),
  ],

  "reorder-pdf-pages": [
    pickOrder("doc"),
    (rtl) => (
      <>
        {[2, 1, 3].map((n, i) => (
          <Doc key={n} x={rtl ? 246 - i * 86 : 74 + i * 86} y={84} w={62} h={80} num={n} lines={4} />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${74 + i * 86} 150)`}>
            <rect x={-28} y={-11} width={25} height={22} rx={6} fill={i === 1 ? BRAND : PAPER} stroke={EDGE} />
            <rect x={3} y={-11} width={25} height={22} rx={6} fill={PAPER} stroke={EDGE} />
            <path d="M-12 -5 L-18 0 L-12 5" stroke={i === 1 ? "#fff" : INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
            <path d="M13 -5 L19 0 L13 5" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
          </g>
        ))}
      </>
    ),
    lossless,
    (rtl) => {
      const at = across(rtl);
      return (
        <>
          {[1, 3, 5].map((n, i) => (
            <Doc key={n} x={at(52 + i * 30)} y={62 + i * 5} w={48} h={62} num={n} lines={3} />
          ))}
          {[6, 4, 2].map((n, i) => (
            <Doc key={n} x={at(52 + i * 30)} y={134 + i * 5} w={48} h={62} num={n} lines={3} tone="ink" />
          ))}
          <ArrowDot x={at(166)} y={104} flip={rtl} />
          <PageGrid x={at(244)} y={102} cols={2} rows={3} order={rtl ? [2, 1, 4, 3, 6, 5] : [1, 2, 3, 4, 5, 6]} />
        </>
      );
    },
    (rtl) => {
      const at = across(rtl);
      return (
        <>
          {[7, 1, 4].map((n, i) => (
            <g key={n}>
              <Doc x={at(68 + i * 92)} y={92} w={74} h={96} num={n} lines={4} />
              <circle cx={at(68 + i * 92) - 32} cy={46} r={12} fill={INK} />
              <Txt x={at(68 + i * 92) - 32} y={46.5} t={String(i + 1)} s={12} fill={PAPER} />
            </g>
          ))}
          <path d="M54 162 H266" stroke={BRAND} strokeWidth={2.4} strokeDasharray="6 6" />
        </>
      );
    },
  ],

  "crop-pdf": [
    (rtl) => (
      <Turn
        rtl={rtl}
        gap={76}
        by={12}
        from={
          <>
            <Doc w={112} h={146} lines={0} head={false} />
            <g>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-26} y={-34 + i * 13} width={i % 3 === 2 ? 34 : 52} height={5} rx={2} fill={i ? LINE : BRAND} />)}</g>
            <Frame w={70} h={96} />
          </>
        }
        to={<Doc w={80} h={106} lines={7} />}
      />
    ),
    () => (
      <>
        <Doc x={86} y={100} w={92} h={120} lines={6} />
        <Frame x={86} y={100} w={70} h={94} />
        {[0.3, 0.55, 0.2, 0.42].map((v, i) => (
          <g key={i}>
            <Slider x={222} y={46 + i * 36} w={100} v={v} />
            <Txt x={294} y={46 + i * 36} t={`${Math.round(v * 45)}%`} s={11} fill={TEXT} />
          </g>
        ))}
      </>
    ),
    () => (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Doc x={66 + i * 94} y={100} w={74} h={96} lines={5} pic={i === 1} />
            <Frame x={66 + i * 94} y={100} w={58} h={78} />
          </g>
        ))}
      </>
    ),
    (rtl) => (
      <Turn
        rtl={rtl}
        from={
          <>
            <rect x={-56} y={-70} width={112} height={140} rx={6} fill="#1f2430" className="scene-shadow" />
            <Doc rot={-2} w={84} h={110} lines={7} />
          </>
        }
        to={
          <>
            <Doc w={90} h={118} lines={7} />
            <Mark x={42} y={-56} r={12} />
          </>
        }
      />
    ),
    () => (
      <>
        <Doc x={122} y={100} w={118} h={152} lines={0} head={false} />
        <g opacity={0.35}>
          <rect x={70} y={32} width={70} height={7} rx={3} fill={BAD} />
          <rect x={70} y={158} width={86} height={7} rx={3} fill={BAD} />
        </g>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={82} y={68 + i * 14} width={i % 2 ? 58 : 78} height={5} rx={2} fill={LINE} />
        ))}
        <Frame x={122} y={98} w={96} h={92} />
        <Lens x={244} y={76} r={32}>
          <rect x={-18} y={-8} width={36} height={6} rx={3} fill={BAD} />
          <rect x={-18} y={4} width={26} height={6} rx={3} fill={BAD} />
        </Lens>
      </>
    ),
  ],

  "resize-pdf": [
    () => (
      <>
        {[
          ["A3", 98, 138],
          ["A4", 70, 98],
          ["A5", 50, 70],
        ].map(([n, w, h], i) => (
          <g key={n}>
            <rect x={[70, 178, 258][i] - Number(w) / 2} y={166 - Number(h)} width={Number(w)} height={Number(h)} rx={5} fill={PAPER} stroke={i === 1 ? BRAND : EDGE} strokeWidth={i === 1 ? 2.6 : 1.4} className="scene-shadow" />
            <Txt x={[70, 178, 258][i]} y={166 - Number(h) / 2} t={String(n)} s={18} fill={i === 1 ? BRAND : INK} />
          </g>
        ))}
        <path d="M14 168 H306" stroke={LINE} strokeWidth={3} strokeLinecap="round" />
      </>
    ),
    (rtl) => {
      const at = across(rtl);
      return (
        <>
          <Doc x={at(92)} y={84} w={54} h={70} />
          <Doc x={at(222)} y={84} w={90} h={116} />
          <ArrowDot x={at(146)} y={84} r={12} flip={rtl} />
          <Slider x={160} y={164} w={210} v={0.62} />
          <Chip x={at(222)} y={148} t="160%" />
        </>
      );
    },
    () => (
      <>
        <rect x={102} y={24} width={116} height={152} rx={6} fill={PAPER} stroke={EDGE} className="scene-shadow" />
        <rect x={114} y={48} width={92} height={104} rx={3} fill={SOFT} stroke={BRAND} strokeDasharray="5 4" strokeWidth={1.8} />
        <Doc x={160} y={100} w={70} h={90} pic />
        {[
          [84, 100, 180],
          [236, 100, 0],
        ].map(([x, y, r]) => (
          <ArrowDot key={x} x={x} y={y} turn={r + 180} r={11} />
        ))}
      </>
    ),
    (rtl) => (
      <>
        <g transform={`translate(${rtl ? 244 : 76} 98)`}>
          <Doc w={84} h={104} lines={6} />
          <Chip y={66} t="Letter" kind="soft" />
        </g>
        <ArrowDot x={160} y={98} flip={rtl} />
        <g transform={`translate(${rtl ? 80 : 240} 104)`}>
          <Printer />
          <Chip x={46} y={-44} t="A4" />
        </g>
      </>
    ),
    () => (
      <>
        <Doc x={84} y={88} w={82} h={106} />
        <Doc x={206} y={100} w={60} h={80} />
        <path d="M40 154 H126 M174 154 H238" stroke={BRAND} strokeWidth={2.4} />
        <path d="M40 149 V159 M126 149 V159 M174 149 V159 M238 149 V159" stroke={BRAND} strokeWidth={2.4} />
        <Chip x={84} y={174} t="4.2 MB" kind="soft" />
        <Chip x={206} y={174} t="4.2 MB" kind="soft" />
        <Txt x={150} y={100} t="=" s={30} fill={BRAND} />
      </>
    ),
  ],

  "png-to-pdf": [
    (rtl) => (
      <Turn
        rtl={rtl}
        from={
          <>
            <Photo x={-10} y={-28} w={76} h={50} kind="shot" />
            <Photo x={8} y={22} w={76} h={50} kind="shot" />
            <Chip x={-22} y={60} t="PNG" kind="soft" />
          </>
        }
        to={<Doc w={88} h={114} lines={0} head={false} tag="PDF"><Photo y={-14} w={70} h={56} kind="shot" border={false} /></Doc>}
      />
    ),
    transparent("PNG", "PDF", false),
    pickOrder("photo"),
    (rtl) => {
      const at = across(rtl);
      return (
        <>
          <Browser x={at(104)} y={92} w={156} h={112}>
            <rect x={-62} y={-34} width={124} height={26} rx={5} fill="#fee2e2" stroke={BAD} />
            <Mark x={-48} y={-21} ok={false} r={7} />
            <rect x={-34} y={-24} width={80} height={5} rx={2.5} fill={BAD} />
            <rect x={-62} y={6} width={96} height={5} rx={2.5} fill={LINE} />
            <rect x={-62} y={20} width={70} height={5} rx={2.5} fill={LINE} />
          </Browser>
          
          <ArrowDot x={at(206)} y={98} flip={rtl} />
          <Stack x={at(264)} y={100} w={64} h={84} tag="PDF" />
        </>
      );
    },
    () => (
      <>
        <rect x={30} y={26} width={158} height={148} rx={6} fill={PAPER} stroke={EDGE} className="scene-shadow" />
        <Photo x={109} y={100} w={132} h={122} kind="shot" border={false} />
        <Doc x={248} y={118} w={76} h={106} lines={0} head={false}>
          <Photo w={62} h={56} kind="shot" border={false} />
        </Doc>
        <Chip x={109} y={26} t="1920 px" kind="soft" />
        <Chip x={248} y={56} t="A4" />
      </>
    ),
  ],

  "extract-pdf-pages": [
    () => (
      <>
        <PageGrid x={160} y={100} mark={{ 1: "ok", 3: "ok", 6: "ok" }} />
        <Cursor x={198} y={140} />
      </>
    ),
    () => (
      <>
        <g transform="translate(86 96)">
          <Stack w={64} h={84} tag="PDF" />
          <Chip y={66} t="1 × PDF" />
        </g>
        <path d="M160 36 V164" stroke={LINE} strokeWidth={2} strokeDasharray="5 5" />
        <g transform="translate(236 96)">
          {[-1, 0, 1].map((i) => (
            <Doc key={i} x={i * 42} y={-4} w={36} h={48} num={[2, 4, 7][i + 1]} lines={2} />
          ))}
          <Chip y={66} t="ZIP" kind="soft" />
        </g>
      </>
    ),
    (rtl) => (
      <Turn
        rtl={rtl}
        from={
          <>
            <Stack n={4} w={74} h={96} tag="PDF" />
            <Mark x={44} y={-52} r={11} />
          </>
        }
        to={<Doc w={66} h={86} num={4} lines={4} />}
      />
    ),
    (rtl) => (
      <>
        <Stack x={rtl ? 246 : 74} y={102} n={4} w={76} h={100} />
        <Flow d={rtl ? "M202 98 H170" : "M118 98 H150"} />
        <Doc x={160} y={98} w={62} h={82} rot={rtl ? -3 : 3} lines={4}>
          <path d="M-18 24 C-10 10 -4 30 4 20 C8 14 12 26 20 18" stroke={BRAND} strokeWidth={2.2} fill="none" strokeLinecap="round" />
        </Doc>
        <Flow d={rtl ? "M122 98 H104" : "M198 98 H216"} />
        <Envelope x={rtl ? 60 : 262} y={100} s={0.86} />
      </>
    ),
    () => (
      <>
        <g transform="translate(86 100)">
          <Doc x={-20} w={52} h={68} dim lines={3} />
          <Doc x={22} y={-8} w={52} h={68} lines={3} />
          <Mark x={44} y={-38} r={9} />
        </g>
        <path d="M160 36 V164" stroke={LINE} strokeWidth={2} strokeDasharray="5 5" />
        <g transform="translate(236 96)">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Doc x={-40 + i * 40} w={34} h={46} lines={2} />
              {i < 2 && <path d={`M${-20 + i * 40} -34 V34`} stroke={BRAND} strokeWidth={2.2} strokeDasharray="4 4" />}
            </g>
          ))}
        </g>
      </>
    ),
  ],

  "add-page-numbers": [
    () => (
      <>
        <Doc x={160} y={100} w={118} h={152} lines={0} head={false} />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={120} y={72 + i * 14} width={i % 2 ? 58 : 80} height={5} rx={2} fill={LINE} />
        ))}
        {[-40, 0, 40].flatMap((dx) =>
          [-60, 60].map((dy) => {
            const on = dx === 0 && dy > 0;
            return (
              <g key={`${dx}${dy}`} transform={`translate(${160 + dx} ${100 + dy})`}>
                <circle r={9} fill={on ? BRAND : PAPER} stroke={on ? BRAND : MID} strokeDasharray={on ? undefined : "3 2"} />
                <Txt t="1" s={10} fill={on ? "#fff" : INK} />
              </g>
            );
          }),
        )}
      </>
    ),
    () => (
      <>
        {["1", "1 / 10", "Page 1", "- 1 -"].map((label, i) => (
          <g key={label} transform={`translate(${98 + (i % 2) * 124} ${68 + Math.floor(i / 2) * 64})`}>
            <rect x={-54} y={-24} width={108} height={48} rx={9} fill={PAPER} stroke={i === 1 ? BRAND : EDGE} strokeWidth={i === 1 ? 2.4 : 1} className="scene-shadow" />
            <Txt t={label} s={17} fill={i === 1 ? BRAND : INK} />
          </g>
        ))}
      </>
    ),
    (rtl) => (
      <>
        {[null, 1, 2].map((n, i) => (
          <Doc key={i} x={rtl ? 254 - i * 94 : 66 + i * 94} y={100} w={76} h={100} num={n ?? undefined} lines={n ? 5 : 2} pic={n === null} />
        ))}
      </>
    ),
    (rtl) => (
      <>
        <g transform={`translate(${rtl ? 238 : 82} 98)`}>
          <Stack w={70} h={92} />
          <Chip y={66} t="1 – 14" kind="soft" />
        </g>
        <ArrowDot x={160} y={98} flip={rtl} />
        <g transform={`translate(${rtl ? 82 : 238} 98)`}>
          <Doc w={82} h={106} num={15} lines={5} />
          <Chip y={70} t="15 …" />
        </g>
      </>
    ),
    (rtl) => (
      <>
        {[
          <Stack key="a" w={48} h={62} />,
          <Doc key="b" w={56} h={74} tag="PDF" lines={4} />,
          <Doc key="c" w={56} h={74} num="1–24" lines={4} />,
        ].map((item, i) => (
          <g key={i} transform={`translate(${rtl ? 264 - i * 104 : 56 + i * 104} 94)`}>
            {item}
            <circle cy={62} r={11} fill={i === 2 ? BRAND : MID} />
            <Txt y={62.5} t={String(i + 1)} s={12} fill="#fff" />
          </g>
        ))}
        <ArrowDot x={108} y={94} r={11} flip={rtl} />
        <ArrowDot x={212} y={94} r={11} flip={rtl} />
      </>
    ),
  ],

  "add-watermark": [
    () => (
      <>
        <Doc x={92} y={100} w={104} h={136} lines={8}>
          <g transform="rotate(-38)" opacity={0.6}>
            <Txt t="DRAFT" s={27} fill={BRAND} />
          </g>
        </Doc>
        <Doc x={228} y={100} w={104} h={136} lines={8}>
          {[-42, -8, 26, 56].flatMap((y) => [-24, 24].map((x) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(-30)`} opacity={0.6}><Txt t="DRAFT" s={11} fill={BRAND} /></g>))}
        </Doc>
      </>
    ),
    () => (
      <>
        {[0.2, 0.5, 0.9].map((o, i) => (
          <g key={o}>
            <Doc x={66 + i * 94} y={84} w={74} h={96} lines={6}>
              <g transform={`rotate(${[-40, 0, 40][i]})`} opacity={o}>
                <Txt t="COPY" s={21} fill={BRAND} />
              </g>
            </Doc>
            <Txt x={66 + i * 94} y={176} t={`${o * 100}%`} s={12} fill={TEXT} />
          </g>
        ))}
        <Slider x={160} y={152} w={190} v={0.5} />
      </>
    ),
    () => (
      <>
        <Photo x={104} y={100} w={140} h={102} />
        <g transform="translate(104 100) rotate(-14)">
          <rect x={-56} y={-15} width={112} height={30} rx={6} fill="#fff" opacity={0.5} />
          <Txt t="© 2026" s={24} fill={BRAND} />
        </g>
        {["PDF", "JPG", "PNG", "WEBP"].map((f, i) => (
          <Chip key={f} x={244} y={46 + i * 36} t={f} s={13} kind={i ? "soft" : "solid"} />
        ))}
      </>
    ),
    (rtl) => (
      <>
        <Doc x={rtl ? 240 : 80} y={98} w={96} h={126} pic lines={5}>
          <g transform="rotate(-38)" opacity={0.65}>
            <Txt t="DRAFT" s={25} fill={BRAND} />
          </g>
        </Doc>
        <Flow d={rtl ? "M182 98 H146" : "M138 98 H174"} />
        <Phone x={rtl ? 92 : 228} y={100} w={80} h={150}>
          <rect x={-30} y={-48} width={42} height={14} rx={6} fill={SOFT} />
          <rect x={-12} y={-26} width={42} height={52} rx={6} fill={SOFT} />
          <Doc x={9} y={0} w={28} h={38} lines={3} />
          <rect x={-30} y={34} width={36} height={14} rx={6} fill={SOFT} />
        </Phone>
      </>
    ),
    () => (
      <>
        <Doc x={108} y={100} w={104} h={136} lines={8}>
          <g transform="rotate(-38)" opacity={0.55}>
            <Txt t="COPY" s={27} fill={BRAND} />
          </g>
        </Doc>
        <Txt x={186} y={100} t="≠" s={34} fill={BRAND} />
        <Padlock x={240} y={98} s={2.6} fill={MID} />
      </>
    ),
  ],

  "pdf-to-images": [
    (rtl) => (
      <Turn
        rtl={rtl}
        gap={86}
        by={-4}
        from={<Doc w={84} h={110} pic tag="PDF" />}
        to={
          <>
            {["PNG", "JPG", "WEBP"].map((f, i) => (
              <g key={f} transform={`translate(0 ${-56 + i * 56})`}>
                <Photo x={-20} w={46} h={34} />
                <Chip x={40} t={f} kind={i ? "soft" : "solid"} s={10} />
              </g>
            ))}
          </>
        }
      />
    ),
    () => (
      <>
        {[108, 144, 216].map((d, i) => (
          <g key={d} transform={`translate(${64 + i * 96} 90)`}>
            <circle r={26 + i * 7} fill={PAPER} stroke={i === 2 ? BRAND : EDGE} strokeWidth={i === 2 ? 3 : 1.4} className="scene-shadow" />
            {Array.from({ length: (i + 2) * (i + 2) }, (_, k) => {
              const n = i + 2;
              const c = 30 / n;
              return (k % n) + Math.floor(k / n) >= n - 1 ? <rect key={k} x={-15 + (k % n) * c} y={-15 + Math.floor(k / n) * c} width={c} height={c} fill={BRAND} opacity={0.85} /> : null;
            })}
            <Txt y={62} t={`${d} dpi`} s={12} fill={i === 2 ? TEXT_BRAND : TEXT} />
          </g>
        ))}
      </>
    ),
    manyToZip((i) => <Photo w={44} h={56} kind={i === 1 ? "face" : "shot"} />),
    (rtl) => (
      <>
        <Photo x={rtl ? 238 : 82} y={96} w={104} h={78} kind="shot" />
        <Chip x={rtl ? 238 : 82} y={158} t="216 dpi" />
        <ArrowDot x={160} y={98} flip={rtl} />
        <g transform={`translate(${rtl ? 82 : 238} 100)`}>
          <Printer>
            <Photo w={56} h={40} kind="shot" />
          </Printer>
        </g>
      </>
    ),
    () => (
      <>
        <g transform="translate(94 92)">
          <Doc w={82} h={104} lines={0} head={false}>
            <Txt t="Aa" s={36} fill={INK} />
          </Doc>
          <Chip y={70} t="PNG" />
        </g>
        <g transform="translate(228 92)">
          <Photo w={106} h={82} />
          <Chip y={70} t="JPG" />
        </g>
      </>
    ),
  ],

  "images-to-pdf": [
    (rtl) => (
      <Turn
        rtl={rtl}
        gap={84}
        from={
          <>
            {(["JPG", "PNG", "WEBP"] as const).map((f, i) => (
              <g key={f} transform={`translate(${i === 1 ? 14 : -14} ${-54 + i * 54})`}>
                <Photo x={-18} w={48} h={34} kind={(["land", "shot", "face"] as const)[i]} />
                <Chip x={36} t={f} kind="soft" s={10} />
              </g>
            ))}
          </>
        }
        to={<Stack w={80} h={104} tag="PDF" pic />}
      />
    ),
    () => (
      <>
        {[
          ["A4", 66, 92],
          ["Letter", 72, 92],
          ["=", 92, 66],
        ].map(([n, w, h], i) => (
          <g key={n} transform={`translate(${62 + i * 98} 88)`}>
            <rect x={-Number(w) / 2} y={-Number(h) / 2} width={Number(w)} height={Number(h)} rx={4} fill={PAPER} stroke={i === 0 ? BRAND : EDGE} strokeWidth={i === 0 ? 2.4 : 1.2} className="scene-shadow" />
            <Photo w={i === 2 ? 92 : 52} h={i === 2 ? 66 : 38} border={false} />
            <Chip y={66} t={String(n)} kind={i === 0 ? "solid" : "soft"} />
          </g>
        ))}
      </>
    ),
    () => (
      <>
        {[0, 6, 13].map((m, i) => (
          <g key={m} transform={`translate(${64 + i * 96} 100)`}>
            <rect x={-38} y={-50} width={76} height={100} rx={5} fill={PAPER} stroke={EDGE} className="scene-shadow" />
            <Photo w={76 - m * 2} h={100 - m * 2} kind="face" border={false} />
            {m > 0 && <rect x={-38 + m} y={-50 + m} width={76 - m * 2} height={100 - m * 2} fill="none" stroke={BRAND} strokeDasharray="4 3" />}
          </g>
        ))}
      </>
    ),
    (rtl) => (
      <>
        <g transform={`translate(${rtl ? 232 : 88} 104)`}>
          <Doc x={-14} y={10} w={92} h={116} rot={-7} lines={8} />
          <Phone x={26} y={-10} w={58} h={104} rot={8}>
            <Doc w={38} h={50} lines={4} />
            <circle cy={38} r={6} fill={BRAND} />
          </Phone>
        </g>
        <ArrowDot x={rtl ? 152 : 168} y={100} flip={rtl} />
        <Stack x={rtl ? 86 : 238} y={100} w={82} h={106} tag="PDF" />
      </>
    ),
    (rtl) => (
      <Turn
        rtl={rtl}
        from={
          <>
            <rect x={-56} y={-50} width={112} height={100} rx={8} fill={MID} className="scene-shadow" />
            <Doc rot={-6} w={62} h={80} lines={5} />
            <Frame w={74} h={88} />
          </>
        }
        to={<Doc w={82} h={106} lines={7} />}
      />
    ),
  ],

  "flip-pdf": [
    mirrorAxis(false, "doc"),
    mirrorAxis(true, "doc"),
    () => (
      <>
        {[1, 2, 3].map((n, i) => (
          <g key={n} transform={`translate(${66 + i * 94} 92)`}>
            <Doc w={74} h={96} lines={0} head={false}>
              <g transform="scale(-1 1)">
                <Txt t={String(n)} s={42} fill={BRAND} />
              </g>
            </Doc>
          </g>
        ))}
        <path d="M66 160 H254" stroke={BRAND} strokeWidth={2.4} strokeDasharray="6 6" />
      </>
    ),
    (rtl) => (
      <>
        <Doc x={rtl ? 246 : 74} y={100} w={82} h={106} lines={0} head={false}>
          <g transform="scale(-1 1)">
            <Txt t="TEAM" s={24} fill={BRAND} />
          </g>
        </Doc>
        <ArrowDot x={rtl ? 178 : 142} y={100} flip={rtl} />
        <g transform={`translate(${rtl ? 88 : 232} 102)`} className="scene-shadow">
          <path d="M-24 -56 C-14 -44 14 -44 24 -56 L62 -38 L50 -8 L36 -14 V58 H-36 V-14 L-50 -8 L-62 -38 Z" fill={PAPER} stroke={EDGE} strokeWidth={1.4} strokeLinejoin="round" />
          <Txt y={4} t="TEAM" s={21} fill={BRAND} />
        </g>
      </>
    ),
    backwards,
  ],

  "edit-pdf-metadata": [
    () => (
      <>
        <Doc x={76} y={100} w={88} h={114} tag="PDF" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Field x={216} y={46 + i * 36} w={132} />
          </g>
        ))}
        <Flow d="M124 100 H144" />
      </>
    ),
    () => (
      <Browser x={160} y={100} w={236} h={146}>
        <rect x={-104} y={-52} width={92} height={20} rx={6} fill={SOFT} />
        <rect x={-94} y={-45} width={62} height={6} rx={3} fill={BRAND} />
        <Doc x={0} y={22} w={76} h={76} lines={4} />
        <Cursor x={-40} y={-42} />
      </Browser>
    ),
    () => (
      <>
        <Field x={160} y={56} w={190} />
        <Field x={160} y={92} w={190} filled={false} />
        <Field x={160} y={128} w={190} />
        <Mark x={256} y={92} ok={false} r={9} />
      </>
    ),
    (rtl) => (
      <Turn
        rtl={rtl}
        from={
          <>
            <Doc y={-10} w={78} h={100} lines={5}>
              <circle cx={18} cy={-30} r={8} fill={MID} />
            </Doc>
            <Chip y={58} t="Document1" kind="soft" />
          </>
        }
        to={
          <>
            <Doc y={-10} w={78} h={100} lines={5}>
              <circle cx={18} cy={-30} r={8} fill={MID} />
            </Doc>
            <Chip y={58} t="Sara · CV" />
          </>
        }
      />
    ),
    () => (
      <>
        <g transform="translate(94 98)">
          <Doc w={76} h={98} tag="PDF" />
          <Chip y={64} t="cv-final-3.pdf" kind="soft" s={10} />
        </g>
        <Txt x={164} y={98} t="≠" s={32} fill={BRAND} />
        <g transform="translate(240 98)">
          <Field w={116} y={-20} />
          <Field w={116} y={4} />
          <Field w={116} y={28} />
        </g>
      </>
    ),
  ],

  "remove-pdf-metadata": [
    (rtl) => (
      <Turn
        rtl={rtl}
        gap={82}
        from={
          <>
            <Doc w={78} h={102} />
            <Field x={-20} y={-34} w={74} />
            <Field x={24} y={0} w={74} />
            <Field x={-16} y={32} w={74} />
          </>
        }
        to={
          <>
            <Doc w={78} h={102} />
            <Shield x={30} y={40} s={0.9} />
          </>
        }
      />
    ),
    () => (
      <>
        <Doc x={96} y={100} w={98} h={128} lines={7} />
        <Lens x={214} y={88} r={46}>
          <Field x={0} y={-20} w={62} />
          <Field x={0} y={0} w={62} />
          <Field x={0} y={20} w={62} />
        </Lens>
      </>
    ),
    lossless,
    (rtl) => (
      <>
        <Doc x={rtl ? 246 : 74} y={96} w={82} h={106} lines={6} />
        <Field x={rtl ? 246 : 74} y={164} w={92} gone />
        <Flow d={rtl ? "M196 96 H172" : "M124 96 H148"} />
        <Envelope x={rtl ? 104 : 216} y={96} s={1.15} />
        <Shield x={rtl ? 52 : 268} y={132} />
      </>
    ),
    () => (
      <>
        <Doc x={132} y={100} w={118} h={152} lines={6}>
          <rect x={-42} y={36} width={84} height={18} rx={3} fill={BRAND} opacity={0.22} />
          <rect x={-36} y={42} width={56} height={6} rx={3} fill={BRAND} />
        </Doc>
        <g transform="translate(246 142)">
          <path d="M-30 0 C-18 -20 18 -20 30 0 C18 20 -18 20 -30 0 Z" fill={PAPER} stroke={BRAND} strokeWidth={3} />
          <circle r={9} fill={BRAND} />
        </g>
        <Flow d="M210 142 H196" />
      </>
    ),
  ],

  "pdf-info": [
    () => (
      <>
        <Doc x={104} y={100} w={104} h={136} pic tag="PDF" />
        <Lens x={206} y={86} r={44}>
          <Txt t="i" s={46} fill={BRAND} />
        </Lens>
      </>
    ),
    () => (
      <>
        <Doc x={96} y={92} w={86} h={112} />
        <path d="M53 160 H139 M150 36 V148" stroke={BRAND} strokeWidth={2.4} />
        <path d="M53 155 V165 M139 155 V165 M145 36 H155 M145 148 H155" stroke={BRAND} strokeWidth={2.4} />
        <Chip x={96} y={178} t="210 mm" kind="soft" s={10} />
        <Chip x={190} y={92} t="297 mm" kind="soft" s={10} />
        <Chip x={262} y={92} t="A4" s={18} />
      </>
    ),
    () => (
      <>
        {[
          <Padlock key="p" s={1.2} y={-2} />,
          <g key="f"><rect x={-15} y={-12} width={30} height={9} rx={3} fill="none" stroke={BRAND} strokeWidth={2} /><rect x={-15} y={3} width={30} height={9} rx={3} fill="none" stroke={BRAND} strokeWidth={2} /></g>,
          <Txt key="v" t="1.7" s={18} fill={BRAND} />,
          <g key="d"><rect x={-14} y={-11} width={28} height={24} rx={4} fill="none" stroke={BRAND} strokeWidth={2.2} /><path d="M-14 -3 H14 M-7 -15 V-8 M7 -15 V-8" stroke={BRAND} strokeWidth={2.2} /></g>,
        ].map((icon, i) => (
          <g key={i} transform={`translate(${98 + (i % 2) * 124} ${66 + Math.floor(i / 2) * 68})`}>
            <rect x={-54} y={-27} width={108} height={54} rx={10} fill={PAPER} stroke={EDGE} className="scene-shadow" />
            <g transform="translate(-26 0)">{icon}</g>
            <Mark x={26} y={0} ok={i !== 0} r={9} />
          </g>
        ))}
      </>
    ),
    (rtl) => (
      <>
        <g transform={`translate(${rtl ? 238 : 82} 96)`}>
          <Stack w={74} h={96} tag="PDF" />
          <Chip y={66} t="24 × A4" kind="soft" />
        </g>
        <ArrowDot x={160} y={98} flip={rtl} />
        <g transform={`translate(${rtl ? 82 : 238} 100)`}>
          <Printer />
        </g>
        <Mark x={rtl ? 30 : 290} y={62} r={11} />
      </>
    ),
    (rtl) => (
      <>
        {[
          [1, 86, "A4", true],
          [2, 86, "A4", true],
          [3, 116, "A3", false],
        ].map(([n, w, label, ok], i) => (
          <g key={String(n)} transform={`translate(${rtl ? [272, 192, 80][i] : [48, 128, 240][i]} 92)`}>
            <Doc w={Number(w) * 0.74} h={Number(w) * 0.96} num={Number(n)} lines={5} />
            <Chip y={74} t={String(label)} kind={ok ? "soft" : "solid"} />
          </g>
        ))}
      </>
    ),
  ],

  "resize-image": [
    pixels("4000 × 3000", "50%", 0.5),
    () => (
      <>
        <Photo x={132} y={92} w={124} h={92} />
        <path d="M70 156 H194 M212 46 V138" stroke={BRAND} strokeWidth={2.4} />
        <path d="M70 151 V161 M194 151 V161 M207 46 H217 M207 138 H217" stroke={BRAND} strokeWidth={2.4} />
        <Chip x={132} y={174} t="1200" />
        <Chip x={246} y={92} t="900" />
        <Padlock x={246} y={152} s={1.1} />
      </>
    ),
    manyToZip((i) => <Photo w={[52, 34, 52][i]} h={[36, 46, 30][i]} kind={i === 1 ? "face" : "land"} />),
    () => (
      <Browser x={160} y={100} w={240} h={150}>
        <Photo x={0} y={-22} w={216} h={62} border={false} />
        <Frame x={0} y={-22} w={216} h={62} />
        <Chip x={0} y={-22} t="1920 × 600" />
        <rect x={-108} y={24} width={98} height={6} rx={3} fill={LINE} />
        <rect x={-108} y={38} width={74} height={6} rx={3} fill={LINE} />
        <rect x={50} y={26} width={58} height={20} rx={5} fill={BRAND} />
      </Browser>
    ),
    (rtl) => (
      <>
        <Photo x={rtl ? 262 : 58} y={100} w={52} h={38} />
        <ArrowDot x={rtl ? 208 : 112} y={100} flip={rtl} r={13} />
        <g transform={`translate(${rtl ? 108 : 212} 100)`}>
          <Photo w={148} h={110} />
          <rect x={-74} y={-55} width={148} height={110} rx={4} fill="none" />
          {Array.from({ length: 24 }, (_, k) => (
            <rect key={k} x={-72 + (k % 6) * 24} y={-54 + Math.floor(k / 6) * 27} width={24} height={27} fill={k % 2 ? MID : SOFT} opacity={0.35} />
          ))}
          <Chip y={70} t="400%" kind="soft" />
        </g>
      </>
    ),
  ],

  "crop-image": [
    () => (
      <>
        <g opacity={0.45}>
          <Photo x={160} y={100} w={196} h={136} />
        </g>
        <svg x={92} y={52} width={104} height={92} viewBox="92 52 104 92">
          <Photo x={160} y={100} w={196} h={136} border={false} />
        </svg>
        <Frame x={144} y={98} w={104} h={92} />
        <Cursor x={196} y={144} />
      </>
    ),
    () => (
      <>
        <Photo x={88} y={100} w={108} h={84} />
        <Frame x={92} y={104} w={78} h={58} />
        {[0.24, 0.5, 0.36, 0.12].map((v, i) => (
          <g key={i}>
            <Slider x={226} y={46 + i * 36} w={96} v={v} />
            <Txt x={294} y={46 + i * 36} t={`${Math.round(v * 90)}%`} s={11} fill={TEXT} />
          </g>
        ))}
      </>
    ),
    (rtl) => (
      <Turn
        rtl={rtl}
        by={12}
        from={
          <>
            <Photo y={-10} w={112} h={84} />
            <Chip y={56} t="4032 × 3024" kind="soft" s={10} />
          </>
        }
        to={
          <>
            <Photo y={-10} w={64} h={64} />
            <Chip y={56} t="1500 × 1500" s={10} />
          </>
        }
      />
    ),
    (rtl) => (
      <>
        <g transform={`translate(${rtl ? 224 : 96} 98)`}>
          <Browser w={160} h={124}>
            <rect x={-68} y={-44} width={40} height={88} rx={4} fill={SOFT} />
            <rect x={-18} y={-40} width={84} height={42} rx={5} fill={SOFT} />
            <Photo x={24} y={-19} w={76} h={34} border={false} />
            <rect x={-18} y={12} width={84} height={5} rx={2.5} fill={LINE} />
            <rect x={-18} y={24} width={60} height={5} rx={2.5} fill={LINE} />
            <Frame x={24} y={-19} w={92} h={50} />
          </Browser>
        </g>
        <ArrowDot x={rtl ? 126 : 194} y={98} flip={rtl} r={13} />
        <Photo x={rtl ? 62 : 258} y={98} w={86} h={42} />
      </>
    ),
    (rtl) => (
      <>
        <g transform={`translate(${rtl ? 236 : 84} 96)`}>
          <Photo w={104} h={76} />
          <Chip y={60} t="original.jpg" kind="soft" s={10} />
          <Shield x={48} y={-40} s={0.85} />
        </g>
        <ArrowDot x={rtl ? 156 : 164} y={96} flip={rtl} />
        <g transform={`translate(${rtl ? 82 : 238} 96)`}>
          <Photo w={62} h={62} />
          <Chip y={60} t="-cropped.jpg" s={10} />
        </g>
      </>
    ),
  ],

  "flip-image": [
    mirrorAxis(false, "photo"),
    mirrorAxis(true, "photo"),
    manyToZip((i) => <Photo w={52} h={38} flip={i !== 1} />),
    (rtl) => (
      <Turn
        rtl={rtl}
        from={
          <Phone w={84} h={156}>
            <Photo y={-6} w={64} h={104} kind="face" border={false} />
            <g transform="translate(0 28) scale(-1 1)">
              <rect x={-24} y={-8} width={48} height={17} rx={3} fill="#fff" />
              <Txt t="CAFE" s={13} fill={BRAND} />
            </g>
          </Phone>
        }
        to={
          <Phone w={84} h={156}>
            <Photo y={-6} w={64} h={104} kind="face" border={false} />
            <g transform="translate(0 28)">
              <rect x={-24} y={-8} width={48} height={17} rx={3} fill="#fff" />
              <Txt t="CAFE" s={13} fill={BRAND} />
            </g>
            <Mark x={30} y={-58} r={9} />
          </Phone>
        }
      />
    ),
    (rtl) => (
      <>
        <g transform={`translate(${rtl ? 250 : 70} 92)`}>
          <Photo w={74} h={54} />
        </g>
        <g transform={`translate(160 92)`}>
          <Photo w={74} h={54} flip />
          <path d="M0 -40 V40" stroke={BRAND} strokeWidth={2.2} strokeDasharray="5 5" />
        </g>
        <g transform={`translate(${rtl ? 70 : 250} 92)`}>
          <Photo w={74} h={54} rot={90} />
        </g>
        <Chip x={160} y={158} t="↔" s={14} />
        <Chip x={rtl ? 70 : 250} y={158} t="90°" s={12} kind="soft" />
      </>
    ),
  ],

  "png-to-jpg": [convert("PNG", "JPG"), transparent("PNG", "JPG", false), qualitySlider, uploadForm("photo.png", "photo.jpg"), smaller("PNG", "JPG", 0.3)],
  "jpg-to-png": [
    convert("JPG", "PNG"),
    biggerPng,
    manyToZip(() => mini()),
    (rtl) => (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${rtl ? 262 - i * 102 : 58 + i * 102} 90)`}>
            <Photo w={76} h={56} />
            {i > 0 && (
              <g>
                <rect x={-30 + i * 6} y={-18} width={26} height={12} rx={3} fill={BRAND} />
                {i > 1 && <circle cx={18} cy={12} r={9} fill="#fbbf24" />}
              </g>
            )}
            <Chip y={52} t="PNG" kind={i === 2 ? "solid" : "soft"} />
            <Mark x={38} y={-32} r={8} />
          </g>
        ))}
        <Flow d="M104 90 h12" />
        <Flow d="M206 90 h12" />
      </>
    ),
    (rtl) => (
      <Turn
        rtl={rtl}
        from={
          <>
            <Lens r={44} y={-8}>
              {Array.from({ length: 16 }, (_, k) => (
                <rect key={k} x={-24 + (k % 4) * 12} y={-24 + Math.floor(k / 4) * 12} width={12} height={12} fill={(k * 7) % 3 ? MID : SOFT} />
              ))}
            </Lens>
            <Chip x={-22} y={56} t="JPG" kind="soft" />
          </>
        }
        to={
          <>
            <Lens r={44} y={-8}>
              {Array.from({ length: 16 }, (_, k) => (
                <rect key={k} x={-24 + (k % 4) * 12} y={-24 + Math.floor(k / 4) * 12} width={12} height={12} fill={(k * 7) % 3 ? MID : SOFT} />
              ))}
            </Lens>
            <Chip x={-22} y={56} t="PNG" kind="soft" />
          </>
        }
      />
    ),
  ],
  "webp-to-jpg": [convert("WEBP", "JPG"), qualitySlider, manyToZip(() => mini()), uploadForm("photo.webp", "photo.jpg"), animated],
  "jpg-to-webp": [
    convert("JPG", "WEBP"),
    smaller("JPG", "WEBP", 0.68),
    qualitySlider,
    () => (
      <Browser x={160} y={100} w={240} h={150}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Photo key={i} x={-74 + (i % 3) * 74} y={-26 + Math.floor(i / 3) * 52} w={62} h={42} border={false} />
        ))}
        <g transform="translate(96 48)">
          <circle r={24} fill={PAPER} stroke={LINE} strokeWidth={5} className="scene-shadow" />
          <path d="M-20 -13 A24 24 0 1 1 -12 21" stroke={GOOD} strokeWidth={5} fill="none" strokeLinecap="round" />
          <Txt t="98" s={16} fill={GOOD} />
        </g>
      </Browser>
    ),
    () => (
      <>
        <g transform="translate(92 96)">
          <Photo w={92} h={68} />
          <Chip y={56} t="JPG" kind="soft" />
          <Shield x={42} y={-34} s={0.85} />
        </g>
        <Txt x={160} y={96} t="+" s={34} fill={BRAND} />
        <g transform="translate(228 96)">
          <Photo w={92} h={68} />
          <Chip y={56} t="WEBP" />
        </g>
      </>
    ),
  ],
  "webp-to-png": [
    convert("WEBP", "PNG"),
    transparent("WEBP", "PNG", true),
    manyToZip((i) => <Photo w={50} h={38} kind={i === 1 ? "logo" : "land"} />),
    (rtl) => (
      <>
        <g transform={`translate(${rtl ? 256 : 64} 98)`}>
          <Photo w={78} h={60} kind="logo" />
          <Chip y={50} t="PNG" />
        </g>
        <ArrowDot x={rtl ? 196 : 124} y={98} flip={rtl} r={13} />
        <Browser x={rtl ? 92 : 228} y={98} w={148} h={116}>
          <rect x={-68} y={-44} width={14} height={90} rx={3} fill={SOFT} />
          <rect x={-46} y={-40} width={112} height={80} rx={4} fill={BRAND} opacity={0.18} />
          <circle cx={2} cy={0} r={18} fill={BRAND} />
          <path d="M14 18 L30 -18 L44 18 Z" fill="#fbbf24" />
        </Browser>
      </>
    ),
    animated,
  ],
  "png-to-webp": [
    convert("PNG", "WEBP"),
    transparent("PNG", "WEBP", true),
    smaller("PNG", "WEBP", 0.36),
    () => (
      <Browser x={160} y={100} w={240} h={150}>
        <rect x={-110} y={-54} width={220} height={24} rx={4} fill={SOFT} />
        <Photo x={-94} y={-42} w={20} h={16} kind="logo" border={false} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${-82 + i * 55} 14)`}>
            <rect x={-23} y={-30} width={46} height={66} rx={7} fill={PAPER} stroke={EDGE} />
            <Photo y={-10} w={32} h={26} kind="logo" border={false} />
            <rect x={-14} y={14} width={28} height={4} rx={2} fill={LINE} />
            <rect x={-10} y={23} width={20} height={4} rx={2} fill={LINE} />
          </g>
        ))}
      </Browser>
    ),
    () => (
      <>
        <g transform="translate(92 92)">
          <Doc w={82} h={102} lines={0} head={false}>
            <Txt t="Aa" s={34} fill={INK} />
          </Doc>
          <Txt y={74} t="92%" s={13} fill={TEXT_BRAND} />
        </g>
        <g transform="translate(228 92)">
          <g opacity={0.6}>
            <Doc w={82} h={102} lines={0} head={false}>
              <Txt t="Aa" s={34} fill={MID} />
              <Txt x={1.6} y={1.6} t="Aa" s={34} fill={LINE} />
            </Doc>
          </g>
          <Txt y={74} t="40%" s={13} fill={TEXT} />
        </g>
      </>
    ),
  ],
};

/** The same for every tool: your device does the work, nothing goes to a server. */
export const privacyScene: Scene = (rtl) => (
  <>
    <g className="scene-shadow">
      <rect x={58} y={48} width={150} height={98} rx={9} fill={INK} />
      <rect x={65} y={55} width={136} height={84} rx={4} fill={PAPER} />
      <path d="M40 146 H226 L216 158 H50 Z" fill={MID} />
    </g>
    <Doc x={rtl ? 160 : 106} y={97} w={48} h={62} pic lines={3} />
    <ArrowDot x={rtl ? 126 : 140} y={97} r={9} flip={rtl} />
    <Doc x={rtl ? 94 : 172} y={97} w={44} h={58} lines={4} />
    <Shield x={204} y={136} s={1.05} />
    <g opacity={0.75}>
      <path d="M246 84 a14 14 0 0 1 3 -27 a19 19 0 0 1 36 4 a12 12 0 0 1 1 23 Z" fill={PAPER} stroke={MID} strokeWidth={2.4} />
    </g>
    <path d="M244 94 L292 46" stroke={BAD} strokeWidth={4} strokeLinecap="round" />
    <path d="M214 82 H232" stroke={LINE} strokeWidth={2.6} strokeDasharray="4 4" />
  </>
);
