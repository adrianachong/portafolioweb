"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/I18nProvider";

export default function NotFound() {
  const { t } = useI18n();

  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-5 text-center">
      <p className="font-display text-[clamp(6rem,20vw,14rem)] leading-none text-gold">404</p>
      <h1 className="mt-4 font-display text-4xl tracking-tight">{t.notFound.title}</h1>
      <p className="mt-3 text-sm text-muted">{t.notFound.body}</p>
      <Link
        href="/"
        className="mt-10 rounded-full border border-white/30 px-6 py-3 text-[11px] uppercase tracking-[0.3em] transition-colors hover:border-gold hover:text-gold"
      >
        {t.notFound.back}
      </Link>
    </section>
  );
}
