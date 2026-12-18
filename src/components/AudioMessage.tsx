"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Reveal, Section } from "./ui";
import { smallBurst } from "@/lib/confetti";
import { audioMessage } from "@/content/content";

const BARS = 52;

/** Onda de relleno mientras se calcula la real (o si el navegador no puede calcularla) */
const FALLBACK_PEAKS = Array.from({ length: BARS }, (_, i) => 0.28 + 0.5 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) + 0.12 * Math.abs(Math.sin(i * 1.9)));

function fmt(s: number) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${r.toString().padStart(2, "0")}`;
}

type WebkitWindow = Window & { webkitOfflineAudioContext?: typeof OfflineAudioContext };

export function AudioMessage() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [peaks, setPeaks] = useState<number[]>(FALLBACK_PEAKS);
  const [missing, setMissing] = useState(false);
  const [finished, setFinished] = useState(false);
  const draggingRef = useRef(false);

  // Onda real del audio (si el navegador lo permite)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(audioMessage.src);
        if (!res.ok) {
          if (!cancelled) setMissing(true);
          return;
        }
        if (Number(res.headers.get("content-length") ?? 0) > 15_000_000) return; // archivo muy grande: no se analiza
        const buf = await res.arrayBuffer();
        const Ctx = window.OfflineAudioContext ?? (window as WebkitWindow).webkitOfflineAudioContext;
        if (!Ctx) return;
        const decoded = await new Ctx(1, 44100, 44100).decodeAudioData(buf);
        const data = decoded.getChannelData(0);
        const block = Math.max(1, Math.floor(data.length / BARS));
        const raw: number[] = [];
        for (let b = 0; b < BARS; b++) {
          let sum = 0;
          const from = b * block;
          const to = Math.min(data.length, from + block);
          for (let k = from; k < to; k += 8) sum += Math.abs(data[k]);
          raw.push(sum / Math.max(1, (to - from) / 8));
        }
        const max = Math.max(...raw, 1e-6);
        if (!cancelled) setPeaks(raw.map((v) => Math.max(0.14, Math.pow(v / max, 0.7))));
      } catch {
        // si no se puede analizar, se queda la onda de relleno
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Progreso fluido mientras suena
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      const a = audioRef.current;
      if (a && !draggingRef.current) setCurrent(a.currentTime);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // Si se sale de la experiencia, se detiene el audio
  useEffect(() => {
    const a = audioRef.current;
    return () => a?.pause();
  }, []);

  const toggle = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      if (finished) {
        a.currentTime = 0;
        setFinished(false);
      }
      a.play().catch(() => setMissing(true));
    } else {
      a.pause();
    }
  }, [finished]);

  const seekTo = (clientX: number) => {
    const a = audioRef.current;
    const box = waveRef.current;
    if (!a || !box || !Number.isFinite(a.duration) || a.duration <= 0) return;
    const r = box.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    a.currentTime = ratio * a.duration;
    setCurrent(a.currentTime);
    setFinished(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const a = audioRef.current;
    if (!a) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      a.currentTime = Math.min(a.duration || 0, Math.max(0, a.currentTime + (e.key === "ArrowRight" ? 5 : -5)));
      setCurrent(a.currentTime);
    }
  };

  const progress = duration > 0 ? Math.min(1, current / duration) : 0;
  const hasTranscript = audioMessage.transcript.trim().length > 0;

  return (
    <Section id="audio" title={audioMessage.title} subtitle={audioMessage.subtitle}>
      <Reveal>
        <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border border-accent/25 bg-paper/60 p-5 shadow-[0_10px_40px_rgb(var(--c-accent)/0.12)] backdrop-blur sm:p-7">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
          />

          <div className="relative mb-5 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-holly/90 text-base shadow-lg" aria-hidden>
              ❤
            </span>
            <div className="text-left leading-tight">
              <p className="text-sm tracking-widest text-accent/90 uppercase">{audioMessage.label}</p>
              <p className="font-script text-2xl text-ink">{audioMessage.from}</p>
            </div>
          </div>

          {missing ? (
            <p className="relative rounded-2xl border border-dashed border-accent/30 px-4 py-6 text-center text-ink/70">
              {audioMessage.missing}
            </p>
          ) : (
            <div className="relative flex items-center gap-4">
              <motion.button
                type="button"
                onClick={toggle}
                whileTap={{ scale: 0.92 }}
                aria-label={playing ? "Pausar mensaje" : "Reproducir mensaje"}
                className="relative grid h-16 w-16 shrink-0 cursor-pointer place-items-center rounded-full bg-accent text-paper shadow-[0_6px_24px_rgb(var(--c-accent)/0.45)] outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                {!playing && !finished && current === 0 && (
                  <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-accent/40 [animation-duration:2.4s]" />
                )}
                {playing ? (
                  <svg viewBox="0 0 24 24" className="relative h-7 w-7" fill="currentColor" aria-hidden>
                    <rect x="6" y="5" width="4.2" height="14" rx="1.2" />
                    <rect x="13.8" y="5" width="4.2" height="14" rx="1.2" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="relative ml-0.5 h-7 w-7" fill="currentColor" aria-hidden>
                    <path d="M7 4.6v14.8a1 1 0 0 0 1.5.86l12-7.4a1 1 0 0 0 0-1.72l-12-7.4A1 1 0 0 0 7 4.6Z" />
                  </svg>
                )}
              </motion.button>

              <div className="min-w-0 flex-1">
                <div
                  ref={waveRef}
                  role="slider"
                  tabIndex={0}
                  aria-label="Posición del mensaje"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration)}
                  aria-valuenow={Math.round(current)}
                  aria-valuetext={`${fmt(current)} de ${fmt(duration)}`}
                  onKeyDown={onKey}
                  onPointerDown={(e) => {
                    draggingRef.current = true;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    seekTo(e.clientX);
                  }}
                  onPointerMove={(e) => draggingRef.current && seekTo(e.clientX)}
                  onPointerUp={() => (draggingRef.current = false)}
                  onPointerCancel={() => (draggingRef.current = false)}
                  className="flex h-14 cursor-pointer touch-none items-center gap-[3px] rounded-md outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  {peaks.map((p, i) => {
                    const played = (i + 0.5) / BARS <= progress;
                    return (
                      <span
                        key={i}
                        className={`flex-1 rounded-full transition-colors duration-150 ${played ? "bg-accent" : "bg-ink/25"}`}
                        style={{ height: `${Math.round(p * 100)}%`, minHeight: 4 }}
                      />
                    );
                  })}
                </div>
                <div className="mt-1.5 flex justify-between text-sm tabular-nums text-ink/60">
                  <span>{fmt(current)}</span>
                  <span>{fmt(duration)}</span>
                </div>
              </div>
            </div>
          )}

          <audio
            ref={audioRef}
            src={audioMessage.src}
            preload="metadata"
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onDurationChange={(e) => setDuration(e.currentTarget.duration)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              setPlaying(false);
              setFinished(true);
              setCurrent(0);
              smallBurst();
            }}
            onError={() => setMissing(true)}
          />

          {finished && (
            <motion.p
              className="font-script relative mt-5 text-center text-3xl text-accent"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {audioMessage.afterText}
            </motion.p>
          )}

          {hasTranscript && (
            <details className="group relative mt-5 text-left">
              <summary className="cursor-pointer list-none text-center text-sm tracking-widest text-ink/60 uppercase transition hover:text-accent [&::-webkit-details-marker]:hidden">
                {audioMessage.transcriptLabel} <span className="inline-block transition group-open:rotate-180">⌄</span>
              </summary>
              <p className="mt-4 rounded-2xl bg-surface p-4 text-lg leading-relaxed whitespace-pre-line text-ink/85">
                {audioMessage.transcript}
              </p>
            </details>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
