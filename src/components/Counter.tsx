"use client";

import { useEffect, useState } from "react";
import { Section, fill } from "./ui";
import { counter, site, ui } from "@/content/content";

type Elapsed = {
  y: number;
  m: number;
  d: number;
  h: number;
  mi: number;
  s: number;
  totalDays: number;
};

function elapsed(start: Date, now: Date): Elapsed {
  if (now < start) return { y: 0, m: 0, d: 0, h: 0, mi: 0, s: 0, totalDays: 0 };
  let y = now.getFullYear() - start.getFullYear();
  let m = now.getMonth() - start.getMonth();
  let d = now.getDate() - start.getDate();
  let h = now.getHours() - start.getHours();
  let mi = now.getMinutes() - start.getMinutes();
  let s = now.getSeconds() - start.getSeconds();

  if (s < 0) {
    s += 60;
    mi--;
  }
  if (mi < 0) {
    mi += 60;
    h--;
  }
  if (h < 0) {
    h += 24;
    d--;
  }
  if (d < 0) {
    d += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    m--;
  }
  if (m < 0) {
    m += 12;
    y--;
  }
  const totalDays = Math.floor((now.getTime() - start.getTime()) / 86_400_000);
  return { y, m, d, h, mi, s, totalDays };
}

export function Counter() {
  const [time, setTime] = useState<Elapsed | null>(null);

  useEffect(() => {
    const start = new Date(site.startDate);
    const tick = () => setTime(elapsed(start, new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units: [string, number | string][] = time
    ? [
        [ui.counterUnits.years, time.y],
        [ui.counterUnits.months, time.m],
        [ui.counterUnits.days, time.d],
        [ui.counterUnits.hours, time.h],
        [ui.counterUnits.minutes, time.mi],
        [ui.counterUnits.seconds, time.s],
      ]
    : [
        [ui.counterUnits.years, "–"],
        [ui.counterUnits.months, "–"],
        [ui.counterUnits.days, "–"],
        [ui.counterUnits.hours, "–"],
        [ui.counterUnits.minutes, "–"],
        [ui.counterUnits.seconds, "–"],
      ];

  return (
    <Section id="contador" title={counter.title} subtitle={counter.subtitle}>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
        {units.map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border border-accent/25 bg-surface px-2 py-5 text-center backdrop-blur-sm"
          >
            <div className="font-display text-4xl text-accent tabular-nums sm:text-5xl">
              {value}
            </div>
            <div className="mt-1 text-xs uppercase tracking-widest text-ink/65">
              {label}
            </div>
          </div>
        ))}
      </div>
      {time && (
        <p className="mt-8 text-center text-ink/70">
          {fill(ui.counterTotal, { dias: time.totalDays.toLocaleString("es-MX") })}
        </p>
      )}
    </Section>
  );
}
