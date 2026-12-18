"use client";

import { useId } from "react";
import { motion } from "motion/react";
import type { Gift } from "@/content/content";

/** Papel y listón de cada color de regalo ("color" en content.ts). */
const LOOKS: Record<
  Gift["color"],
  { paper: string; paperDark: string; ribbon: string; ribbonDark: string; ribbonLight: string; pattern: "dots" | "stripes" | "stars" | "snow"; mark: string }
> = {
  red: { paper: "#c1272d", paperDark: "#8f1a22", ribbon: "#f3c14b", ribbonDark: "#b8862a", ribbonLight: "#fff0b8", pattern: "dots", mark: "#ffffff" },
  gold: { paper: "#e2b04a", paperDark: "#b3862a", ribbon: "#b3202c", ribbonDark: "#7c1019", ribbonLight: "#f06a6f", pattern: "stripes", mark: "#fff3cf" },
  green: { paper: "#1f7a55", paperDark: "#124d36", ribbon: "#fff1d6", ribbonDark: "#cdb98f", ribbonLight: "#ffffff", pattern: "stars", mark: "#f6d36a" },
  blue: { paper: "#f4efe6", paperDark: "#d3c9b8", ribbon: "#c1272d", ribbonDark: "#8f1a22", ribbonLight: "#ff7b80", pattern: "snow", mark: "#9bb7d4" },
};

function Sparkle({ x, y, delay, scale = 1 }: { x: number; y: number; delay: number; scale?: number }) {
  return (
    <motion.path
      d="M0 -7 L1.6 -1.6 L7 0 L1.6 1.6 L0 7 L-1.6 1.6 L-7 0 L-1.6 -1.6 Z"
      fill="#f2b632"
      stroke="#fff6d8"
      strokeWidth=".8"
      style={{ x, scale }}
      initial={{ opacity: 0, y: y + 8 }}
      animate={{ opacity: [0, 1, 0], y: [y + 8, y - 26], rotate: [0, 90] }}
      transition={{ duration: 1.8, delay, repeat: Infinity, ease: "easeOut" }}
    />
  );
}

