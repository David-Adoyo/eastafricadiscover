import { useId } from "react";
import type { Landscape as Variant } from "@/content/types";

/**
 * Art-directed landscape plates. Placeholders for licensed photography:
 * they are deliberately illustrative so they can never misrepresent a
 * specific place (masterplan Section 12.2).
 */

type Palette = { sky: [string, string]; sun: string; layers: string[]; water?: string; accent: string };

const PALETTES: Record<Variant, Palette> = {
  savannah: { sky: ["#e7c194", "#f5e7d0"], sun: "#fbf1de", layers: ["#cfa982", "#a4744c", "#6a4a31", "#2b2018"], accent: "#2b2018" },
  river: { sky: ["#e4c7a2", "#f4e8d6"], sun: "#fbf1de", layers: ["#c4a888", "#8f7254", "#4d3a29", "#241b13"], water: "#3f7d82", accent: "#241b13" },
  crater: { sky: ["#c9d4c8", "#efe9de"], sun: "#f8f3e8", layers: ["#93a48e", "#6d8467", "#465c48", "#22332a"], accent: "#22332a" },
  mountain: { sky: ["#b8cfd5", "#eef0ea"], sun: "#ffffff", layers: ["#8d9ca3", "#64766a", "#3f5446", "#1f3127"], accent: "#1f3127" },
  volcano: { sky: ["#cdd3d1", "#efe9e0"], sun: "#f7f3ec", layers: ["#78837d", "#56635b", "#3a4a3f", "#1d2b22"], accent: "#1d2b22" },
  forest: { sky: ["#c5d1c1", "#e8ebe0"], sun: "#f4f5ee", layers: ["#8da087", "#5f7a5c", "#3a5440", "#1b2e21"], accent: "#1b2e21" },
  lake: { sky: ["#e6c4a3", "#f6e9d8"], sun: "#fdf3e4", layers: ["#a9ae9c", "#7d8a78", "#4a5c4c", "#22302a"], water: "#7fa9aa", accent: "#22302a" },
  ocean: { sky: ["#b7d8d9", "#f4ecde"], sun: "#fffaf0", layers: ["#3e8b8f", "#246068", "#ecdcc0", "#1e1c1a"], water: "#2d7a80", accent: "#1e1c1a" },
  city: { sky: ["#e8d3bb", "#f6ede2"], sun: "#fdf5ea", layers: ["#c8b49b", "#9b8268", "#5c4a39", "#2a211a"], accent: "#2a211a" },
  dunes: { sky: ["#ecc99b", "#f7ead4"], sun: "#fff4e2", layers: ["#ddb98c", "#c39a6c", "#9a7350", "#5a4130"], accent: "#3a2a1e" },
};

