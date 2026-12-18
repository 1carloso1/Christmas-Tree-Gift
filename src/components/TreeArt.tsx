"use client";

import { memo } from "react";
import { motion } from "motion/react";

/* ------------------------------------------------------------------ */
/*  Geometría                                                          */
/* ------------------------------------------------------------------ */

export const VIEW_W = 400;
export const VIEW_H = 540;
const CX = 200;

type Tier = { top: number; bottom: number; hw: number; lightLine: number };

// Capas del árbol, de arriba hacia abajo. `lightLine` = altura (fracción) de la guirnalda de luces.
const TIERS: Tier[] = [
  { top: 64, bottom: 150, hw: 60, lightLine: 0.6 },
  { top: 112, bottom: 218, hw: 90, lightLine: 0.62 },
  { top: 168, bottom: 292, hw: 120, lightLine: 0.64 },
  { top: 230, bottom: 372, hw: 150, lightLine: 0.66 },
  { top: 296, bottom: 454, hw: 180, lightLine: 0.66 },
];

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Lado del árbol como curva cóncava (silueta de abeto) */
function slopePath(t: Tier, side: -1 | 1) {
  const h = t.bottom - t.top;
  return `M ${CX} ${t.top} Q ${CX + side * t.hw * 0.3} ${t.top + h * 0.68} ${CX + side * t.hw} ${t.bottom}`;
}

/** Silueta completa de una capa con borde inferior festoneado (puntas de ramas) */
function tierPath(t: Tier, seed: number) {
  const r = mulberry32(seed);
  const h = t.bottom - t.top;
  const n = Math.max(4, Math.round(t.hw / 17));
  const step = (2 * t.hw) / n;
  let d = `M ${CX} ${t.top} Q ${CX - t.hw * 0.3} ${t.top + h * 0.68} ${CX - t.hw} ${t.bottom}`;
  for (let i = 0; i < n; i++) {
    const x0 = CX - t.hw + i * step;
    const x1 = x0 + step;
    const amp = 11 + r() * 9;
    d += ` Q ${(x0 + x1) / 2} ${t.bottom + amp * 1.9} ${x1} ${t.bottom}`;
  }
  d += ` Q ${CX + t.hw * 0.3} ${t.top + h * 0.68} ${CX} ${t.top} Z`;
  return d;
}

/** Distancia horizontal del centro al borde de la capa a una altura `y` */
function edgeHalfWidth(t: Tier, y: number) {
  const h = t.bottom - t.top;
  let best = t.hw;
  let bestDiff = Infinity;
  for (let s = 0; s <= 1; s += 0.005) {
    const yy = t.top + h * (1.36 * (1 - s) * s + s * s);
    const diff = Math.abs(yy - y);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = t.hw * (0.6 * (1 - s) * s + s * s);
    }
  }
  return best;
}

/* ------------------------------------------------------------------ */
/*  Colores                                                            */
/* ------------------------------------------------------------------ */

const PALETTE = {
  gold: { c: "#ffc94d", d: "#c98700" },
  red: { c: "#ff5468", d: "#a8132a" },
  white: { c: "#fff3d1", d: "#d9b36a" },
  ice: { c: "#8fd4ff", d: "#2f78b8" },
  pink: { c: "#ff9ad5", d: "#b03a86" },
} as const;
type ColorKey = keyof typeof PALETTE;
const COLOR_KEYS = Object.keys(PALETTE) as ColorKey[];

/* ------------------------------------------------------------------ */
/*  Guirnalda de luces: posiciones de los focos                         */
/* ------------------------------------------------------------------ */

const SWAG_SAG = 30;
const BULBS_PER_SWAG = [2, 3, 3, 3, 3];

type Swag = { xL: number; xR: number; y: number };

const SWAGS: Swag[] = TIERS.map((t) => {
  const y = t.top + (t.bottom - t.top) * t.lightLine;
  const w = edgeHalfWidth(t, y) - 12;
  return { xL: CX - w, xR: CX + w, y };
});

