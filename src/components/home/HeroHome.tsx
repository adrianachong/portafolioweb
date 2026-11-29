"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent } from "react";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { CardBody, FloatingCard, type CardLayout, type FloatingCardProps } from "./FloatingCard";

type CardKey = "photography" | "cinematography" | "editing" | "biography" | "recognitions";

// Composición desktop inspirada en references/ref-home.png: tarjetas alrededor del título.
const CARDS: Array<{
  key: CardKey;
  href: string;
  size: FloatingCardProps["size"];
  ratio: FloatingCardProps["ratio"];
  media: "cover" | "reel" | "portrait" | "photo";
  layout: CardLayout;
}> = [
  {
    key: "photography",
    href: "/fotografia",
    size: "main",
    ratio: "4:5",
    media: "cover",
    layout: { position: { left: "4%", top: "15%" }, width: "min(17vw, 270px)", rotate: -5, depth: 1.25, float: { duration: 7, delay: 0 } },
  },
  {
    key: "cinematography",
    href: "/cinematografia",
    size: "main",
    ratio: "2.39:1",
    media: "reel",
    layout: { position: { right: "4%", top: "13%" }, width: "min(22vw, 340px)", rotate: 4, depth: 1, float: { duration: 8, delay: 0.6 } },
  },
  {
    key: "editing",
    href: "/edicion",
    size: "main",
    ratio: "16:9",
    media: "reel",
    layout: { position: { right: "7%", bottom: "6%" }, width: "min(20vw, 310px)", rotate: -3, depth: 1.45, float: { duration: 6.5, delay: 1.2 } },
  },
  {
    key: "biography",
    href: "/sobre-mi#biografia",
    size: "small",
    ratio: "1:1",
    media: "portrait",
    layout: { position: { left: "8%", bottom: "5%" }, width: "min(12vw, 190px)", rotate: 6, depth: 0.7, float: { duration: 7.5, delay: 0.3 } },
  },
  {
    key: "recognitions",
    href: "/sobre-mi#reconocimientos",
    size: "small",
    ratio: "16:9",
    media: "photo",
    layout: { position: { left: "38%", bottom: "3%" }, width: "min(12vw, 190px)", rotate: 4, depth: 0.55, float: { duration: 9, delay: 0.9 } },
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

  const cards = CARDS.map((c, index) => ({
    key: c.key,
    layout: c.layout,
    props: {
      href: c.href,
      size: c.size,
      ratio: c.ratio,
      index,
      title: t.home.cards[c.key].title,
      caption: t.home.cards[c.key].caption,
      mediaLabel: t.media[c.media],
    } satisfies FloatingCardProps,
  }));

  return (
    <section
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative isolate min-h-screen overflow-hidden"
    >
      {/* Fondo: grid tenue + halo dorado */}
      <div
        aria-hidden
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[60vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto flex min-h-screen max-w-[1600px] flex-col px-5 pb-16 pt-32 sm:px-8 lg:block lg:min-h-[max(100vh,780px)] lg:p-0">
        {/* Título central */}
        <div className="pointer-events-none relative z-20 flex flex-col items-center justify-center text-center lg:absolute lg:inset-0 lg:pb-28">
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

        {/* Móvil / tablet: grid */}
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:hidden">
          {cards.map(({ key, props: card }) => (
            <motion.li
              key={key}
              className={card.size === "main" ? "col-span-2 sm:col-span-1" : "col-span-1"}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 + card.index * 0.08, ease }}
            >
              <CardBody {...card} ratio={card.size === "main" ? "16:9" : "1:1"} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
