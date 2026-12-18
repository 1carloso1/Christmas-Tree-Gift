"use client";

import { Reveal, Section } from "./ui";
import { music, ui } from "@/content/content";

/** https://open.spotify.com/track/ID -> https://open.spotify.com/embed/track/ID */
function toEmbed(url: string) {
  try {
    const u = new URL(url);
    return `https://open.spotify.com/embed${u.pathname}?utm_source=generator&theme=0`;
  } catch {
    return null;
  }
}

export function Music() {
  const isPlaceholder = music.spotifyUrl.includes("REEMPLAZA");
  const embed = isPlaceholder ? null : toEmbed(music.spotifyUrl);

  return (
    <Section id="cancion" title={music.title} subtitle={music.subtitle}>
      <Reveal className="mx-auto max-w-xl">
        <div className="rounded-3xl border border-accent/25 bg-surface p-4 backdrop-blur-sm sm:p-6">
          {embed ? (
            <iframe
              title="Canción dedicada"
              src={embed}
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-xl border-0"
            />
          ) : (
            <div className="grid h-[152px] place-items-center rounded-xl border border-dashed border-accent/40 px-4 text-center text-ink/70">
              Aquí aparecerá el reproductor de Spotify cuando pongas el enlace de la canción en content.ts
            </div>
          )}

          <a
            href={music.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#1db954] px-5 py-3 font-semibold text-black transition hover:brightness-110"
          >
            {ui.musicButton}
          </a>

          <div className="mt-6 space-y-3 text-lg leading-relaxed text-ink/85">
            {music.why.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