function swagPath(s: Swag) {
  return `M ${s.xL} ${s.y} Q ${CX} ${s.y + SWAG_SAG} ${s.xR} ${s.y}`;
}

export type Bulb = { x: number; y: number; color: ColorKey };

export const BULBS: Bulb[] = (() => {
  const out: Bulb[] = [];
  let k = 0;
  SWAGS.forEach((s, i) => {
    const n = BULBS_PER_SWAG[i];
    const ts = n === 2 ? [0.28, 0.72] : [0.2, 0.5, 0.8];
    ts.forEach((t) => {
      const x = (1 - t) * (1 - t) * s.xL + 2 * (1 - t) * t * CX + t * t * s.xR;
      const y = s.y + 2 * (1 - t) * t * SWAG_SAG;
      out.push({ x, y, color: COLOR_KEYS[k % COLOR_KEYS.length] });
      k++;
    });
  });
  return out;
})();

/** Orden en que se encienden (repartido por todo el árbol, no de arriba a abajo) */
const LIGHT_ORDER = [3, 10, 6, 12, 0, 8, 13, 4, 9, 1, 11, 5, 7, 2];
const RANK: number[] = (() => {
  const r = new Array<number>(LIGHT_ORDER.length);
  LIGHT_ORDER.forEach((bulbIndex, rank) => {
    r[bulbIndex] = rank;
  });
  return r;
})();

/* ------------------------------------------------------------------ */
/*  Adornos fijos                                                       */
/* ------------------------------------------------------------------ */

const BAUBLES: { x: number; y: number; r: number; color: ColorKey }[] = [
  { x: 168, y: 140, r: 6, color: "red" },
  { x: 228, y: 142, r: 6, color: "gold" },
  { x: 142, y: 206, r: 7, color: "ice" },
  { x: 202, y: 210, r: 7, color: "red" },
  { x: 262, y: 206, r: 7, color: "gold" },
  { x: 110, y: 280, r: 8, color: "gold" },
  { x: 168, y: 284, r: 8, color: "ice" },
  { x: 232, y: 284, r: 8, color: "red" },
  { x: 292, y: 280, r: 8, color: "ice" },
  { x: 90, y: 360, r: 9, color: "red" },
  { x: 152, y: 364, r: 9, color: "gold" },
  { x: 214, y: 366, r: 9, color: "ice" },
  { x: 274, y: 364, r: 9, color: "red" },
  { x: 318, y: 358, r: 9, color: "gold" },
  { x: 78, y: 440, r: 10, color: "gold" },
  { x: 140, y: 446, r: 10, color: "red" },
  { x: 202, y: 448, r: 10, color: "ice" },
  { x: 264, y: 446, r: 10, color: "gold" },
  { x: 326, y: 440, r: 10, color: "red" },
];

function starPoints(cx: number, cy: number, outer: number, inner: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? outer : inner;
    const ang = (-90 + i * 36) * (Math.PI / 180);
    pts.push(`${(cx + rad * Math.cos(ang)).toFixed(2)},${(cy + rad * Math.sin(ang)).toFixed(2)}`);
  }
  return pts.join(" ");
}

const STAR_CY = 46;

/* ------------------------------------------------------------------ */
/*  Parte estática (no se vuelve a pintar al encender luces)            */
/* ------------------------------------------------------------------ */

const TIER_PATHS = TIERS.map((t, i) => tierPath(t, 11 + i * 7));

