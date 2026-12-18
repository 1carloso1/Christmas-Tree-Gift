"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { bigBurst } from "@/lib/confetti";
import { intro, site, ui } from "@/content/content";
import { fill } from "./ui";
// BULBS solo se usa para saber cuántos toques hacen falta (14, igual que los focos del árbol 3D).
import { BULBS, TreeArt } from "./TreeArt";

// three.js pesa bastante: se carga solo en el navegador y solo cuando se muestra el árbol.
const Tree3D = dynamic(() => import("./Tree3D").then((m) => m.Tree3D), {
  ssr: false,
  loading: () => null,
});

type Phase = "playing" | "flash";

/** Generador determinista para que las estrellas de fondo no cambien en cada render */
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function ChristmasTree({ onUnlock }: { onUnlock: () => void }) {
  const total = BULBS.length;
  const [lit, setLit] = useState(0);
  const [phase, setPhase] = useState<Phase>("playing");
  // Si el dispositivo no soporta WebGL, caemos al árbol ilustrado (SVG)
  const [noWebgl, setNoWebgl] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleClick = useCallback(() => {
    if (phase !== "playing") return;
    const next = lit + 1;
    setLit(next);
    if (next >= total) {
      setPhase("flash");
      bigBurst();
      timer.current = setTimeout(onUnlock, 2200);
    }
  }, [lit, phase, total, onUnlock]);

  const hint =
    lit === 0
      ? intro.hint
      : lit < total / 2
        ? intro.hintMid
        : lit < total
          ? intro.hintAlmost
          : "";

  const flashing = phase === "flash";
  const progress = flashing ? 1 : lit / total;

  // Estrellitas del cielo y luces desenfocadas (bokeh) del fondo
  const stars = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: 44 }, () => ({
      left: r() * 100,
      top: r() * 70,
      size: 1 + r() * 2.2,
      delay: r() * 4,
      dur: 2.5 + r() * 3,
    }));
  }, []);
  const bokeh = useMemo(() => {
    const r = rng(21);
    const colors = ["#ffc94d", "#ff5468", "#8fd4ff", "#fff3d1", "#ff9ad5"];
    return Array.from({ length: 9 }, (_, i) => ({
      left: 4 + r() * 92,
      bottom: 2 + r() * 34,
      size: 40 + r() * 90,
      color: colors[i % colors.length],
    }));
  }, []);

  return (
    <motion.div
      key="tree"
      className="theme-night relative z-10 flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 py-8 short:py-3"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Cielo nocturno */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,var(--sky1)_0%,var(--sky2)_45%,var(--sky3)_100%)]" />
        {stars.map((s, i) => (
          <span
            key={i}
            className="sky-star absolute rounded-full bg-white"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.dur}s`,
            }}
          />
        ))}
        {/* Luces desenfocadas que se encienden con el árbol */}
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: flashing ? 1 : 0.1 + progress * 0.75 }}
          transition={{ duration: 0.8 }}
        >
          {bokeh.map((b, i) => (
            <span
              key={i}
              className="absolute rounded-full blur-2xl"
              style={{
                left: `${b.left}%`,
                bottom: `${b.bottom}%`,
                width: b.size,
                height: b.size,
                background: b.color,
                opacity: 0.28,
              }}
            />
          ))}
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(2,6,14,0.75)_100%)]" />
      </div>

      <motion.p
        className="font-script mb-1 bg-gradient-to-b from-[#fff3c4] to-accent bg-clip-text text-4xl text-transparent short:text-2xl sm:text-5xl"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {fill(ui.treeTitle, { nombre: site.recipient })}
      </motion.p>

      <div
        role="button"
        tabIndex={0}
        onClick={noWebgl ? handleClick : undefined}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick();
          }
        }}
        aria-label="Árbol de Navidad. Tócalo para encender las luces. Arrástralo para girarlo."
        className={`tree-btn relative cursor-pointer rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-accent/70 ${
          noWebgl
            ? "w-[min(88vw,calc(60dvh*0.74),440px)] lg:w-[min(calc(66dvh*0.74),520px)]"
            : "aspect-[3/4] w-[min(92vw,calc(62dvh*0.75),460px)] lg:w-[min(calc(68dvh*0.75),540px)]"
        }`}
      >
        {/* Resplandor detrás del árbol, crece con las luces */}
        <motion.div
          aria-hidden
          className="absolute inset-x-[-12%] top-[8%] -z-10 h-[88%] rounded-full bg-[radial-gradient(circle,rgba(255,196,90,0.55)_0%,rgba(255,150,60,0.18)_45%,transparent_70%)]"
          initial={false}
          animate={{
            opacity: flashing ? 1 : 0.05 + progress * 0.9,
            scale: flashing ? 1.6 : 0.75 + progress * 0.3,
          }}
          transition={{ duration: 0.7 }}
        />

        <motion.div
          className={noWebgl ? undefined : "absolute inset-0"}
          animate={flashing ? { scale: [1, 1.06, 1] } : { scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          {noWebgl ? (
            <TreeArt lit={lit} flashing={flashing} />
          ) : (
            <Tree3D lit={lit} flashing={flashing} onTap={handleClick} onFail={() => setNoWebgl(true)} />
          )}
        </motion.div>

        {/* Pista visual para empezar: anillo que late sobre el árbol */}
        <AnimatePresence>
          {lit === 0 && (
            <motion.span
              aria-hidden
              className="pointer-events-none absolute top-[46%] left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent/80"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 0.9, 0], scale: [0.6, 1.5, 1.9] }}
              exit={{ opacity: 0, transition: { duration: 0.25, repeat: 0 } }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 h-8 short:mt-2">
        <AnimatePresence mode="wait">
          <motion.p
            key={hint}
            className="text-lg tracking-[0.18em] text-ink/80 uppercase"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {hint}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Destello a pantalla completa */}
      <AnimatePresence>
        {flashing && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-50 bg-[radial-gradient(circle_at_50%_30%,#fff_0%,#ffe9a8_35%,transparent_75%)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2, times: [0, 0.25, 0.6, 1] }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
