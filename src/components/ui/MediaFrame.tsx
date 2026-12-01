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
  className?: string;
  imgClassName?: string;
};

/** Pinta el medio real con next/image o, si todavía no existe, su MediaPlaceholder. */
export function MediaFrame({
  media,
  label,
  sizes,
  fit = "frame",
  eager = false,
  showRatio,
  labelPosition,
  className,
  imgClassName,
}: Props) {
  const { l } = useI18n();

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
    return (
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
  }

  return (
    <div
      style={fit === "fill" ? undefined : { aspectRatio: RATIOS[media.ratio] }}
      className={cn("relative w-full overflow-hidden bg-placeholder", fit === "fill" && "absolute inset-0 h-full", className)}
    >
      <Image src={media.src} alt={l(media.alt)} fill sizes={sizes} className={cn("object-cover", imgClassName)} {...loading} />
    </div>
  );
}
