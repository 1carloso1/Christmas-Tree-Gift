"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal, Section } from "./ui";
import { PhotoGallery, photosOf, type MorePhotos } from "./PhotoGallery";
import { gifts } from "@/content/content";
import { GiftBox } from "./GiftBox";

export function Gifts() {
  const [opened, setOpened] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<number | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);

  const open = (i: number) => {
    const firstTime = !opened.has(i);
    setOpened((prev) => new Set(prev).add(i));
    const show = () => {
      setPhotoIdx(0);
      setActive(i);
    };
    // La primera vez se deja ver cómo se abre la caja antes de mostrar la ficha.
    if (firstTime) window.setTimeout(show, 1100);
    else show();
  };

  // Cerrar con Escape
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const current: (typeof gifts.items)[number] & { morePhotos?: MorePhotos } | null = active !== null ? gifts.items[active] : null;
  const currentDate = current ? (photosOf(current)[photoIdx] ?? photosOf(current)[0]).date : "";

  return (
    <Section id="regalos" title={gifts.title} subtitle={gifts.subtitle}>
      <Reveal>
        <div className="relative overflow-x-clip">
          {/* piso nevado */}
          <div aria-hidden className="pointer-events-none absolute inset-x-[-6%] -bottom-4 h-24 rounded-[50%] bg-[radial-gradient(ellipse_at_50%_0%,rgb(var(--c-card-tint)/0.9),transparent_70%)]" />
          <div className="relative grid grid-cols-2 gap-x-2 gap-y-7 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10">
            {gifts.items.map((g, i) => (
              <div key={g.title} className={i % 2 === 1 ? "translate-y-5 sm:translate-y-0" : ""}>
                <GiftBox gift={g} number={i + 1} opened={opened.has(i)} onOpen={() => open(i)} />
              </div>
            ))}
          </div>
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
              className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-accent/30 bg-card p-4 shadow-2xl"
              initial={{ scale: 0.85, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overflow-hidden rounded-2xl">
                <PhotoGallery item={current} title={current.title} onIndex={setPhotoIdx} />
              </div>
              <motion.p
                key={currentDate}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-xs uppercase tracking-widest text-accent/80"
              >
                {currentDate}
              </motion.p>
              <h3 className="font-display mt-1 text-2xl text-ink">{current.title}</h3>
              <p className="mt-2 text-ink/80">{current.text}</p>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="mt-5 w-full cursor-pointer rounded-full bg-accent px-5 py-3.5 font-semibold text-paper transition hover:brightness-110"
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
