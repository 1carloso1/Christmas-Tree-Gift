"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Photo, Section } from "./ui";
import * as content from "@/content/content";

/** Forma del bloque `tribute` de content.ts. */
export type TributeContent = {
  title: string;
  subtitle?: string;
  items: { photo: string; label: string; text: string }[];
};

const arrow =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-accent/40 bg-card/90 text-2xl text-accent shadow-md transition hover:bg-accent hover:text-card disabled:cursor-default disabled:opacity-30 disabled:hover:bg-card/90 disabled:hover:text-accent";

/**
 * Homenaje: carrusel 3D con las fotos favoritas de ella. La foto del centro va al
 * frente (marco dorado) y las demás se inclinan a los lados. Se desliza con el dedo,
 * con las flechas, con los puntos o con el teclado. Si `tribute` no está en
 * content.ts, la sección no se muestra.
 */
export function Tribute() {
  const tribute = (content as { tribute?: TributeContent }).tribute;
  const [idx, setIdx] = useState(0);
  const items = tribute?.items ?? [];
  if (!tribute || items.length === 0) return null;

  const many = items.length > 1;
  const go = (i: number) => setIdx(Math.max(0, Math.min(items.length - 1, i)));
  const current = items[Math.min(idx, items.length - 1)];

  return (
    <Section id="homenaje" title={tribute.title} subtitle={tribute.subtitle} wide>
      <div
        role="region"
        aria-roledescription="carrusel"
        aria-label={tribute.title}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(idx + 1);
          if (e.key === "ArrowLeft") go(idx - 1);
        }}
        className="relative -mx-4 overflow-x-clip px-4 outline-none sm:-mx-5 sm:px-5"
      >
        <motion.div
          onPanEnd={(_, info) => {
            if (info.offset.x < -40) go(idx + 1);
            else if (info.offset.x > 40) go(idx - 1);
          }}
          style={{ touchAction: "pan-y", perspective: 1100 }}
          className="relative mx-auto h-[84vw] max-h-[360px] w-full max-w-3xl sm:h-[480px] sm:max-h-none"
        >
          {items.map((p, i) => {
            const off = i - idx;
            return (
              <div
                key={p.photo + i}
                className="absolute top-2 left-1/2 w-[58%] -translate-x-1/2 [transform-style:preserve-3d] sm:w-[330px]"
              >
                <motion.button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={p.label}
                  aria-current={off === 0}
                  animate={{
                    x: `${off * 62}%`,
                    rotateY: off * -38,
                    scale: off === 0 ? 1 : 0.8,
                    opacity: Math.abs(off) > 2 ? 0 : off === 0 ? 1 : 0.65,
                  }}
                  transition={{ type: "spring", stiffness: 160, damping: 22 }}
                  style={{
                    zIndex: 10 - Math.abs(off),
                    transformStyle: "preserve-3d",
                    pointerEvents: Math.abs(off) > 2 ? "none" : "auto",
                  }}
                  className="block w-full cursor-pointer rounded-[3px] bg-gradient-to-br from-[#f2d48a] via-[#b8862b] to-[#f7e2a6] p-[6px] shadow-[0_22px_44px_rgb(var(--c-ink)/0.38)]"
                >
                  <div className="bg-[#fffaf0] p-2.5">
                    <div className="aspect-[4/5] overflow-hidden shadow-[inset_0_0_14px_rgba(0,0,0,0.35)]">
                      <Photo src={p.photo} alt={p.label} />
                    </div>
                  </div>
                </motion.button>
              </div>
            );
          })}
        </motion.div>

        {/* plaquita */}
        <div className="relative z-20 mx-auto -mt-1 max-w-sm text-center" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-[3px] border border-[#b8862b]/60 bg-[#fffaf0] px-4 py-3 shadow-[0_8px_18px_rgb(var(--c-ink)/0.15)]"
            >
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#b8862b]">
                N.º {idx + 1} de {items.length}
              </p>
              <p className="font-display text-xl text-ink">{current.label}</p>
              <p className="mt-0.5 text-sm text-ink/70">{current.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {many && (
          <div className="mt-6 flex items-center justify-center gap-5">
            <button type="button" aria-label="Foto anterior" disabled={idx === 0} onClick={() => go(idx - 1)} className={arrow}>
              ‹
            </button>
            <div className="flex gap-2">
              {items.map((p, i) => (
                <button
                  key={p.photo + i}
                  type="button"
                  aria-label={`Ir a ${p.label}`}
                  onClick={() => go(i)}
                  className={`h-2 cursor-pointer rounded-full transition-all ${i === idx ? "w-6 bg-accent" : "w-2 bg-accent/30"}`}
                />
              ))}
            </div>
            <button type="button" aria-label="Foto siguiente" disabled={idx === items.length - 1} onClick={() => go(idx + 1)} className={arrow}>
              ›
            </button>
          </div>
        )}
      </div>
    </Section>
  );
}
