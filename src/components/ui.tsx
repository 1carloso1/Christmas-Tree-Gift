"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

/** Reemplaza {nombre}, {n}... en los textos de content.ts */
export function fill(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** Aparece suavemente al entrar en pantalla */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Contenedor estándar de sección con título */
export function Section({
  id,
  title,
  subtitle,
  children,
  wide = false,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <section id={id} className="relative z-10 px-4 py-16 sm:px-5 sm:py-28">
      <div className={`mx-auto ${wide ? "max-w-6xl" : "max-w-4xl"}`}>
        <Reveal className="mb-10 text-center sm:mb-12">
          <h2 className="font-display text-[clamp(1.875rem,9vw,2.5rem)] text-accent text-glow sm:text-5xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink/75">{subtitle}</p>
          )}
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-accent to-transparent" />
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/** Foto con tamaño fijo de proporción; funciona con .svg de ejemplo y con fotos reales */
export function Photo({
  src,
  alt,
  className = "",
  priority = false,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  style?: CSSProperties;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={900}
      priority={priority}
      sizes="(max-width: 768px) 100vw, 800px"
      unoptimized={src.endsWith(".svg")}
      className={`h-full w-full object-cover ${className}`}
      style={style}
    />
  );
}
