"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent } from "react";
import type { Media } from "@/data/types";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { FloatingCard, type CardLayout, type FloatingCardProps } from "./FloatingCard";

type CardKey = "photography" | "cinematography" | "editing" | "biography" | "recognitions" | "products";

const cover = (src: string, width: number, height: number, es: string, en: string): Media => ({
  src,
  width,
  height,
  alt: { es, en },
  ratio: "16:9", // la tarjeta impone su propio ratio
  kind: "photo",
});

// Ancho de las tarjetas en móvil/tablet y desplazamiento para centrar una horizontalmente.
const M_WIDTH = "min(27vw, 150px)";
const M_CENTER = "calc(50% - min(13.5vw, 75px))";

// Composición inspirada en references/ref-home.png: tarjetas alrededor del título, cerca del centro.
// Desktop: la fila inferior (Productos, Menciones, Biografía, Edición) queda bajo el texto; Biografía va
// lejos de Fotografía para que ninguna tarjeta tape el retrato.
// Móvil (`mobile`): tarjetas pequeñas, tres arriba y tres abajo; si la pantalla es baja quedan detrás del nombre.
const CARDS: Array<{
  key: CardKey;
  href: string;
  size: FloatingCardProps["size"];
  ratio: FloatingCardProps["ratio"];
  media: "cover" | "reel" | "portrait" | "photo";
  cover: Media;
  imgClassName?: string;
  layout: CardLayout;
  mobile: CardLayout & { ratio: FloatingCardProps["ratio"] };
}> = [
  {
    key: "photography",
    href: "/fotografia",
    size: "main",
    ratio: "4:5",
    media: "cover",
    cover: cover("/media/photo/long-exposure/03.jpg", 1178, 2048, "Letrero de neón en larga exposición", "Neon sign in long exposure"),
    layout: { position: { left: "11%", top: "15%" }, width: "min(17vw, 270px)", rotate: -5, depth: 1.25, float: { duration: 7, delay: 0 } },
    mobile: { ratio: "4:5", position: { left: "4%", top: "12.5%" }, width: M_WIDTH, rotate: -6, depth: 1, float: { duration: 7, delay: 0 } },
  },
  {
    key: "cinematography",
    href: "/cinematografia",
    size: "main",
    ratio: "2.39:1",
    media: "reel",
    cover: cover("/media/cinema/tmgq/1.jpg", 1920, 1014, "The Morning Glory Queen — fotograma", "The Morning Glory Queen — film still"),
    layout: { position: { right: "7.5%", top: "13%" }, width: "min(20.5vw, 330px)", rotate: 4, depth: 1, float: { duration: 8, delay: 0.6 } },
    mobile: { ratio: "1:1", position: { left: M_CENTER, top: "11%" }, width: M_WIDTH, rotate: 3, depth: 1, float: { duration: 8, delay: 0.6 } },
  },
  {
    key: "editing",
    href: "/edicion",
    size: "main",
    ratio: "16:9",
    media: "reel",
    cover: cover("/media/video/D8ZJMC2a9C4.jpg", 1280, 720, "Chroma BIC — composición con pantalla verde", "Chroma BIC — green screen compositing"),
    layout: { position: { right: "11%", bottom: "8%" }, width: "min(20vw, 310px)", rotate: -3, depth: 1.45, float: { duration: 6.5, delay: 1.2 } },
    mobile: { ratio: "1:1", position: { right: "4%", top: "14%" }, width: M_WIDTH, rotate: 6, depth: 1, float: { duration: 6.5, delay: 1.2 } },
  },
  {
    key: "biography",
    href: "/sobre-mi#biografia",
    size: "small",
    ratio: "1:1",
    media: "portrait",
    cover: cover("/media/about/portrait.jpg", 1603, 2400, "Retrato de Adriana Chong", "Portrait of Adriana Chong"),
    imgClassName: "object-[50%_18%]", // retrato vertical: la cara completa dentro del cuadro 1:1
    layout: { position: { left: "51%", bottom: "2%" }, width: "min(12vw, 190px)", rotate: -1.5, depth: 0.8, float: { duration: 7.5, delay: 0.3 } },
    mobile: { ratio: "1:1", position: { left: "5%", bottom: "6%" }, width: M_WIDTH, rotate: 5, depth: 1, float: { duration: 7.5, delay: 0.3 } },
  },
  {
    key: "recognitions",
    href: "/sobre-mi#reconocimientos",
    size: "small",
    ratio: "16:9",
    media: "photo",
    cover: cover("/media/certs/adobe-photoshop.jpg", 1600, 1238, "Certificado Adobe Photoshop", "Adobe Photoshop certificate"),
    layout: { position: { left: "32%", bottom: "3%" }, width: "min(12vw, 190px)", rotate: 4, depth: 0.55, float: { duration: 9, delay: 0.9 } },
    mobile: { ratio: "1:1", position: { left: M_CENTER, bottom: "3%" }, width: M_WIDTH, rotate: -3, depth: 1, float: { duration: 9, delay: 0.9 } },
  },
  {
    key: "products",
    href: "/productos",
    size: "small",
    ratio: "16:9",
    media: "cover",
    cover: cover("/media/products/keyboard-pack-editable.jpg", 1920, 1080, "Keyboard Pack Editable", "Keyboard Pack Editable"),
    layout: { position: { left: "13%", bottom: "6%" }, width: "min(12vw, 190px)", rotate: 6, depth: 0.7, float: { duration: 8.5, delay: 1.5 } },
    mobile: { ratio: "1:1", position: { right: "5%", bottom: "7%" }, width: M_WIDTH, rotate: -5, depth: 1, float: { duration: 8.5, delay: 1.5 } },
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroHome() {
  const { t } = useI18n();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 70, damping: 20, mass: 0.6 });
  const mouseY = useSpring(rawY, { stiffness: 70, damping: 20, mass: 0.6 });

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const cards = CARDS.map((c, index) => {
    const text = t.home.cards[c.key];
    return {
      key: c.key,
      layout: c.layout,
      mobile: c.mobile,
      props: {
        href: c.href,
        size: c.size,
        ratio: c.ratio,
        index,
        title: text.title,
        shortTitle: "short" in text ? text.short : undefined,
        caption: text.caption,
        mediaLabel: t.media[c.media],
        media: c.cover,
        imgClassName: c.imgClassName,
      } satisfies FloatingCardProps,
    };
  });

  return (
    <section
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative isolate min-h-screen overflow-hidden"
    >
      {/* Fondo: resplandor animado desde abajo (tenue, para que el texto dorado/blanco mantenga el contraste) + halo dorado + grano */}
      <div aria-hidden className="aurora -z-10 opacity-70">
        <span />
        <span />
        <span />
      </div>
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[60vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto h-svh max-h-[1000px] min-h-[680px] max-w-[1600px] lg:h-auto lg:max-h-none lg:min-h-[max(100vh,780px)]">
        {/* Título central: siempre la capa superior (las tarjetas pueden quedar detrás en pantallas bajas) */}
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-5 pt-6 text-center [text-shadow:0_2px_28px_rgb(0_0_0/0.85)] lg:px-0 lg:pb-28 lg:pt-0 lg:[text-shadow:none]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mb-6 text-[11px] font-medium uppercase tracking-[0.4em] text-gold"
          >
            {t.home.eyebrow}
          </motion.p>

          <h1 className="font-display text-[clamp(4rem,10vw,9.5rem)] font-medium leading-[0.82] tracking-[-0.03em]">
            {["Adriana", "Chong"].map((word, i) => (
              // Máscara de la animación: el padding deja ver descendentes (la "g") e inclinación de la cursiva;
              // los márgenes negativos lo compensan para no alterar el espaciado.
              <span key={word} className="-mx-[0.1em] -mb-[0.22em] block overflow-hidden px-[0.1em] pb-[0.22em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease }}
                >
                  {i === 1 ? <em className="italic">{word}</em> : word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-3 text-[11px] uppercase tracking-[0.35em] text-muted sm:text-xs"
          >
            {t.home.subtitle.map((item, i) => (
              <span key={item} className="flex items-center gap-3">
                {i > 0 && <span className="text-gold">·</span>}
                {item}
              </span>
            ))}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75, ease }}
            className="mt-5 max-w-sm text-sm leading-relaxed text-muted/80"
          >
            {t.home.intro}
          </motion.p>
        </div>

        {/* Desktop: tarjetas flotantes con parallax */}
        <div className="hidden lg:block">
          {cards.map(({ key, layout, props }) => (
            <FloatingCard key={key} {...props} layout={layout} mouseX={mouseX} mouseY={mouseY} />
          ))}
        </div>

        {/* Móvil / tablet: la misma composición en pequeño (sin parallax: no hay puntero) */}
        <div className="lg:hidden">
          {cards.map(({ key, mobile: { ratio, ...layout }, props }) => (
            <FloatingCard
              key={key}
              {...props}
              title={props.shortTitle ?? props.title}
              size="small"
              ratio={ratio}
              compact
              layout={layout}
              mouseX={mouseX}
              mouseY={mouseY}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
