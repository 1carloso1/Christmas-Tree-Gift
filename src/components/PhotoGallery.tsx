"use client";

import { useRef, useState } from "react";
import { Photo } from "./ui";

/** Fotos extra de un recuerdo: la ruta sola, o la ruta con su propia fecha. */
export type MorePhotos = (string | { photo: string; date?: string })[];

type WithPhotos = { photo: string; date: string; morePhotos?: MorePhotos };

/** Lista de fotos con su fecha: la primera es `photo` + `date`; las extra heredan `date` si no traen la suya. */
export function photosOf(item: WithPhotos): { src: string; date: string }[] {
  return [
    { src: item.photo, date: item.date },
    ...(item.morePhotos ?? []).map((p) =>
      typeof p === "string" ? { src: p, date: item.date } : { src: p.photo, date: p.date ?? item.date },
    ),
  ];
}

/**
 * Galería de fotos de un recuerdo: siempre empieza en `photo`; si hay `morePhotos`
 * se desliza (o con flechas/puntos). Avisa con `onIndex` qué foto se ve, para cambiar la fecha.
 */
export function PhotoGallery({
  item,
  title,
  onIndex,
}: {
  item: WithPhotos;
  title: string;
  onIndex: (i: number) => void;
}) {
  const photos = photosOf(item);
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
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map(({ src }, i) => (
          <div key={src + i} className="aspect-[4/3] w-full shrink-0 snap-center">
            <Photo src={src} alt={many ? `${title} (${i + 1} de ${photos.length})` : title} />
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
