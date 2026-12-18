"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Photo, Reveal, Section } from "./ui";
import { gifts, type Gift } from "@/content/content";

const COLORS: Record<Gift["color"], { box: string; lid: string; ribbon: string }> = {
  red: { box: "#b3262f", lid: "#d6404a", ribbon: "#f6c453" },
  gold: { box: "#c99a2e", lid: "#f6c453", ribbon: "#b3262f" },
  green: { box: "#1f6b4f", lid: "#2f9e72", ribbon: "#fff4df" },
  blue: { box: "#2a5a9a", lid: "#4a86d6", ribbon: "#f6c453" },
};

function GiftBox({ gift, opened, onOpen }: { gift: Gift; opened: boolean; onOpen: () => void }) {
  const c = COLORS[gift.color];
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Abrir regalo: ${gift.title}`}
      className="group flex w-full cursor-pointer flex-col items-center gap-3 rounded-2xl p-3 outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="w-28 sm:w-32 lg:w-36"
        whileHover={{ y: -6, rotate: -2 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 300, damping: 14 }}
      >
        {/* cuerpo */}
        <rect x="18" y="52" width="84" height="56" rx="4" fill={c.box} />
        <rect x="54" y="52" width="12" height="56" fill={c.ribbon} />
        {/* tapa */}
        <motion.g
          initial={false}
          animate={opened ? { y: -22, rotate: -14 } : { y: 0, rotate: 0 }}
          style={{ transformOrigin: "20px 52px" }}
          transition={{ type: "spring", stiffness: 160, damping: 12 }}
        >
          <rect x="12" y="38" width="96" height="18" rx="4" fill={c.lid} />
          <rect x="54" y="38" width="12" height="18" fill={c.ribbon} />
          <path
            d="M60 38 C44 18 28 24 40 36 Z M60 38 C76 18 92 24 80 36 Z"
            fill={c.ribbon}
          />
        </motion.g>
        {opened && (
          <motion.text
            x="60"
            y="46"
            textAnchor="middle"
            fontSize="20"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            ✨
          </motion.text>
        )}
      </motion.svg>
      <span className="font-display text-center text-base leading-tight text-cream/90 group-hover:text-gold">
        {gift.title}
      </span>
    </button>
  );
}

export function Gifts() {
  const [opened, setOpened] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<number | null>(null);

  const open = (i: number) => {
    setOpened((prev) => new Set(prev).add(i));
    setActive(i);
  };

  // Cerrar con Escape
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const current = active !== null ? gifts.items[active] : null;

  return (
    <Section id="regalos" title={gifts.title} subtitle={gifts.subtitle}>
      <Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {gifts.items.map((g, i) => (
            <GiftBox key={g.title} gift={g} opened={opened.has(i)} onOpen={() => open(i)} />
          ))}
        </div>
      </Reveal>

      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            <motion.div
              className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-gold/30 bg-pine p-4 shadow-2xl"
              initial={{ scale: 0.85, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <Photo src={current.photo} alt={current.title} />
              </div>
              <p className="mt-4 text-xs uppercase tracking-widest text-gold/80">
                {current.date}
              </p>
              <h3 className="font-display mt-1 text-2xl text-cream">{current.title}</h3>
              <p className="mt-2 text-cream/80">{current.text}</p>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="mt-5 w-full cursor-pointer rounded-full bg-gold px-5 py-3.5 font-semibold text-night transition hover:brightness-110"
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
