"use client";

import Image from "next/image";
import type { Media } from "@/data/types";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { MediaPlaceholder, RATIOS } from "./MediaPlaceholder";

type Props = {
  media: Media;
  /** Etiqueta del placeholder cuando el medio aún no tiene `src`. */
  label: string;
  /** Ancho que ocupará la imagen (atributo `sizes` de next/image). */
  sizes: string;
  /**
   * - `frame` (por defecto): recuadro con la proporción de `media.ratio`; la imagen se recorta.
   * - `natural`: respeta la proporción real del archivo (`width`/`height`), útil en masonry.
   * - `fill`: ocupa todo el contenedor padre (posicionado).
   */
  fit?: "frame" | "natural" | "fill";
  /** Imagen principal de la vista (LCP): se carga sin lazy y con prioridad alta. */
  eager?: boolean;
  showRatio?: boolean;
  labelPosition?: "center" | "corner";
  /** Marcas de visor de cámara al pasar el mouse (y "● REC" en videos). Por defecto, salvo con `fit="fill"`. */
  viewfinder?: boolean;
  className?: string;
  imgClassName?: string;
};

const CORNERS = [
  "left-0 top-0 border-l border-t",
  "right-0 top-0 border-r border-t",
  "bottom-0 left-0 border-b border-l",
  "bottom-0 right-0 border-b border-r",
];

/**
 * Esquinas de visor que aparecen al pasar el mouse sobre el medio o sobre el enlace/botón que lo contiene
 * (`.viewfinder` en globals.css). En videos añade un indicador "REC".
 */
function Viewfinder({ video }: { video: boolean }) {
  return (
    <span aria-hidden className="viewfinder pointer-events-none absolute inset-2.5 z-10 sm:inset-3">
      {CORNERS.map((c) => (
        <span key={c} className={cn("absolute h-3 w-3 border-gold/90 sm:h-4 sm:w-4", c)} />
      ))}
      {video && (
        <span className="absolute right-3 top-2 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.2em] text-fg/90 sm:right-4 sm:top-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500 motion-safe:animate-pulse" />
          REC
        </span>
      )}
    </span>
  );
}

/** Pinta el medio real con next/image o, si todavía no existe, su MediaPlaceholder. */
export function MediaFrame({
  media,
  label,
  sizes,
  fit = "frame",
  eager = false,
  showRatio,
  labelPosition,
  viewfinder = fit !== "fill",
  className,
  imgClassName,
}: Props) {
  const { l } = useI18n();
  const marks = viewfinder && <Viewfinder video={media.kind === "video"} />;

  if (!media.src) {
    return (
      <MediaPlaceholder
        label={label}
        ratio={media.ratio}
        kind={media.kind}
        fill={fit === "fill"}
        showRatio={showRatio}
        labelPosition={labelPosition}
        className={className}
      />
    );
  }

  const loading = eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {};

  if (fit === "natural" && media.width && media.height) {
    const image = (
      <Image
        src={media.src}
        alt={l(media.alt)}
        width={media.width}
        height={media.height}
        sizes={sizes}
        className={cn("block h-auto w-full bg-placeholder", className, imgClassName)}
        {...loading}
      />
    );
    return marks ? (
      <div className="vf-host relative">
        {image}
        {marks}
      </div>
    ) : (
      image
    );
  }

  return (
    <div
      style={fit === "fill" ? undefined : { aspectRatio: RATIOS[media.ratio] }}
      className={cn("vf-host relative w-full overflow-hidden bg-placeholder", fit === "fill" && "absolute inset-0 h-full", className)}
    >
      <Image src={media.src} alt={l(media.alt)} fill sizes={sizes} className={cn("object-cover", imgClassName)} {...loading} />
      {marks}
    </div>
  );
}
