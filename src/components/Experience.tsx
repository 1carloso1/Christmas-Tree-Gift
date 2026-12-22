"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChristmasTree } from "./ChristmasTree";
import { Snow } from "./Snow";
import { Hero } from "./Hero";
import { Counter } from "./Counter";
import { Gifts } from "./Gifts";
import { Timeline } from "./Timeline";
import { Christmases } from "./Christmases";
import { ParallaxBand } from "./ParallaxBand";
import { Reasons } from "./Reasons";
import { Tribute } from "./Tribute";
import { MapSection } from "./MapSection";
import { Music } from "./Music";
import { Letter } from "./Letter";
import { AudioMessage } from "./AudioMessage";
import { Quiz } from "./Quiz";
import { Footer } from "./Footer";
import { parallaxBands } from "@/content/content";

const STORAGE_KEY = "regalo-navidad-desbloqueado";

type Stage = "loading" | "tree" | "content";

export function Experience() {
  const [stage, setStage] = useState<Stage>("loading");

  // Si ya abrió el árbol antes, entra directo al contenido.
  useEffect(() => {
    let unlocked = false;
    try {
      unlocked = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // localStorage puede no estar disponible (modo privado): no pasa nada.
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStage(unlocked ? "content" : "tree");
  }, []);

  // Encuadre de secciones: al terminar de hacer scroll, la página se acomoda en el punto más cercano.
  // - Secciones cuyo contenido cabe en pantalla: se centran (se ve completa).
  // - Secciones más altas que la pantalla: se alinean arriba o abajo cuando estás cerca de esos bordes,
  //   y en medio de ellas NO se interviene, para poder leerlas con calma.
  // El <main> aparece después de que el árbol termina de salir, por eso se guarda en estado.
  const [main, setMain] = useState<HTMLElement | null>(null);
  useEffect(() => {
    if (!main) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let touching = false;

    const settle = () => {
      if (touching) return;
      if (document.querySelector('[role="dialog"]')) return; // hay una tarjeta abierta
      const vh = window.visualViewport?.height ?? window.innerHeight;
      const y = window.scrollY;
      const maxY = Math.max(0, document.documentElement.scrollHeight - vh);
      const margin = vh * 0.12;
      const targets: number[] = [];
      for (const el of Array.from(main.children) as HTMLElement[]) {
        const r = el.getBoundingClientRect();
        const top = r.top + y;
        const cs = getComputedStyle(el);
        const padT = parseFloat(cs.paddingTop) || 0;
        const padB = parseFloat(cs.paddingBottom) || 0;
        if (r.height - padT - padB <= vh) {
          targets.push(top + r.height / 2 - vh / 2);
        } else {
          const start = top + Math.max(0, padT - 24);
          const end = top + r.height - Math.max(0, padB - 24) - vh;
          if (y > start + margin && y < end - margin) return; // leyendo por dentro de una sección larga
          targets.push(start, end);
        }
      }
      let best = y;
      let bestDist = Infinity;
      for (const t of targets) {
        const c = Math.min(maxY, Math.max(0, t));
        const d = Math.abs(c - y);
        if (d < bestDist) {
          bestDist = d;
          best = c;
        }
      }
      if (bestDist > 2 && bestDist < vh * 0.9) {
        window.scrollTo({ top: best, behavior: reduce ? "auto" : "smooth" });
      }
    };

    const schedule = (ms: number) => {
      clearTimeout(timer);
      timer = setTimeout(settle, ms);
    };
    const onScroll = () => schedule(160);
    const onTouchStart = () => {
      touching = true;
      clearTimeout(timer);
    };
    const onTouchEnd = () => {
      touching = false;
      schedule(220); // si queda inercia, los eventos de scroll siguen reiniciando el temporizador
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [main]);

  const unlock = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setStage("content");
    window.scrollTo({ top: 0 });
  }, []);

  const replay = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    window.scrollTo({ top: 0 });
    setStage("tree");
  }, []);

  return (
    <>
      <Snow />
      <AnimatePresence mode="wait">
        {stage === "tree" && <ChristmasTree key="tree" onUnlock={unlock} />}
        {stage === "content" && (
          <motion.main
            ref={setMain}
            key="content"
            className="relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Hero />
            <Counter />
            <Gifts />
            <ParallaxBand {...parallaxBands[0]} />
            <Timeline />
            <Christmases />
            <Reasons />
            <ParallaxBand {...parallaxBands[1]} />
            <Tribute />
            <MapSection />
            <Music />
            <Letter />
            <AudioMessage />
            <Quiz />
            <Footer onReplay={replay} />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}
