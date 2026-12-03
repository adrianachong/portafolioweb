"use client";

import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { NAV_ITEMS } from "@/lib/site";

export function Footer() {
  const { t } = useI18n();
  const lenis = useLenis();

  return (
    <footer className="relative mt-auto border-t border-white/10 bg-ink-soft">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-6">
          <Link href="/" className="font-display text-4xl tracking-tight hover:text-gold sm:text-5xl">
            Adriana Chong
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted">{t.footer.tagline}</p>
          <SocialLinks className="mt-8" />
        </div>

        <nav aria-label={t.footer.navigation} className="md:col-span-3">
          <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-muted">{t.footer.navigation}</p>
          <ul className="space-y-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-fg/80 transition-colors hover:text-gold">
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contacto" className="text-fg/80 transition-colors hover:text-gold">
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col justify-between gap-8 md:col-span-3 md:items-end">
          <button
            type="button"
            onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
            className="group flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-muted transition-colors hover:text-gold"
          >
            {t.footer.backToTop}
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-gold">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
          <div className="space-y-1.5 md:text-right">
            <p className="text-xs text-muted">
              © {new Date().getFullYear()} Adriana Chong. {t.footer.rights}
            </p>
            <a
              href="https://www.silverwebs.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/40 transition-colors duration-300 hover:text-gold"
            >
              {t.footer.credit}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