const Foliage = memo(function Foliage() {
  // Se pintan de abajo hacia arriba para que cada capa tape el inicio de la siguiente
  const order = [4, 3, 2, 1, 0];
  const snow = (() => {
    const r = mulberry32(99);
    const dots: { x: number; y: number; r: number; o: number }[] = [];
    TIERS.forEach((t) => {
      const count = Math.round(t.hw / 6);
      for (let i = 0; i < count; i++) {
        const y = t.top + 12 + r() * (t.bottom - t.top - 14);
        const half = edgeHalfWidth(t, y) - 8;
        const x = CX + (r() * 2 - 1) * half;
        dots.push({ x, y, r: 0.7 + r() * 1.4, o: 0.25 + r() * 0.45 });
      }
    });
    return dots;
  })();

  return (
    <g>
      {/* Tronco */}
      <rect x="176" y="440" width="48" height="66" rx="5" fill="url(#trunk)" />

      {order.map((i) => {
        const t = TIERS[i];
        const d = TIER_PATHS[i];
        return (
          <g key={i}>
            {/* sombra que proyecta esta capa sobre la de abajo */}
            <path d={d} transform="translate(0 7)" fill="#021510" opacity="0.5" />
            {/* volumen lateral: bordes oscuros, centro más claro */}
            <path d={d} fill="url(#foliageX)" />
            {/* oscurece hacia abajo */}
            <path d={d} fill="url(#foliageY)" />
            {/* textura de agujas */}
            <path d={d} fill="url(#needles)" />
            {/* nieve en el borde de las ramas */}
            <path
              d={slopePath(t, -1)}
              fill="none"
              stroke="#eaf5ff"
              strokeOpacity="0.5"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="9 24"
            />
            <path
              d={slopePath(t, 1)}
              fill="none"
              stroke="#eaf5ff"
              strokeOpacity="0.5"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="9 24"
              strokeDashoffset="12"
            />
          </g>
        );
      })}

      {/* copos sobre el follaje */}
      {snow.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
      ))}

      {/* cable de la guirnalda */}
      {SWAGS.map((s, i) => (
        <path
          key={i}
          d={swagPath(s)}
          fill="none"
          stroke="#04120d"
          strokeOpacity="0.85"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}

      {/* adornos */}
      {BAUBLES.map((b, i) => (
        <g key={i}>
          <rect x={b.x - 2} y={b.y - b.r - 4} width="4" height="4" rx="1" fill="#e9c46a" />
          <circle cx={b.x} cy={b.y} r={b.r} fill={`url(#bauble-${b.color})`} />
          <ellipse
            cx={b.x - b.r * 0.35}
            cy={b.y - b.r * 0.4}
            rx={b.r * 0.28}
            ry={b.r * 0.18}
            fill="#fff"
            opacity="0.85"
            transform={`rotate(-30 ${b.x - b.r * 0.35} ${b.y - b.r * 0.4})`}
          />
        </g>
      ))}
    </g>
  );
});

const Ground = memo(function Ground() {
  return (
    <g>
      {/* montículo de nieve */}
      <ellipse cx="200" cy="512" rx="190" ry="26" fill="url(#snowMound)" />
      <ellipse cx="200" cy="506" rx="150" ry="14" fill="#fff" opacity="0.35" />

      {/* regalos al pie del árbol */}
      <g>
        <rect x="96" y="478" width="58" height="40" rx="3" fill="url(#giftRed)" />
        <rect x="119" y="478" width="12" height="40" fill="#f6c453" />
        <rect x="96" y="494" width="58" height="9" fill="#f6c453" opacity="0.9" />
        <path d="M125 478 C108 458 90 468 108 478 Z M125 478 C142 458 160 468 142 478 Z" fill="#f6c453" />
      </g>
      <g>
        <rect x="248" y="488" width="52" height="32" rx="3" fill="url(#giftBlue)" />
        <rect x="270" y="488" width="10" height="32" fill="#fff4df" />
        <rect x="248" y="500" width="52" height="8" fill="#fff4df" opacity="0.9" />
        <path d="M275 488 C260 472 246 480 260 488 Z M275 488 C290 472 304 480 290 488 Z" fill="#fff4df" />
      </g>
      <g>
        <rect x="222" y="498" width="30" height="22" rx="2" fill="url(#giftGold)" />
        <rect x="233" y="498" width="8" height="22" fill="#d6404a" />
        <rect x="222" y="506" width="30" height="6" fill="#d6404a" opacity="0.9" />
      </g>
    </g>
  );
});

