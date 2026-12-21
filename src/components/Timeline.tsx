"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Reveal, Section } from "./ui";
import { PhotoGallery, photosOf, type MorePhotos } from "./PhotoGallery";
import { timeline } from "@/content/content";

type Item = (typeof timeline.items)[number] & { morePhotos?: MorePhotos };

function TimelineCard({ item }: { item: Item }) {
  const [idx, setIdx] = useState(0);
  const photos = photosOf(item);
  const date = (photos[idx] ?? photos[0]).date;

  return (
    <div className="overflow-hidden rounded-2xl border border-accent/20 bg-surface backdrop-blur-sm">
      <PhotoGallery item={item} title={item.title} onIndex={setIdx} />
      <div className="p-5">
        <motion.p
          key={date}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-widest text-accent/80"
        >
          {date}
        </motion.p>
        <h3 className="font-display mt-1 text-2xl text-ink">{item.title}</h3>
        <p className="mt-2 text-ink/75">{item.text}</p>
      </div>
    </div>
  );
}

export function Timeline() {
  return (
    <Section id="historia" title={timeline.title} subtitle={timeline.subtitle}>
      <div className="relative">
        {/* línea central */}
        <div
          aria-hidden
          className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-transparent via-accent/60 to-transparent sm:left-1/2"
        />
        <ol className="space-y-14">
          {timeline.items.map((item, i) => {
            const right = i % 2 === 1;
            return (
              <li key={item.title} className="relative pl-12 sm:pl-0">
                {/* punto */}
                <span
                  aria-hidden
                  className="absolute top-3 left-[10px] h-3.5 w-3.5 rounded-full border-2 border-accent bg-paper sm:left-1/2 sm:-translate-x-1/2"
                />
                <Reveal className={`sm:w-[46%] ${right ? "sm:ml-auto" : "sm:mr-auto"}`}>
                  <TimelineCard item={item} />
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
