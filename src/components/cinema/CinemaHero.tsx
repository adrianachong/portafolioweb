"use client";

import { useLenis } from "lenis/react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type MouseEvent } from "react";
import { SCROLL_OFFSET } from "@/components/providers/SmoothScroll";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { cinemaHeroBackground } from "@/data/cinematography";
import { useI18n } from "@/lib/i18n/I18nProvider";

const ease = [0.22, 1, 0.36, 1] as const;

// Sólo el rol: el nombre de Adriana aparece una vez, en "Adriana Chong presenta".
function Credit({ role, align }: { role: string; align: "left" | "right" }) {
  return (
    <p
      className={`text-[10px] font-bold uppercase tracking-[0.35em] text-gold sm:text-[11px] ${align === "left" ? "md:text-right" : "md:text-left"}`}
    >
      {role}
    </p>
  );
}

// Inspirado en references/ref-cinematografia.png (póster de cine).
export function CinemaHero() {
  const { t } = useI18n();
  const lenis = useLenis();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const scrollTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!lenis) return; // sin Lenis, el ancla nativa hace el trabajo
    e.preventDefault();
    lenis.scrollTo(id, { offset: SCROLL_OFFSET, duration: 1.6 });
  };

  return (
    <section ref={ref} className="relative isolate flex h-svh min-h-[640px] items-center justify-center overflow-hidden">
      {/* Foto de fondo */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{ scale: bgScale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6 }}
      >
        <MediaFrame
          media={cinemaHeroBackground}
          fit="fill"
          eager
          sizes="100vw"
          label={t.media.background}
          labelPosition="corner"
          className="border-0"
        />
      </motion.div>
      {/* Oscurecido (contraste del texto dorado) + viñeta tipo lente + grano + degradado inferior */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/55" />
      <div aria-hidden className="vignette absolute inset-0 -z-10" />
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-ink to-transparent" />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative w-full px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.4em] text-gold sm:text-xs"
        >
          {t.cinema.presents}
        </motion.p>

        <div className="mx-auto grid max-w-[1500px] items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-8">
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.9, ease }}
          >
            <Credit align="left" role={t.cinema.creditLeft} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, letterSpacing: "0.12em", filter: "blur(10px)" }}
            animate={{ opacity: 1, letterSpacing: "-0.02em", filter: "blur(0px)" }}
            transition={{ duration: 1.6, delay: 0.1, ease }}
            className="min-w-0 origin-center scale-y-[1.45] whitespace-nowrap py-[0.2em] text-center font-display text-[clamp(1.75rem,8.6vw,3rem)] md:text-[clamp(2.4rem,7.4vw,8.25rem)] font-medium uppercase leading-none text-gold [text-shadow:0_4px_40px_rgb(0_0_0/0.45)]"
          >
            {t.cinema.title}
          </motion.h1>

          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.9, ease }}
          >
            <Credit align="right" role={t.cinema.creditRight} />
          </motion.div>

          {/* Créditos en móvil */}
          <motion.div
            className="flex justify-center gap-10 text-center md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <Credit align="left" role={t.cinema.creditLeft} />
            <Credit align="right" role={t.cinema.creditRight} />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease }}
          className="mt-6 flex flex-col items-center gap-2 text-gold"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.2}>
            <path d="M3 5h18L12 20z" />
            <path d="M7.5 9h9M10 13h4" />
          </svg>
          <p className="text-[10px] uppercase tracking-[0.4em] sm:text-xs">{t.cinema.tagline}</p>
        </motion.div>
      </motion.div>

      {/* Botones inferiores */}
      <motion.div style={{ opacity: contentOpacity }} className="absolute inset-x-0 bottom-8 px-5 sm:bottom-12">
        <motion.nav
          aria-label={t.cinema.title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3, ease }}
          className="flex flex-wrap justify-center gap-3"
        >
          {[
            { id: "#digital", label: t.cinema.digital },
            { id: "#analogica", label: t.cinema.analog },
          ].map((b) => (
            <a
              key={b.id}
              href={b.id}
              onClick={(e) => scrollTo(e, b.id)}
              className="rounded-full border border-white/30 bg-black/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.3em] text-fg backdrop-blur-md transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              {b.label}
            </a>
          ))}
        </motion.nav>
      </motion.div>
    </section>
  );
}
