"use client";

import type { CinemaProject } from "@/data/types";
import { useI18n } from "@/lib/i18n/I18nProvider";

/** Ficha técnica estilo créditos: Título, Cámara, Lente (si hay dato), Año, Rol y Dirección. */
export function TechSheet({ project }: { project: CinemaProject }) {
  const { t, l } = useI18n();
  const rows = [
    [t.cinema.sheet.camera, project.camera],
    ...(project.lens ? [[t.cinema.sheet.lens, project.lens] as const] : []),
    [t.cinema.sheet.year, String(project.year)],
    [t.cinema.sheet.role, l(project.role)],
    ...(project.director ? [[t.cinema.sheet.director, project.director] as const] : []),
  ];

  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.3em] text-muted">{t.cinema.sheet.title}</p>
      <h3 className="mt-1 font-display text-3xl tracking-tight text-fg sm:text-4xl">{project.title}</h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{l(project.description)}</p>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-5">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">{label}</dt>
            <dd className="mt-1 text-sm text-fg/90">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
