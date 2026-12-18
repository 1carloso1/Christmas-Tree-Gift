"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Section, fill } from "./ui";
import { letter, site, ui } from "@/content/content";

export function Letter() {
  const [open, setOpen] = useState(false);

  return (
    <Section id="carta" title={letter.title} subtitle={letter.subtitle}>
      <div className="flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button
              key="envelope"
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir la carta"
              className="group relative h-44 w-72 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-accent/70 sm:h-52 sm:w-80"
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="absolute inset-0 rounded-lg bg-[#f1dfb8] shadow-2xl" />
              {/* solapa */}
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-1/2 origin-top rounded-t-lg bg-[#e6cf9c]"
                style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
              />
              {/* sello */}
              <div className="absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-holly text-xl shadow-lg">
                ❤
              </div>
              <span className="absolute inset-x-0 -bottom-9 text-center text-ink/75 group-hover:text-accent">
                {letter.openLabel}
              </span>
            </motion.button>
          ) : (
            <motion.article
              key="paper"
              className="w-full max-w-2xl rounded-lg bg-[#fbf1d8] px-6 py-10 text-[#3b2a1a] shadow-2xl sm:px-12"
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.9, delayChildren: 0.6 } } }}
                className="font-script space-y-5 text-2xl leading-relaxed sm:text-3xl"
              >
                <motion.p
                  variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                  className="text-[#8a2a2a]"
                >
                  {fill(ui.letterTo, { nombre: site.recipient })}
                </motion.p>
                {letter.paragraphs.map((p) => (
                  <motion.p
                    key={p}
                    variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.8 }}
                  >
                    {p}
                  </motion.p>
                ))}
                <motion.p
                  variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                  className="pt-4 text-right"
                >
                  {letter.closing}
                  <br />
                  <span className="text-[#8a2a2a]">{site.sender}</span>
                </motion.p>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}
