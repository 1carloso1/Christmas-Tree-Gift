"use client";

import { motion } from "motion/react";
import { intro, site } from "@/content/content";

export function Hero() {
  return (
    <section className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-5 py-10 text-center">
      <motion.p
        className="font-script text-3xl text-gold sm:text-4xl"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.9 }}
      >
        {site.recipient}
      </motion.p>
      <motion.h1
        className="font-display mt-3 text-[clamp(3rem,15vw,3.75rem)] text-cream text-glow short:text-5xl sm:text-8xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        {intro.unlockedTitle}
      </motion.h1>
      <motion.p
        className="mt-6 max-w-md text-lg text-cream/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        {intro.unlockedSubtitle}
      </motion.p>
      <motion.a
        href="#contador"
        aria-label="Bajar"
        className="mt-14 text-3xl text-gold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 2, duration: 1 }, y: { delay: 2, duration: 1.8, repeat: Infinity } }}
      >
        ↓
      </motion.a>
    </section>
  );
}
