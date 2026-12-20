"use client";

import { useId, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Photo } from "./ui";

/** Silueta de corazón (viewBox 0 0 100 92) usada para recortar la foto frontal. */
const HEART =
  "M50 88 C12 60 2 42 2 26 C2 11 13 2 27 2 C37 2 46 8 50 17 C54 8 63 2 73 2 C87 2 98 11 98 26 C98 42 88 60 50 88Z";

/** Qué parte de `front` queda al centro del corazón. x e y son % de la foto (0–100); zoom ≥ 1. */
export type FrontFocus = { x: number; y: number; zoom?: number };

/** Estilo para llevar el punto (x, y) de la foto al centro del corazón, con zoom, sin mostrar bordes vacíos. */
function focusStyle({ x, y, zoom = 1 }: FrontFocus) {
  const fx = x / 100;
  const fy = y / 100;
  const z = Math.max(1, zoom);
  const clamp = (t: number, f: number) => Math.min(f * (z - 1), Math.max(-(1 - f) * (z - 1), t));
  const tx = clamp(0.5 - fx, fx);
  const ty = clamp(0.47 - fy, fy);
  return {
    objectPosition: `${x}% ${y}%`,
    transformOrigin: `${x}% ${y}%`,
    transform: `translate(${tx * 100}%, ${ty * 100}%) scale(${z})`,
  };
}

/**
 * Franja con foto de fondo que se mueve más lento que el scroll, con una frase.
 *
 * - Solo `photo` + `phrase`: la foto llena toda la franja, con la frase encima.
 * - Con `front`: el fondo se desenfoca y se oscurece un poco, y `front` aparece
 *   nítida recortada en forma de corazón, con la frase debajo.
 * - Sin `front` pero con `photoFocus`: franja panorámica pensada para fotos
 *   verticales (ver más abajo).
 * - `frontFocus` (opcional): qué zona de `front` mostrar en el corazón, útil si
 *   las personas salen pequeñas o hacia una esquina.
 */
export function ParallaxBand({
  photo,
  phrase,
  front,
  frontFocus,
  photoFocus,
}: {
  photo: string;
  phrase: string;
  front?: string;
  frontFocus?: FrontFocus;
  photoFocus?: { x: number; y: number };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const clipId = `heart-${useId().replace(/:/g, "")}`;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const yPan = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const yFront = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  // Con `photoFocus` el fondo no se mueve ni se desenfoca: así la zona elegida
  // queda siempre a la vista, en cualquier tamaño de pantalla.
  const background = photoFocus ? (
    <div className="absolute inset-0">
      <Photo src={photo} alt="" style={{ objectPosition: `${photoFocus.x}% ${photoFocus.y}%` }} />
    </div>
  ) : (
    <motion.div className="absolute inset-x-0 -top-[15%] h-[130%]" style={{ y }}>
      <div className={front ? "absolute inset-0 scale-110 blur-[6px]" : "absolute inset-0"}>
        <Photo src={photo} alt="" />
      </div>
    </motion.div>
  );

  const quote = (extra: string) => (
    <motion.p
      className={`font-script relative max-w-2xl px-6 text-center text-ink text-glow ${extra}`}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1 }}
    >
      {phrase}
    </motion.p>
  );

  // Sin foto frontal y con `photoFocus`: franja panorámica para fotos verticales.
  // Más alta en escritorio, sin tinte de color, encuadrada en (x, y) y con la
  // frase abajo a la izquierda (en móvil, arriba, para no tapar a nadie).
  if (!front && photoFocus) {
    return (
      <div
        ref={ref}
        className="theme-night relative z-10 flex h-[60svh] min-h-[320px] items-start justify-center overflow-hidden pt-[16%] sm:h-[85vh] sm:items-end sm:justify-start sm:pb-16 sm:pl-[7vw] sm:pt-0"
      >
        <motion.div className="absolute inset-x-0 -top-[10%] h-[120%]" style={{ y: yPan }}>
          <Photo src={photo} alt="" style={{ objectPosition: `${photoFocus.x}% ${photoFocus.y}%` }} />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-black/25" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/55" />
        {quote("text-4xl sm:max-w-xl sm:!text-left sm:text-5xl")}
      </div>
    );
  }

  // Sin foto frontal: la franja de siempre.
  if (!front) {
    return (
      <div
        ref={ref}
        className="theme-night relative z-10 flex h-[60svh] min-h-[320px] items-center justify-center overflow-hidden sm:h-[70vh]"
      >
        {background}
        <div aria-hidden className="absolute inset-0 bg-paper/55" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-paper" />
        {quote("text-4xl sm:text-6xl")}
      </div>
    );
  }

  // Con foto frontal: corazón.
  return (
    <div
      ref={ref}
      className="theme-night relative z-10 flex min-h-[92svh] flex-col items-center justify-center gap-5 overflow-hidden px-4 py-16"
    >
      {background}
      <div aria-hidden className={`absolute inset-0 ${photoFocus ? "bg-paper/10" : "bg-paper/35"}`} />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgb(255_120_140/0.28),transparent_60%)]"
      />
      {photoFocus &&
        quote(
          "rounded-3xl bg-card/80 py-3 text-[clamp(1.7rem,7vw,2.2rem)] shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:text-4xl",
        )}
      <motion.div style={{ y: yFront }} className="relative">
        <motion.div
          className={`relative aspect-[100/92] drop-shadow-[0_0_28px_rgba(255,120,140,0.55)] ${photoFocus ? "w-[min(66vw,360px)]" : "w-[min(82vw,380px)]"}`}
          animate={{ scale: [1, 1.035, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="0" height="0" aria-hidden className="absolute">
            <defs>
              <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                <path d={HEART} transform="scale(0.01 0.010870)" />
              </clipPath>
            </defs>
          </svg>
          <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `url(#${clipId})` }}>
            <Photo src={front} alt="" style={frontFocus ? focusStyle(frontFocus) : undefined} />
          </div>
          {/* borde crema + filete dorado interior */}
          <svg viewBox="0 0 100 92" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
            <path d={HEART} fill="none" stroke="#fff4df" strokeWidth="3" strokeLinejoin="round" />
            <path
              d={HEART}
              fill="none"
              stroke="#f4c75a"
              strokeWidth=".7"
              strokeLinejoin="round"
              opacity=".9"
              transform="translate(50 45) scale(.96) translate(-50 -45)"
            />
          </svg>
        </motion.div>
      </motion.div>
      {!photoFocus && quote("text-[clamp(1.9rem,8vw,2.4rem)] sm:text-5xl")}
    </div>
  );
}