/** Regalo envuelto: papel con estampado, listón de satén, moño y etiqueta numerada. Al abrirse salta la tapa y asoma la foto. */
export function GiftBox({
  gift,
  number,
  opened,
  onOpen,
}: {
  gift: Gift;
  number: number;
  opened: boolean;
  onOpen: () => void;
}) {
  const id = useId().replace(/:/g, "");
  const c = LOOKS[gift.color];
  const paper = `url(#paper-${id})`;
  const shade = `url(#shade-${id})`;
  const satin = `url(#satin-${id})`;
  const bow = `url(#bow-${id})`;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Abrir regalo: ${gift.title}`}
      className="group relative flex w-full cursor-pointer flex-col items-center rounded-2xl p-1 outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
    >
      <motion.svg
        viewBox="0 0 160 170"
        className="w-full max-w-[170px] overflow-visible sm:max-w-[210px]"
        whileHover={{ y: -6, rotate: -1.5 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 14 }}
      >
        <defs>
          <pattern id={`paper-${id}`} width="16" height="16" patternUnits="userSpaceOnUse" patternTransform={c.pattern === "stripes" ? "rotate(45)" : undefined}>
            <rect width="16" height="16" fill={c.paper} />
            {c.pattern === "dots" && (
              <>
                <circle cx="4" cy="4" r="1.7" fill={c.mark} opacity=".85" />
                <circle cx="12" cy="12" r="1.7" fill={c.mark} opacity=".85" />
              </>
            )}
            {c.pattern === "stripes" && <rect width="16" height="5" fill={c.paperDark} opacity=".55" />}
            {c.pattern === "stars" && <path d="M8 3 L9.2 6.6 L13 6.8 L10 9 L11 12.8 L8 10.6 L5 12.8 L6 9 L3 6.8 L6.8 6.6Z" fill={c.mark} opacity=".9" />}
            {c.pattern === "snow" && <path d="M8 3v10M3.7 5.5l8.6 5M3.7 10.5l8.6-5" stroke={c.mark} strokeWidth="1.1" strokeLinecap="round" />}
          </pattern>
          <linearGradient id={`shade-${id}`} x1="0" x2="1">
            <stop offset="0" stopColor="#000" stopOpacity=".18" />
            <stop offset=".35" stopColor="#fff" stopOpacity=".1" />
            <stop offset="1" stopColor="#000" stopOpacity=".34" />
          </linearGradient>
          <linearGradient id={`satin-${id}`} x1="0" x2="1">
            <stop offset="0" stopColor={c.ribbonDark} />
            <stop offset=".3" stopColor={c.ribbonLight} />
            <stop offset=".55" stopColor={c.ribbon} />
            <stop offset="1" stopColor={c.ribbonDark} />
          </linearGradient>
          <radialGradient id={`bow-${id}`} cx=".4" cy=".3" r=".9">
            <stop offset="0" stopColor={c.ribbonLight} />
            <stop offset=".5" stopColor={c.ribbon} />
            <stop offset="1" stopColor={c.ribbonDark} />
          </radialGradient>
          <radialGradient id={`glow-${id}`} cx=".5" cy=".6" r=".6">
            <stop offset="0" stopColor="#ffd96b" stopOpacity=".9" />
            <stop offset="1" stopColor="#ffd96b" stopOpacity="0" />
          </radialGradient>
          <clipPath id={`clip-${id}`}>
            <rect x="48" y="46" width="64" height="48" rx="2" />
          </clipPath>
        </defs>

        {/* sombra en el piso */}
        <ellipse cx="80" cy="152" rx="62" ry="8" className="fill-ink" opacity=".28" />

        {/* luz que sale al abrir */}
        {opened && (
          <motion.ellipse
            cx="80"
            cy="64"
            rx="70"
            ry="52"
            fill={`url(#glow-${id})`}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 1, 0.7], scale: 1 }}
            transition={{ duration: 0.9 }}
          />
        )}

        {/* foto asomando dentro de la caja */}
        {opened && (
          <motion.g initial={{ y: 30, opacity: 0 }} animate={{ y: -2, opacity: 1 }} transition={{ delay: 0.25, type: "spring", stiffness: 120, damping: 14 }}>
            <g transform="rotate(-5 80 76)">
              <rect x="44" y="42" width="72" height="62" rx="3" fill="#fff7e8" />
              <image href={gift.photo} x="48" y="46" width="64" height="48" preserveAspectRatio="xMidYMid slice" clipPath={`url(#clip-${id})`} />
            </g>
          </motion.g>
        )}

        {/* cuerpo de la caja */}
        <rect x="26" y="78" width="108" height="72" rx="4" fill={paper} />
        <rect x="26" y="78" width="108" height="72" rx="4" fill={shade} />
        <rect x="68" y="78" width="24" height="72" fill={satin} />
        <rect x="68" y="78" width="24" height="6" fill="#000" opacity=".18" />
        <rect x="26" y="146" width="108" height="4" rx="2" fill="#000" opacity=".22" />

        {/* tapa + moño */}
        <motion.g
          initial={false}
          animate={opened ? { y: -38, rotate: -16, x: -14 } : { y: 0, rotate: 0, x: 0 }}
          style={{ transformOrigin: "28px 80px" }}
          transition={{ type: "spring", stiffness: 140, damping: 11 }}
        >
          <rect x="18" y="58" width="124" height="26" rx="5" fill={paper} />
          <rect x="18" y="58" width="124" height="26" rx="5" fill={shade} />
          <rect x="18" y="80" width="124" height="4" rx="2" fill="#000" opacity=".25" />
          <rect x="68" y="58" width="24" height="26" fill={satin} />
          <path d="M80 58 C54 18 20 30 38 52 C48 62 70 62 80 58Z" fill={bow} />
          <path d="M80 58 C106 18 140 30 122 52 C112 62 90 62 80 58Z" fill={bow} />
          <path d="M74 56 C58 34 42 38 48 50 C54 56 66 57 74 56Z" fill={c.ribbonDark} opacity=".35" />
          <path d="M86 56 C102 34 118 38 112 50 C106 56 94 57 86 56Z" fill={c.ribbonDark} opacity=".35" />
          <path d="M78 60 C70 76 60 86 50 92 L60 98 C70 90 78 78 82 64Z" fill={bow} />
          <path d="M82 60 C90 76 100 86 110 92 L100 98 C90 90 82 78 78 64Z" fill={bow} />
          <ellipse cx="80" cy="58" rx="9" ry="8" fill={bow} />
          <ellipse cx="77.5" cy="55.5" rx="3" ry="2.4" fill="#fff" opacity=".55" />
        </motion.g>

        {/* etiqueta colgando */}
        <motion.g
          style={{ transformOrigin: "108px 92px" }}
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 3.4 + (number % 3) * 0.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M108 92 C112 100 112 104 110 110" stroke="#e9d9b0" strokeWidth="1.2" fill="none" />
          <g transform="translate(97 108) rotate(8)">
            <path d="M4 0 H26 L30 4 V30 H0 V4 Z" fill="#fff4df" stroke="#d9c79c" strokeWidth=".8" />
            <circle cx="15" cy="5" r="1.6" fill="#b88a2e" />
            <text x="15" y="24" textAnchor="middle" fontSize="15" fill="#8f1a22" style={{ fontFamily: "'Dancing Script Variable', cursive", fontWeight: 700 }}>
              {number}
            </text>
          </g>
        </motion.g>

        {opened && (
          <g>
            <Sparkle x={34} y={50} delay={0} />
            <Sparkle x={126} y={44} delay={0.5} scale={0.8} />
            <Sparkle x={80} y={22} delay={1} scale={1.2} />
          </g>
        )}
      </motion.svg>

      <span className="font-script -mt-1 text-center text-[clamp(1.2rem,5.4vw,1.5rem)] leading-tight text-ink/90 transition group-hover:text-accent">
        {gift.title}
      </span>
    </button>
  );
}
