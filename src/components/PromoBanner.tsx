"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";

export type PromoSlide = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  href?: string;
  cta?: string;
};

export function PromoBanner({ slides, intervalMs = 4800 }: { slides: PromoSlide[]; intervalMs?: number }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), intervalMs);
    return () => clearInterval(id);
  }, [paused, slides.length, intervalMs]);

  if (slides.length === 0) return null;
  const slide = slides[index];
  const Icon = slide.icon;

  const content = (
    <motion.div
      key={index}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex flex-1 items-center gap-3 sm:gap-4"
    >
      <motion.span
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white sm:h-12 sm:w-12"
      >
        <Icon size={20} strokeWidth={2.2} />
      </motion.span>
      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-white sm:text-base">{slide.title}</p>
        <p className="truncate text-xs text-white/80 sm:text-sm">{slide.subtitle}</p>
      </div>
    </motion.div>
  );

  return (
    <div
      className="relative overflow-hidden rounded-2xl"
      style={{ background: "linear-gradient(110deg, var(--brand-dark), var(--brand) 55%, var(--accent))" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* textura sutil para que el degradado no se vea plano */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "16px 16px" }}
      />

      <div className="relative flex items-center gap-3 px-4 py-3.5 sm:px-5 sm:py-4">
        <AnimatePresence mode="wait">{content}</AnimatePresence>

        {slide.href && (
          <Link
            href={slide.href}
            className="hidden shrink-0 items-center gap-1 rounded-full bg-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/25 sm:flex"
          >
            {slide.cta ?? "Ver más"}
            <ChevronRight size={14} />
          </Link>
        )}
      </div>

      {slides.length > 1 && (
        <div className="relative flex justify-center gap-1.5 pb-3">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Ver anuncio ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-white" : "w-1.5 bg-white/40"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
