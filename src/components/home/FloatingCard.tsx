"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { AspectRatio, Media } from "@/data/types";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { cn } from "@/lib/utils";

export type CardSize = "main" | "small";

export type FloatingCardProps = {
  href: string;
  title: string;
  /** Título corto para tarjetas angostas (móvil). */
  shortTitle?: string;
  caption: string;
  mediaLabel: string;
  /** Imagen de la tarjeta; se recorta al `ratio` de la tarjeta. */
  media: Media;
  /** Clases extra para la imagen, p. ej. `object-position` para encuadrar un retrato. */
  imgClassName?: string;
  ratio: AspectRatio;
  size: CardSize;
  index: number;
  /** Sólo título, sin caption ni flecha (tarjetas pequeñas de móvil). */
  compact?: boolean;
};

export type CardLayout = {
  /** Posición absoluta en desktop. */
  position: CSSProperties;
  /** Ancho en desktop (CSS), p. ej. "min(17vw, 260px)". */
  width: string;
  rotate: number;
  /** Intensidad del parallax: >1 se siente más cerca, <1 más lejos. */
  depth: number;
  /** Desfase y duración de la flotación en reposo. */
  float: { duration: number; delay: number };
};

/** Tarjeta para la composición absoluta de desktop (con parallax). */
export function FloatingCard({
  layout,
  mouseX,
  mouseY,
  ...card
}: FloatingCardProps & { layout: CardLayout; mouseX: MotionValue<number>; mouseY: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const x = useTransform(mouseX, (v) => (reduce ? 0 : v * 48 * layout.depth));
  const y = useTransform(mouseY, (v) => (reduce ? 0 : v * 36 * layout.depth));

  return (
    <motion.div
      className="absolute"
      style={{ ...layout.position, width: layout.width, x, y, zIndex: Math.round(layout.depth * 10) }}
      initial={{ opacity: 0, scale: 0.88, filter: "blur(12px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.1, delay: 0.5 + card.index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{
          duration: layout.float.duration,
          delay: layout.float.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ rotate: layout.rotate }}
      >
        <CardBody {...card} />
      </motion.div>
    </motion.div>
  );
}

/** Contenido visual de la tarjeta (composición flotante de desktop y de móvil). */
export function CardBody({
  href,
  title,
  caption,
  mediaLabel,
  media,
  imgClassName,
  ratio,
  size,
  index,
  compact,
  className,
}: FloatingCardProps & { className?: string }) {
  const main = size === "main";

  return (
    <motion.div whileHover={{ scale: 1.035 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
      <Link
        href={href}
        className={cn(
          "group block overflow-hidden rounded-[20px] border border-white/10 bg-surface/90 p-2 backdrop-blur",
          "shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.02)_inset]",
          "transition-colors duration-500 hover:border-gold/70",
          "w-full",
          className,
        )}
      >
        <div className="overflow-hidden rounded-[14px]">
          <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
            <MediaFrame
              media={{ ...media, ratio }}
              label={mediaLabel}
              showRatio={main}
              eager={index < 2}
              imgClassName={imgClassName}
              sizes={main ? "(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 190px, 50vw"}
            />
          </div>
        </div>
        <div
          className={cn(
            "flex items-end justify-between gap-3",
            main ? "px-2 pb-1.5 pt-3.5" : compact ? "px-1 pb-0.5 pt-2" : "px-1.5 pb-1 pt-2.5",
          )}
        >
          <div className="min-w-0">
            <h2
              className={cn(
                "font-display leading-tight tracking-tight text-fg transition-colors duration-300 group-hover:text-gold",
                main ? "text-2xl" : compact ? "text-[13px] leading-snug" : "text-sm xl:text-base",
              )}
            >
              {title}
            </h2>
            {!compact && <p className={cn("mt-0.5 truncate text-muted", main ? "text-xs" : "text-[10px]")}>{caption}</p>}
          </div>
          {!compact && (
            <span
              className={cn(
                "flex shrink-0 items-center justify-center rounded-full border border-white/15 text-muted transition-all duration-300",
                "group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink",
                main ? "h-8 w-8" : "h-6 w-6",
              )}
            >
              <ArrowUpRight className={main ? "h-4 w-4" : "h-3 w-3"} />
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
