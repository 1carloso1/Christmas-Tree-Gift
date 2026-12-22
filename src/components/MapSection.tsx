"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { Reveal, Section } from "./ui";
import { PhotoGallery, photosOf, type MorePhotos } from "./PhotoGallery";
import { places, ui } from "@/content/content";

// Leaflet usa `window`, así que solo se carga en el navegador.
const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="grid h-[62dvh] min-h-[380px] place-items-center text-ink/60">
      {ui.mapLoading}
    </div>
  ),
});

export function MapSection() {
  const [active, setActive] = useState<number | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  // `morePhotos` es opcional: se declara aquí para que compile aunque content.ts aún no tenga el tipo.
  const current: ((typeof places.items)[number] & { morePhotos?: MorePhotos }) | null =
    active !== null ? places.items[active] : null;
  const currentDate = current ? (photosOf(current)[photoIdx] ?? photosOf(current)[0]).date : "";

  const open = (i: number) => {
    setPhotoIdx(0);
    setActive(i);
  };

  return (
    <Section id="mapa" title={places.title} subtitle={places.subtitle} wide>
      <Reveal>
        <div className="relative z-0 overflow-hidden rounded-3xl border border-accent/30 shadow-[0_10px_40px_rgb(var(--c-accent)/0.15)]">
          <MapView places={places.items} onSelect={open} />
        </div>
        <p className="mt-3 text-center text-sm text-ink/60 [@media(pointer:fine)]:hidden">
          {ui.mapHint}
        </p>
      </Reveal>

      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/70 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.name}
          >
            <motion.div
              className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-accent/30 bg-card p-4 shadow-2xl"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overflow-hidden rounded-2xl">
                <PhotoGallery item={current} title={current.name} onIndex={setPhotoIdx} />
              </div>
              <motion.p
                key={currentDate}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-xs uppercase tracking-widest text-accent/80"
              >
                {currentDate}
              </motion.p>
              <h3 className="font-display mt-1 text-2xl text-ink">{current.name}</h3>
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