function rand(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** Smooth hill silhouette across a 1600×1000 canvas. */
function hills(base: number, amp: number, seed: number, n = 6) {
  const r = rand(seed);
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) pts.push([(1600 / n) * i, base - r() * amp]);
  let d = `M0 1000 L0 ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C${cx.toFixed(1)} ${y0.toFixed(1)} ${cx.toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d + " L1600 1000 Z";
}

function Acacia({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <g fill={fill}>
      <path d={`M${x - 3 * s} ${y} L${x - 1.2 * s} ${y - 70 * s} L${x + 1.2 * s} ${y - 70 * s} L${x + 3 * s} ${y} Z`} />
      <path d={`M${x} ${y - 55 * s} L${x - 28 * s} ${y - 86 * s} L${x - 25 * s} ${y - 88 * s} L${x + 1} ${y - 60 * s} Z`} />
      <path d={`M${x} ${y - 58 * s} L${x + 30 * s} ${y - 88 * s} L${x + 33 * s} ${y - 86 * s} L${x + 1} ${y - 54 * s} Z`} />
      <ellipse cx={x - 6 * s} cy={y - 92 * s} rx={62 * s} ry={11 * s} />
      <ellipse cx={x + 24 * s} cy={y - 98 * s} rx={40 * s} ry={8 * s} />
    </g>
  );
}

function Palm({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <g fill={fill}>
      <path d={`M${x} ${y} C${x + 4 * s} ${y - 60 * s} ${x + 14 * s} ${y - 110 * s} ${x + 22 * s} ${y - 150 * s} L${x + 26 * s} ${y - 150 * s} C${x + 18 * s} ${y - 108 * s} ${x + 10 * s} ${y - 60 * s} ${x + 6 * s} ${y} Z`} />
      {[-60, -25, 10, 45, 80, 120].map((a) => (
        <path
          key={a}
          transform={`rotate(${a} ${x + 24 * s} ${y - 150 * s})`}
          d={`M${x + 24 * s} ${y - 150 * s} C${x + 50 * s} ${y - 170 * s} ${x + 80 * s} ${y - 160 * s} ${x + 96 * s} ${y - 138 * s} C${x + 70 * s} ${y - 150 * s} ${x + 48 * s} ${y - 150 * s} ${x + 24 * s} ${y - 146 * s} Z`}
        />
      ))}
    </g>
  );
}

function Dhow({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <g fill={fill}>
      <path d={`M${x - 60 * s} ${y} L${x + 70 * s} ${y} L${x + 50 * s} ${y + 14 * s} L${x - 45 * s} ${y + 14 * s} Z`} />
      <path d={`M${x - 2 * s} ${y} L${x} ${y - 120 * s} L${x + 2 * s} ${y}`} />
      <path d={`M${x - 6 * s} ${y - 118 * s} L${x + 64 * s} ${y - 6 * s} L${x - 40 * s} ${y - 6 * s} Z`} opacity="0.92" />
    </g>
  );
}

export function Landscape({
  variant,
  className = "",
  parallax = false,
  seed = 7,
}: {
  variant: Variant;
  className?: string;
  parallax?: boolean;
  seed?: number;
}) {
  const id = useId().replace(/:/g, "");
  const p = PALETTES[variant] ?? PALETTES.savannah;
  const L = (depth: number) => (parallax ? { className: "parallax-layer", style: { ["--depth" as string]: depth } } : {});

  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
        {p.water && (
          <linearGradient id={`w${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.water} stopOpacity="0.85" />
            <stop offset="1" stopColor={p.layers[1]} />
          </linearGradient>
        )}
      </defs>
      <rect width="1600" height="1000" fill={`url(#sky${id})`} />
      <g {...L(-0.08)}>
        <circle cx={1060 + (seed % 5) * 40} cy={variant === "ocean" ? 330 : 300} r={variant === "mountain" ? 70 : 92} fill={p.sun} opacity="0.95" />
      </g>

      {variant === "mountain" && (
        <g {...L(0.06)}>
          <path d="M260 760 L760 300 C800 270 860 268 900 300 L1400 760 Z" fill={p.layers[0]} />
          <path d="M690 365 L760 300 C800 270 860 268 900 300 L970 362 C930 350 905 372 880 352 C850 380 820 350 790 372 C760 352 730 380 690 365 Z" fill="#f6f6f2" />
        </g>
      )}
      {variant === "volcano" && (
        <g {...L(0.06)}>
          <path d="M-40 780 L340 420 C370 395 410 395 440 420 L820 780 Z" fill={p.layers[0]} />
          <path d="M640 800 L1040 360 C1070 335 1120 335 1150 360 L1560 800 Z" fill={p.layers[0]} opacity="0.85" />
          <path d="M1180 800 L1420 520 C1440 505 1470 505 1490 520 L1700 800 Z" fill={p.layers[1]} />
        </g>
      )}
      {variant === "crater" && (
        <g {...L(0.06)}>
          <path d="M-20 700 C120 520 300 470 520 462 L1080 462 C1300 470 1480 520 1620 700 L1620 1000 L-20 1000 Z" fill={p.layers[0]} />
          <path d="M240 640 C420 600 600 590 800 590 C1000 590 1180 600 1360 640 L1360 700 L240 700 Z" fill={p.layers[1]} opacity="0.7" />
        </g>
      )}
      {variant === "city" && (
        <g {...L(0.05)} fill={p.layers[0]}>
          <path d={hills(700, 40, seed, 4)} />
          {Array.from({ length: 16 }).map((_, i) => {
            const r = rand(seed + i * 13);
            const w = 60 + r() * 70;
            const h = 90 + r() * 160;
            const x = i * 100 + r() * 20;
            return <rect key={i} x={x} y={700 - h} width={w} height={h + 300} />;
          })}
          <path d="M980 520 C980 470 1060 470 1060 520 Z M1012 470 L1020 430 L1028 470 Z" />
          <rect x="980" y="520" width="80" height="300" />
          <rect x="1180" y="420" width="18" height="400" />
          <path d="M1176 420 L1189 392 L1202 420 Z" />
        </g>
      )}

      {variant !== "mountain" && variant !== "crater" && variant !== "ocean" && (
        <path {...L(0.1)} d={hills(variant === "forest" ? 520 : 640, variant === "forest" ? 120 : 70, seed + 1, 5)} fill={variant === "city" ? p.layers[1] : p.layers[0]} opacity={variant === "volcano" ? 0.6 : 1} />
      )}

      {variant === "ocean" ? (
        <>
          <rect {...L(0.12)} x="0" y="560" width="1600" height="440" fill={`url(#w${id})`} />
          <g {...L(0.12)} fill="#ffffff" opacity="0.35">
            {[600, 640, 690].map((y, i) => (
              <rect key={y} x={200 + i * 260} y={y} width={500 - i * 80} height="2" />
            ))}
          </g>
          <g {...L(0.18)}>
            <Dhow x={520} y={640} s={1.1} fill={p.accent} />
          </g>
          <path {...L(0.3)} d="M0 1000 L0 820 C260 790 520 800 820 830 C1100 858 1380 840 1600 800 L1600 1000 Z" fill={p.layers[2]} />
          <g {...L(0.42)}>
            <Palm x={1280} y={900} s={1.6} fill={p.accent} />
            <Palm x={1420} y={930} s={1.2} fill={p.accent} />
          </g>
        </>
      ) : (
        <>
          {(variant === "lake" || variant === "river") && (
            <path
              {...L(0.16)}
              d={variant === "lake" ? "M0 720 C400 700 1200 700 1600 720 L1600 860 C1200 850 400 850 0 860 Z" : "M-20 860 C300 800 520 760 760 770 C1000 780 1200 740 1620 700 L1620 760 C1240 800 1040 840 780 836 C520 832 320 880 -20 940 Z"}
              fill={`url(#w${id})`}
            />
          )}
          <path {...L(0.2)} d={hills(variant === "forest" ? 640 : 760, variant === "forest" ? 140 : 60, seed + 2, variant === "forest" ? 9 : 5)} fill={p.layers[1]} />
          {variant === "forest" && (
            <g {...L(0.28)} fill={p.layers[2]}>
              {Array.from({ length: 14 }).map((_, i) => {
                const r = rand(seed + i * 7);
                return <circle key={i} cx={i * 125 + r() * 40} cy={790 + r() * 40} r={90 + r() * 60} />;
              })}
            </g>
          )}
          <path {...L(0.34)} d={hills(variant === "forest" ? 880 : 860, 50, seed + 3, 4)} fill={p.layers[variant === "forest" ? 3 : 2]} />
          {(variant === "savannah" || variant === "river" || variant === "lake" || variant === "dunes") && (
            <g {...L(0.42)}>
              <Acacia x={300} y={900} s={1.5} fill={p.accent} />
              <Acacia x={1240} y={880} s={2.1} fill={p.accent} />
              <Acacia x={1500} y={905} s={1.1} fill={p.accent} />
            </g>
          )}
          {(variant === "volcano" || variant === "crater" || variant === "mountain") && (
            <path {...L(0.42)} d={hills(940, 50, seed + 5, 7)} fill={p.layers[3]} />
          )}
          <path {...L(0.5)} d={hills(980, 30, seed + 4, 3)} fill={p.accent} opacity="0.9" />
        </>
      )}
    </svg>
  );
}
