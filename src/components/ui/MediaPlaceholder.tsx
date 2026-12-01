import { ImageIcon, Play } from "lucide-react";
import type { AspectRatio } from "@/data/types";
import { cn } from "@/lib/utils";

export const RATIOS: Record<AspectRatio, string> = {
  "16:9": "16 / 9",
  "4:3": "4 / 3",
  "4:5": "4 / 5",
  "3:4": "3 / 4",
  "1:1": "1 / 1",
  "2.39:1": "2.39 / 1",
  "9:16": "9 / 16",
};

type Props = {
  /** Texto de la etiqueta, p. ej. "FOTO PORTADA". El ratio se añade solo. */
  label: string;
  ratio?: AspectRatio;
  kind?: "photo" | "video";
  /** `fill` ocupa todo el contenedor padre en lugar de fijar la relación de aspecto. */
  fill?: boolean;
  showRatio?: boolean;
  /** `corner` mueve la etiqueta abajo a la izquierda (útil cuando hay texto encima). */
  labelPosition?: "center" | "corner";
  className?: string;
};

/**
 * Recuadro de boceto para fotos/videos aún no disponibles.
 * Cuando existan medios reales, se sustituye por <Image>/<video> con la misma interfaz `Media`.
 */
export function MediaPlaceholder({
  label,
  ratio = "16:9",
  kind = "photo",
  fill = false,
  showRatio = true,
  labelPosition = "center",
  className,
}: Props) {
  const Icon = kind === "video" ? Play : ImageIcon;

  return (
    <div
      role="img"
      aria-label={`${label} — ${ratio}`}
      style={fill ? undefined : { aspectRatio: RATIOS[ratio] }}
      className={cn(
        "relative isolate w-full overflow-hidden bg-placeholder",
        "bg-[radial-gradient(ellipse_at_30%_20%,var(--color-placeholder-hi),transparent_70%)]",
        "border border-white/10",
        fill && "absolute inset-0 h-full",
        className,
      )}
    >
      {/* Diagonales de boceto */}
      <svg
        aria-hidden
        className="absolute inset-0 h-full w-full text-white/[0.04]"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Marcas de recorte */}
      <span aria-hidden className="absolute left-3 top-3 h-3 w-3 border-l border-t border-white/25" />
      <span aria-hidden className="absolute right-3 top-3 h-3 w-3 border-r border-t border-white/25" />
      <span aria-hidden className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-white/25" />
      <span aria-hidden className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-white/25" />

      <div
        className={cn(
          "absolute flex gap-2 text-center",
          labelPosition === "center"
            ? "inset-0 flex-col items-center justify-center px-4"
            : "bottom-8 left-8 items-center",
        )}
      >
        <Icon aria-hidden className="h-4 w-4 text-white/25" strokeWidth={1.25} />
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 sm:text-[11px]">
          [ {label}
          {showRatio && <> — {ratio}</>} ]
        </span>
      </div>
    </div>
  );
}
