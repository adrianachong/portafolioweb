"use client";

import { ArrowUpRight } from "lucide-react";
import { formatPrice, products } from "@/data/products";
import type { DigitalProduct } from "@/data/types";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n/I18nProvider";

function Product({ product, index }: { product: DigitalProduct; index: number }) {
  const { t, l } = useI18n();
  const buy = t.products.buy[product.store];
  // Portadas verticales (libros) en un marco más angosto para que no ocupen media pantalla.
  const portrait = (product.media.height ?? 0) > (product.media.width ?? 0);

  return (
    <article className="grid items-center gap-8 border-t border-white/10 pt-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-12">
      <Reveal className={portrait ? "lg:col-span-7 lg:flex lg:justify-center" : "lg:col-span-7"}>
        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${buy}: ${product.title}`}
          className={`group block overflow-hidden rounded-[20px] border border-white/10 transition-colors duration-500 hover:border-gold/70 ${portrait ? "mx-auto w-full max-w-sm" : ""}`}
        >
          <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
            <MediaFrame
              media={product.media}
              label={t.media.cover}
              eager={index === 0}
              sizes={portrait ? "384px" : "(min-width: 1280px) 700px, (min-width: 1024px) 58vw, 100vw"}
            />
          </div>
        </a>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-5">
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold">{product.software}</p>
        <h2 className="mt-2 font-display text-4xl tracking-tight text-fg sm:text-5xl">{product.title}</h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">{l(product.description)}</p>

        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">{t.products.includes}</p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-fg/85">
            {product.includes.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                {l(item)}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          {product.price && <span className="font-display text-3xl text-fg">{formatPrice(product.price)}</span>}
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-ink transition-colors duration-300 hover:bg-gold-deep"
          >
            {buy}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </div>
        <p className="mt-4 text-xs text-muted">{t.products.checkout[product.store]}</p>
      </Reveal>
    </article>
  );
}

export function ProductCatalog() {
  const { t } = useI18n();

  return (
    <>
      <PageHeader eyebrow={t.products.eyebrow} title={t.products.title} intro={t.products.intro} />
      <section className="mx-auto max-w-7xl space-y-12 px-5 pb-32 sm:px-8">
        {products.map((p, i) => (
          <Product key={p.id} product={p} index={i} />
        ))}
      </section>
    </>
  );
}