function Defs() {
  return (
    <defs>
      <linearGradient id="trunk" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#3d2414" />
        <stop offset="0.5" stopColor="#7a4a2a" />
        <stop offset="1" stopColor="#3d2414" />
      </linearGradient>

      <linearGradient id="foliageX" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#08301f" />
        <stop offset="0.3" stopColor="#125c42" />
        <stop offset="0.5" stopColor="#1a7552" />
        <stop offset="0.7" stopColor="#125c42" />
        <stop offset="1" stopColor="#08301f" />
      </linearGradient>
      <linearGradient id="foliageY" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.38" />
      </linearGradient>

      <pattern id="needles" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
        <g strokeLinecap="round" fill="none">
          <path d="M3 5 L9 11 M15 3 L20 9 M6 18 L12 23 M19 17 L24 22" stroke="#3fae82" strokeOpacity="0.32" strokeWidth="1.2" />
          <path d="M11 4 L14 8 M2 14 L7 17 M16 12 L21 14 M10 20 L16 19" stroke="#031a12" strokeOpacity="0.45" strokeWidth="1.2" />
        </g>
      </pattern>

      <radialGradient id="snowMound" cx="0.5" cy="0.35" r="0.7">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.7" stopColor="#cfe3f7" />
        <stop offset="1" stopColor="#8fb0d4" />
      </radialGradient>

      <linearGradient id="giftRed" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#e24b57" />
        <stop offset="1" stopColor="#8e1624" />
      </linearGradient>
      <linearGradient id="giftBlue" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#4f8fe0" />
        <stop offset="1" stopColor="#1d3f7a" />
      </linearGradient>
      <linearGradient id="giftGold" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#ffd96a" />
        <stop offset="1" stopColor="#b57d12" />
      </linearGradient>

      <linearGradient id="starFill" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#fff7cf" />
        <stop offset="0.5" stopColor="#ffd45e" />
        <stop offset="1" stopColor="#d3921a" />
      </linearGradient>
      <radialGradient id="starGlow">
        <stop offset="0" stopColor="#ffe9a0" stopOpacity="0.95" />
        <stop offset="0.4" stopColor="#ffc94d" stopOpacity="0.35" />
        <stop offset="1" stopColor="#ffc94d" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="ray" x1="0" x2="0" y1="1" y2="0">
        <stop offset="0" stopColor="#fff3c4" stopOpacity="0.9" />
        <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
      </linearGradient>

      <radialGradient id="warmLight" cx="0.5" cy="0.55" r="0.65">
        <stop offset="0" stopColor="#ffd27a" stopOpacity="0.9" />
        <stop offset="0.6" stopColor="#ff9f43" stopOpacity="0.35" />
        <stop offset="1" stopColor="#ff9f43" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="bulb-off" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#5b6b65" />
        <stop offset="1" stopColor="#1a2420" />
      </radialGradient>

      {COLOR_KEYS.map((k) => (
        <g key={k}>
          <radialGradient id={`halo-${k}`}>
            <stop offset="0" stopColor={PALETTE[k].c} stopOpacity="0.95" />
            <stop offset="0.35" stopColor={PALETTE[k].c} stopOpacity="0.38" />
            <stop offset="1" stopColor={PALETTE[k].c} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`bulb-${k}`} cx="0.4" cy="0.35" r="0.75">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.35" stopColor={PALETTE[k].c} />
            <stop offset="1" stopColor={PALETTE[k].d} />
          </radialGradient>
          <radialGradient id={`bauble-${k}`} cx="0.38" cy="0.32" r="0.85">
            <stop offset="0" stopColor={PALETTE[k].c} />
            <stop offset="1" stopColor={PALETTE[k].d} />
          </radialGradient>
        </g>
      ))}

      <clipPath id="treeClip">
        {TIER_PATHS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </clipPath>
    </defs>
  );
}

/* ------------------------------------------------------------------ */
/*  Parte dinámica                                                      */
/* ------------------------------------------------------------------ */

