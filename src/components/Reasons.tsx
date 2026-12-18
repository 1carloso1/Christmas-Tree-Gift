"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Section } from "./ui";
import { bigBurst } from "@/lib/confetti";
import { reasons } from "@/content/content";

/** Mismo corazón del botón anterior, ahora como foco de cristal */
const HEART = "M0 8 C-14 -2 -12 -14 -5 -14 C-2 -14 0 -11 0 -9 C0 -11 2 -14 5 -14 C12 -14 14 -2 0 8 Z";
const S = 1.75; // escala del corazón

const W = 360;
const NAIL_L = 24;
const NAIL_R = 336;
const SAG = 36;
const ROW_GAP = 184;
const FIRST_ROW_Y = 78;
const BULB_DROP = 22; // alto del casquillo
const PER_ROW = 4; // máximo de focos por cable
const TILTS = [-3, 2, -2, 3, -2, 2, -3, 2, -2, 3];

type Light = { n: number; x: number; y: number; tilt: number };

/**
 * Reparte las razones en cables (filas) sueltos: 10 → 4 + 3 + 3.
 * Cada cable cuelga de dos clavos y sigue de largo hacia los bordes de la pared.
 * Los números siempre se leen de izquierda a derecha y de arriba abajo.
 */
function build(total: number) {
  const rows = Math.max(1, Math.ceil(total / PER_ROW));
  const base = Math.floor(total / rows);
  const extra = total % rows;
  const lights: Light[] = [];
  const wires: string[] = [];
  const rowYs: number[] = [];
  const slope = (2 * SAG) / ((NAIL_L + NAIL_R) / 2 - NAIL_L); // pendiente del cable en el clavo
  let n = 0;
  for (let r = 0; r < rows; r++) {
    const y = FIRST_ROW_Y + r * ROW_GAP;
    rowYs.push(y);
    const mid = (NAIL_L + NAIL_R) / 2;
    const ext = 44;
    wires.push(
      `M ${NAIL_L - ext} ${Math.round((y - slope * ext) * 10) / 10} L ${NAIL_L} ${y} Q ${mid} ${y + SAG * 2} ${NAIL_R} ${y} L ${NAIL_R + ext} ${Math.round((y - slope * ext) * 10) / 10}`,
    );
    const cnt = base + (r < extra ? 1 : 0);
    for (let k = 0; k < cnt; k++) {
      const t = (k + 0.5) / cnt;
      const x = (1 - t) ** 2 * NAIL_L + 2 * (1 - t) * t * mid + t * t * NAIL_R;
      const yy = y + 4 * SAG * t * (1 - t);
      lights.push({ n, x: Math.round(x * 10) / 10, y: Math.round(yy * 10) / 10, tilt: TILTS[n % TILTS.length] });
      n++;
    }
  }
  return { lights, wire: wires.join(" "), rowYs, viewH: rowYs[rows - 1] + SAG + 112 };
}

function Flicker({ seed, children, strength = 0.12 }: { seed: number; children: React.ReactNode; strength?: number }) {
  const dur = 2.2 + ((seed * 37) % 17) / 6;
  const lo = 1 - strength;
  return (
    <motion.g
      animate={{ opacity: [1, lo, 1, lo + 0.05, 1, lo - 0.04, 1] }}
      transition={{ duration: dur, repeat: Infinity, ease: "linear", delay: (seed % 5) * 0.37 }}
    >
      {children}
    </motion.g>
  );
}

