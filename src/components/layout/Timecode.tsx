"use client";

import { motion, useScroll, useTransform } from "motion/react";

const FPS = 24;
/** Píxeles de scroll por fotograma: un segundo de "metraje" ≈ 96 px. */
const PX_PER_FRAME = 4;

const pad = (n: number) => String(n).padStart(2, "0");

/** Convierte el scroll en un timecode HH:MM:SS:FF a 24 fps. */
function toTimecode(px: number) {
  const frames = Math.floor(Math.max(0, px) / PX_PER_FRAME);
  const seconds = Math.floor(frames / FPS);
  return `${pad(Math.floor(seconds / 3600))}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}:${pad(frames % FPS)}`;
}

/** Timecode fijo (sólo desktop) que avanza con el scroll, como el de un timeline de edición. Decorativo. */
export function Timecode() {
  const { scrollY } = useScroll();
  const timecode = useTransform(scrollY, toTimecode);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed bottom-6 right-6 z-40 hidden items-center gap-2 font-mono text-[10px] tracking-[0.2em] lg:flex"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
      <span className="text-muted/60">TC</span>
      <motion.span className="tabular-nums text-gold/70">{timecode}</motion.span>
    </div>
  );
}
