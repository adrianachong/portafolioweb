import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  className?: string;
};

/** Cabecera editorial minimalista para las páginas internas. */
export function PageHeader({ eyebrow, title, intro, className }: Props) {
  return (
    <header className={cn("mx-auto max-w-7xl px-5 pb-16 pt-36 sm:px-8 md:pt-44", className)}>
      <Reveal>
        <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
          {eyebrow}
        </p>
      </Reveal>
      <div className="grid gap-8 border-b border-white/10 pb-12 md:grid-cols-12 md:items-end">
        <Reveal delay={0.08} className="md:col-span-8">
          <h1 className="font-display text-[clamp(3.25rem,10vw,8.5rem)] font-medium leading-[0.85] tracking-tight">
            {title}
          </h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.16} className="md:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-muted md:ml-auto">{intro}</p>
          </Reveal>
        )}
      </div>
    </header>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  className,
}: Props) {
  return (
    <div className={cn("mb-12 grid gap-6 md:grid-cols-12 md:items-end", className)}>
      <Reveal className="md:col-span-7">
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
          {eyebrow}
        </p>
        <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[0.9] tracking-tight">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1} className="md:col-span-5">
          <p className="max-w-md text-sm leading-relaxed text-muted md:ml-auto">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