export function Reasons() {
  const total = reasons.items.length;
  const { lights, wire, rowYs, viewH } = useMemo(() => build(total), [total]);
  const [opened, setOpened] = useState<Set<number>>(() => new Set());
  const [active, setActive] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const open = (i: number) => {
    setOpened((prev) => new Set(prev).add(i));
    setActive(i);
  };
  const close = () => {
    setActive(null);
    if (opened.size >= total && !done) {
      setDone(true);
      bigBurst();
    }
  };

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, opened, done]);

  const wallStyle = useMemo(
    () => ({
      backgroundColor: "#121c1b",
      backgroundImage: [
        "radial-gradient(circle at 13px 22px, rgba(255,255,255,0.05) 0 2.5px, transparent 3.5px)",
        "radial-gradient(circle at 13px 44px, rgba(255,255,255,0.035) 0 5px, transparent 6px)",
        "repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 2px, rgba(0,0,0,0.12) 2px 4px, transparent 4px 26px)",
        "linear-gradient(180deg, #1a2926 0%, #121e1d 55%, #0d1615 100%)",
      ].join(","),
      backgroundSize: "26px 66px, 26px 66px, 26px 100%, 100% 100%",
    }),
    [],
  );

  const current = active !== null ? reasons.items[active] : null;

  return (
    <Section id="razones" title={reasons.title} subtitle={reasons.subtitle}>
      <div className="mx-auto w-full max-w-[460px]">
        <div
          className="relative overflow-hidden rounded-3xl border border-black/70 shadow-[0_20px_50px_rgb(var(--c-ink)/0.35),inset_0_0_80px_rgba(0,0,0,0.55)]"
          style={wallStyle}
        >
          {/* mugre y viñeta de la pared */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.05), transparent 55%), radial-gradient(ellipse at 50% 55%, transparent 35%, rgba(0,0,0,0.6) 100%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>\")",
            }}
          />

          <svg viewBox={`0 0 ${W} ${viewH}`} className="relative block w-full">
            <defs>
              <filter id="rl-soft" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.4" />
              </filter>
              <radialGradient id="rl-spill">
                <stop offset="0" stopColor="#ff4d6d" stopOpacity="0.5" />
                <stop offset="0.45" stopColor="#ff4d6d" stopOpacity="0.16" />
                <stop offset="1" stopColor="#ff4d6d" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="rl-halo">
                <stop offset="0" stopColor="#ff8aa0" stopOpacity="0.95" />
                <stop offset="0.35" stopColor="#ff4d6d" stopOpacity="0.4" />
                <stop offset="1" stopColor="#ff4d6d" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="rl-glassOff" cx="0.36" cy="0.3" r="0.95">
                <stop offset="0" stopColor="#6a2a3b" />
                <stop offset="0.55" stopColor="#2c0f1a" />
                <stop offset="1" stopColor="#120509" />
              </radialGradient>
              <radialGradient id="rl-glassOn" cx="0.4" cy="0.34" r="0.85">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.22" stopColor="#ffd3dc" />
                <stop offset="0.55" stopColor="#ff5d7a" />
                <stop offset="1" stopColor="#c4153a" />
              </radialGradient>
              <linearGradient id="rl-socket" x1="0" x2="1">
                <stop offset="0" stopColor="#2a2a2a" />
                <stop offset="0.35" stopColor="#0d0d0d" />
                <stop offset="1" stopColor="#030303" />
              </linearGradient>
              <radialGradient id="rl-nail" cx="0.35" cy="0.3" r="0.8">
                <stop offset="0" stopColor="#c9c9c9" />
                <stop offset="1" stopColor="#3a3a3a" />
              </radialGradient>
            </defs>

            {/* luz que cae sobre la pared */}
            {lights.map((l) =>
              opened.has(l.n) ? (
                <motion.circle
                  key={`sp-${l.n}`}
                  cx={l.x}
                  cy={l.y + 46}
                  r="120"
                  fill="url(#rl-spill)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                />
              ) : null,
            )}

            {/* cables: sombra, cuerpo y brillo */}
            <path d={wire} fill="none" stroke="#000" strokeOpacity="0.55" strokeWidth="7" strokeLinecap="round" transform="translate(3 6)" filter="url(#rl-soft)" />
            <path d={wire} fill="none" stroke="#0a0a0a" strokeWidth="5.4" strokeLinecap="round" />
            <path d={wire} fill="none" stroke="#3b3b3b" strokeOpacity="0.7" strokeWidth="1.1" strokeLinecap="round" transform="translate(-0.9 -1.2)" />

            {/* clavos */}
            {rowYs.flatMap((y) => [NAIL_L, NAIL_R].map((x) => ({ x, y }))).map((p, i) => (
              <g key={i}>
                <circle cx={p.x + 1.6} cy={p.y + 2.4} r="4.4" fill="#000" opacity="0.45" />
                <circle cx={p.x} cy={p.y} r="4" fill="url(#rl-nail)" stroke="#111" strokeWidth="0.6" />
                <circle cx={p.x - 1.2} cy={p.y - 1.3} r="1.1" fill="#fff" opacity="0.55" />
              </g>
            ))}

            {lights.map((l) => {
              const on = opened.has(l.n);
              const cy = l.y + BULB_DROP + 15.3;
              return (
                <g
                  key={l.n}
                  role="button"
                  tabIndex={0}
                  aria-label={`Luz ${l.n + 1}${on ? ", ya abierta" : ""}`}
                  onClick={() => open(l.n)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && open(l.n)}
                  style={{ cursor: "pointer", outline: "none" }}
                >
                  {/* sombra del foco en la pared */}
                  <path d={HEART} transform={`translate(${l.x + 3} ${cy + 5}) scale(${S})`} fill="#000" opacity="0.4" filter="url(#rl-soft)" />

                  {/* número pintado en la pared */}
                  <text
                    x={l.x}
                    y={cy + 8 * S + 27}
                    textAnchor="middle"
                    transform={`rotate(${l.tilt} ${l.x} ${cy + 8 * S + 20})`}
                    fontFamily="'Playfair Display Variable', Georgia, serif"
                    fontWeight="800"
                    fontSize="22"
                    fill={on ? "#ffe3e8" : "#e8dcc4"}
                    opacity={on ? 1 : 0.3}
                    style={{ filter: on ? "drop-shadow(0 0 5px rgba(255,93,122,0.95))" : "none", transition: "all .6s" }}
                  >
                    {l.n + 1}
                  </text>

                  {/* foco de cristal */}
                  <g transform={`translate(${l.x} ${cy}) scale(${S})`}>
                    <path d={HEART} fill="url(#rl-glassOff)" stroke="#000" strokeOpacity="0.7" strokeWidth="0.7" strokeLinejoin="round" />
                    <path d="M-3.4 -2.4 q1.1 -3 2.2 0 t2.2 0 t2.2 0" fill="none" stroke="#a98a6a" strokeOpacity="0.5" strokeWidth="0.45" />
                    {!on && (
                      <motion.path
                        d={HEART}
                        fill="#ff5d7a"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.2, 0] }}
                        transition={{ duration: 3.2, repeat: Infinity, delay: (l.n % 5) * 0.45 }}
                      />
                    )}
                    <ellipse cx="-5.2" cy="-7.2" rx="2.6" ry="1.3" transform="rotate(-35 -5.2 -7.2)" fill="#fff" opacity={on ? 0.85 : 0.22} />
                  </g>

                  {on && (
                    <motion.g
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 0.2, 1, 0.45, 1, 0.85, 1] }}
                      transition={{ duration: 0.9, times: [0, 0.1, 0.22, 0.34, 0.5, 0.62, 0.8, 1] }}
                    >
                      <Flicker seed={l.n + 3} strength={0.16}>
                        <circle cx={l.x} cy={cy} r="62" fill="url(#rl-halo)" style={{ mixBlendMode: "screen" }} />
                        <g transform={`translate(${l.x} ${cy}) scale(${S})`}>
                          <path d={HEART} fill="url(#rl-glassOn)" />
                          <path d="M-3.4 -2.4 q1.1 -3 2.2 0 t2.2 0 t2.2 0" fill="none" stroke="#fff6e0" strokeWidth="0.55" />
                          <ellipse cx="-5.2" cy="-7.2" rx="2.6" ry="1.3" transform="rotate(-35 -5.2 -7.2)" fill="#fff" opacity="0.9" />
                        </g>
                      </Flicker>
                    </motion.g>
                  )}

                  {/* casquillo */}
                  <rect x={l.x - 6.2} y={l.y - 1} width="12.4" height={BULB_DROP} rx="2.6" fill="url(#rl-socket)" stroke="#000" strokeWidth="0.6" />
                  {[5, 9, 13].map((o) => (
                    <line key={o} x1={l.x - 6.2} x2={l.x + 6.2} y1={l.y + o} y2={l.y + o} stroke="#2e2e2e" strokeWidth="0.8" />
                  ))}
                  <rect x={l.x - 7.4} y={l.y + BULB_DROP - 3} width="14.8" height="5.4" rx="2" fill="#1b1b1b" stroke="#000" strokeWidth="0.5" />
                  <line x1={l.x - 4.2} x2={l.x - 4.2} y1={l.y} y2={l.y + 16} stroke="#555" strokeOpacity="0.6" strokeWidth="0.8" strokeLinecap="round" />

                  {/* zona táctil amplia */}
                  <circle cx={l.x} cy={cy - 6} r="34" fill="transparent" />
                </g>
              );
            })}
          </svg>
        </div>

        <p className="mt-5 text-center text-sm tracking-widest text-ink/60 uppercase">
          {opened.size} de {total} luces encendidas
        </p>

        {done && (
          <motion.p
            className="font-script mt-5 text-center text-3xl text-accent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Y todavía me faltan muchas más.
          </motion.p>
        )}
      </div>

      <AnimatePresence>
        {current !== null && active !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`Razón ${active + 1}`}
          >
            <motion.div
              className="theme-night w-full max-w-md rounded-3xl border border-[#ff5d7a]/30 bg-[#0d1a1a] p-6 text-center shadow-[0_0_60px_rgba(255,77,109,0.25)]"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <svg viewBox="-34 -30 68 64" className="mx-auto h-24 w-24 overflow-visible" aria-hidden>
                <circle r="44" fill="url(#rl-halo)" style={{ mixBlendMode: "screen" }} />
                <path d={HEART} transform="scale(2.5)" fill="url(#rl-glassOn)" />
                <ellipse cx="-8" cy="-13" rx="4.2" ry="2.1" transform="rotate(-35 -8 -13)" fill="#fff" opacity="0.9" />
                <text y="4" textAnchor="middle" dominantBaseline="middle" fontFamily="'Playfair Display Variable', Georgia, serif" fontWeight="800" fontSize="16" fill="#5a0a1e">
                  {active + 1}
                </text>
              </svg>
              <p className="mt-3 text-xs tracking-widest text-[#ff9aae] uppercase">
                Razón {active + 1} de {total}
              </p>
              <p className="font-script mt-3 text-3xl leading-snug text-ink">{current}</p>
              <button
                type="button"
                onClick={close}
                className="mt-6 w-full cursor-pointer rounded-full bg-accent px-5 py-3.5 font-semibold text-paper transition hover:brightness-110"
              >
                Cerrar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