export function TreeArt({ lit, flashing }: { lit: number; flashing: boolean }) {
  const total = BULBS.length;
  const progress = lit / total;

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="block w-full overflow-visible"
      role="img"
      aria-hidden
    >
      <Defs />

      <Ground />
      <Foliage />

      {/* La luz de las bombillas ilumina el follaje */}
      <g clipPath="url(#treeClip)" style={{ mixBlendMode: "screen" }}>
        <motion.rect
          x="0"
          y="40"
          width={VIEW_W}
          height="440"
          fill="url(#warmLight)"
          initial={false}
          animate={{ opacity: flashing ? 1 : 0.04 + progress * 0.5 }}
          transition={{ duration: 0.6 }}
        />
      </g>

      {/* Reflejo cálido sobre la nieve */}
      <motion.ellipse
        cx="200"
        cy="512"
        rx="170"
        ry="22"
        fill="url(#warmLight)"
        style={{ mixBlendMode: "screen" }}
        initial={false}
        animate={{ opacity: flashing ? 1 : progress * 0.7 }}
        transition={{ duration: 0.6 }}
      />

      {/* Focos */}
      {BULBS.map((b, i) => {
        const on = RANK[i] < lit;
        const col = PALETTE[b.color];
        return (
          <g key={i}>
            {/* halo de luz */}
            <motion.circle
              cx={b.x}
              cy={b.y}
              r="26"
              fill={`url(#halo-${b.color})`}
              style={{
                mixBlendMode: "screen",
                animationDelay: on ? `${(i * 0.37) % 2}s` : undefined,
              }}
              initial={false}
              animate={{ opacity: on ? 1 : 0 }}
              transition={{ duration: 0.45 }}
              className={on ? "bulb-glow" : undefined}
            />
            {/* casquillo */}
            <rect x={b.x - 2.2} y={b.y - 8.4} width="4.4" height="4" rx="1" fill="#1d1d1d" />
            {/* onda al encender */}
            {on && (
              <motion.circle
                cx={b.x}
                cy={b.y}
                r="5"
                fill="none"
                stroke={col.c}
                strokeWidth="2"
                initial={{ scale: 1, opacity: 0.9 }}
                animate={{ scale: 5, opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ transformOrigin: `${b.x}px ${b.y}px` }}
              />
            )}
            {/* bombilla */}
            <motion.circle
              cx={b.x}
              cy={b.y}
              r="4.8"
              initial={false}
              animate={{ scale: on ? [0.7, 1.5, 1] : 1 }}
              transition={{ duration: 0.45 }}
              fill={on ? `url(#bulb-${b.color})` : "url(#bulb-off)"}
              style={{ transformOrigin: `${b.x}px ${b.y}px` }}
            />
          </g>
        );
      })}

      {/* Estrella */}
      <g>
        <motion.circle
          cx={CX}
          cy={STAR_CY}
          r="64"
          fill="url(#starGlow)"
          initial={false}
          animate={{ opacity: flashing ? 1 : 0.25 + progress * 0.6, scale: flashing ? 2.2 : 1 }}
          transition={{ duration: 0.8 }}
          style={{ transformOrigin: `${CX}px ${STAR_CY}px`, mixBlendMode: "screen" }}
        />
        <motion.g
          initial={false}
          animate={{ opacity: flashing ? 1 : 0.12 + progress * 0.7 }}
          transition={{ duration: 0.6 }}
        >
          <g className="star-rays">
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                d={`M ${CX - 3.5} ${STAR_CY} L ${CX} ${STAR_CY - (i % 2 === 0 ? 74 : 52)} L ${CX + 3.5} ${STAR_CY} Z`}
                fill="url(#ray)"
                transform={`rotate(${i * 45} ${CX} ${STAR_CY})`}
              />
            ))}
          </g>
        </motion.g>
        <motion.polygon
          className="tree-star"
          points={starPoints(CX, STAR_CY, 25, 10.5)}
          fill="url(#starFill)"
          stroke="#fff0b3"
          strokeWidth="2.5"
          strokeLinejoin="round"
          initial={false}
          animate={flashing ? { scale: [1, 1.9, 1.3], rotate: [0, 24, 0] } : { scale: 1 }}
          transition={{ duration: 1.2 }}
          style={{ transformOrigin: `${CX}px ${STAR_CY}px` }}
        />
      </g>
    </svg>
  );
}
