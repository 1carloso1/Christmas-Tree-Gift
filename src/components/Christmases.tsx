"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Photo, Section } from "./ui";
import { christmases, type ChristmasPhoto } from "@/content/content";

const TILTS = [-2.2, 1.6, -1.2, 2.2, -1.8, 1.2];

export function Christmases() {
  const { years } = christmases;
  const [idx, setIdx] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const year = years[idx];

  // Mantiene el año elegido a la vista en la fila de años (sin mover la página)
  useEffect(() => {
    const box = tabsRef.current;
    const el = box?.querySelector<HTMLElement>(`[data-year="${year.year}"]`);
    if (!box || !el) return;
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.clientWidth) / 2, behavior: "smooth" });
  }, [year.year]);

  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    setIdx((i) => (e.key === "ArrowRight" ? Math.min(years.length - 1, i + 1) : Math.max(0, i - 1)));
  };

  const slide = (dir: 1 | -1) => {
    const t = trackRef.current;
    if (t) t.scrollBy({ left: dir * Math.min(320, t.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <Section id="navidades" title={christmases.title} subtitle={christmases.subtitle} wide>
      {/* Años */}
      <div
        ref={tabsRef}
        role="tablist"
        aria-label="Año de la Navidad"
        onKeyDown={onTabKey}
        className="-mx-4 flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:mx-0 sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {years.map((y, i) => (
          <button
            key={y.year}
            type="button"
            role="tab"
            data-year={y.year}
            aria-selected={i === idx}
            tabIndex={i === idx ? 0 : -1}
            onClick={() => setIdx(i)}
            className={`relative shrink-0 cursor-pointer rounded-full border px-5 py-2.5 font-display text-lg tracking-wide transition outline-none focus-visible:ring-2 focus-visible:ring-accent/70 ${
              i === idx
                ? "border-accent bg-accent text-paper shadow-[0_6px_20px_rgb(var(--c-accent)/0.4)]"
                : "border-accent/30 bg-paper/50 text-ink/80 hover:border-accent/70 hover:text-accent"
            }`}
          >
            {y.year}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={year.year}
          role="tabpanel"
          aria-label={`Navidad ${year.year}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28 }}
          className="mt-8 text-center"
        >
          <h3 className="font-display text-6xl text-ink text-glow sm:text-7xl">{year.year}</h3>
          <p className="font-script mx-auto mt-2 max-w-xl px-2 text-2xl text-accent sm:text-3xl">{year.caption}</p>

          {year.photos.length === 0 ? (
            <div className="mx-auto mt-8 grid h-64 max-w-sm place-items-center rounded-3xl border border-dashed border-accent/30 px-6 text-ink/60">
              {christmases.emptyYear}
            </div>
          ) : (
            <div className="relative">
              <div
                ref={trackRef}
                className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[14vw] pt-5 pb-8 [scrollbar-width:none] sm:px-10 [&::-webkit-scrollbar]:hidden [&>*:first-child]:ml-auto [&>*:last-child]:mr-auto"
              >
                {year.photos.map((ph, i) => (
                  <PhotoCard key={ph.src + i} photo={ph} year={year.year} index={i} onOpen={() => setViewer(i)} />
                ))}
              </div>
              {year.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Foto anterior"
                    onClick={() => slide(-1)}
                    className="absolute top-1/2 left-1 hidden h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-accent/40 bg-paper/80 text-accent backdrop-blur transition hover:bg-accent hover:text-paper sm:grid"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Foto siguiente"
                    onClick={() => slide(1)}
                    className="absolute top-1/2 right-1 hidden h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-accent/40 bg-paper/80 text-accent backdrop-blur transition hover:bg-accent hover:text-paper sm:grid"
                  >
                    ›
                  </button>
                  <p className="text-sm tracking-widest text-ink/50 uppercase">
                    {year.photos.length} fotos · {christmases.hint}
                  </p>
                </>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {viewer !== null && (
          <Viewer photos={year.photos} year={year.year} start={viewer} onClose={() => setViewer(null)} />
        )}
      </AnimatePresence>
    </Section>
  );
}

function PhotoCard({
  photo,
  year,
  index,
  onOpen,
}: {
  photo: ChristmasPhoto;
  year: number;
  index: number;
  onOpen: () => void;
}) {
  const tilt = TILTS[index % TILTS.length];
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={`Ver foto ${index + 1} de la Navidad ${year}`}
      initial={{ rotate: tilt }}
      whileHover={{ rotate: 0, y: -6 }}
      whileTap={{ scale: 0.97 }}
      className="relative w-[72vw] max-w-[300px] shrink-0 snap-center cursor-pointer rounded-sm bg-[#fff4df] p-2.5 pb-11 shadow-[0_14px_32px_rgb(var(--c-ink)/0.28)] outline-none focus-visible:ring-2 focus-visible:ring-accent/80 sm:w-[300px]"
    >
      <div className="aspect-[4/5] overflow-hidden bg-paper/20">
        <Photo src={photo.src} alt={photo.alt ?? `Navidad ${year}`} />
      </div>
      <span className="font-script absolute inset-x-3 bottom-2 truncate text-center text-2xl text-[#3b2a1a]">
        {photo.caption ?? `Navidad ${year}`}
      </span>
      {/* cinta */}
      <span
        aria-hidden
        className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 -rotate-3 bg-accent/60 shadow-sm"
        style={{ clipPath: "polygon(4% 0, 100% 6%, 96% 100%, 0 94%)" }}
      />
    </motion.button>
  );
}

/** Visor a pantalla completa: flechas, teclado y deslizar con el dedo */
function Viewer({
  photos,
  year,
  start,
  onClose,
}: {
  photos: ChristmasPhoto[];
  year: number;
  start: number;
  onClose: () => void;
}) {
  const [i, setI] = useState(start);
  const n = photos.length;
  const go = useCallback((d: number) => setI((v) => Math.min(n - 1, Math.max(0, v + d))), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  const ph = photos[i];
  const isSvg = ph.src.endsWith(".svg");

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Fotos de la Navidad ${year}`}
      className="theme-night fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/90 p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Cerrar"
        onClick={onClose}
        className="absolute top-[max(0.75rem,env(safe-area-inset-top))] right-3 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/10 text-2xl text-ink transition hover:bg-white/20"
      >
        ×
      </button>

      <motion.div
        key={i}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.5}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) go(1);
          else if (info.offset.x > 60) go(-1);
        }}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-full max-w-full cursor-grab flex-col items-center active:cursor-grabbing"
      >
        <Image
          src={ph.src}
          alt={ph.alt ?? `Navidad ${year}`}
          width={1600}
          height={1600}
          unoptimized={isSvg}
          draggable={false}
          style={{ width: "auto", height: "auto" }}
          className="max-h-[76dvh] max-w-[92vw] rounded-md object-contain shadow-2xl select-none"
        />
        <p className="font-script mt-4 text-center text-3xl text-accent">{ph.caption ?? `Navidad ${year}`}</p>
        <p className="mt-1 text-sm tracking-widest text-ink/60">
          {i + 1} / {n}
        </p>
      </motion.div>

      {n > 1 && (
        <>
          <button
            type="button"
            aria-label="Foto anterior"
            disabled={i === 0}
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            className="absolute top-1/2 left-2 grid h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-3xl text-ink transition hover:bg-white/20 disabled:opacity-25"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Foto siguiente"
            disabled={i === n - 1}
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            className="absolute top-1/2 right-2 grid h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-3xl text-ink transition hover:bg-white/20 disabled:opacity-25"
          >
            ›
          </button>
        </>
      )}
    </motion.div>
  );
}
