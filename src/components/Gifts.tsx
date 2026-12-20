"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Photo, Reveal, Section } from "./ui";
import { gifts } from "@/content/content";
import type { Gift } from "@/content/content";
import { GiftBox } from "./GiftBox";

type GiftWithMore = Gift & { morePhotos?: (string | { photo: string; date?: string })[] };

/** Lista de fotos del regalo con su fecha: la primera es `photo` + `date`; las extra heredan `date` si no traen la suya. */
function photosOf(gift: GiftWithMore): { src: string; date: string }[] {
  return [
    { src: gift.photo, date: gift.date },
    ...(gift.morePhotos ?? []).map((p) =>
      typeof p === "string" ? { src: p, date: gift.date } : { src: p.photo, date: p.date ?? gift.date },
    ),
  ];
}

/** Fotos del regalo: siempre empieza en `photo`; si hay `morePhotos`, se desliza (o con flechas/puntos). Avisa qué foto se ve para cambiar la fecha. */
function GiftGallery({ gift, onIndex }: { gift: GiftWithMore; onIndex: (i: number) => void }) {
  const photos = photosOf(gift);
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = photos.length > 1;

  const goTo = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    const n = Math.max(0, Math.min(photos.length - 1, i));
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={scroller}
        onScroll={(e) => {
          const el = e.currentTarget;
          const n = Math.round(el.scrollLeft / el.clientWidth);
          setIndex(n);
          onIndex(n);
        }}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map(({ src }, i) => (
          <div key={src + i} className="aspect-[4/3] w-full shrink-0 snap-center">
            <Photo src={src} alt={many ? `${gift.title} (${i + 1} de ${photos.length})` : gift.title} />
          </div>
        ))}
      </div>

      {many && (
        <>
          {index > 0 && (
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Foto anterior"
              className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-xl text-white backdrop-blur-sm transition hover:bg-black/60"
            >
              ‹
            </button>
          )}
          {index < photos.length - 1 && (
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Foto siguiente"
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-xl text-white backdrop-blur-sm transition hover:bg-black/60"
            >
              ›
            </button>
          )}
          <span className="absolute right-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-xs text-white backdrop-blur-sm">
            {index + 1} / {photos.length}
          </span>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {photos.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ir a la foto ${i + 1}`}
                className={`h-2 cursor-pointer rounded-full transition-all ${i === index ? "w-5 bg-white" : "w-2 bg-white/55"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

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

  const current: GiftWithMore | null = active !== null ? gifts.items[active] : null;
  const currentDate = current ? (photosOf(current)[photoIdx] ?? photosOf(current)[0]).date : "";

  return (
    <Section id="regalos" title={gifts.title} subtitle={gifts.subtitle}>
      <Reveal>
        <div className="relative">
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
              <GiftGallery gift={current} onIndex={setPhotoIdx} />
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
