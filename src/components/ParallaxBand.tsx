"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Photo } from "./ui";

/** Franja con foto de fondo que se mueve más lento que el scroll, con una frase encima. */
export function ParallaxBand({ photo, phrase }: { photo: string; phrase: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className="theme-night relative z-10 flex h-[60svh] min-h-[320px] sm:h-[70vh] items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-x-0 -top-[15%] h-[130%]" style={{ y }}>
        <Photo src={photo} alt="" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-paper/55" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-paper"
      />
      <motion.p
        className="font-script relative max-w-2xl px-6 text-center text-4xl text-ink text-glow sm:text-6xl"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1 }}
      >
        {phrase}
      </motion.p>
    </div>
  );
}
