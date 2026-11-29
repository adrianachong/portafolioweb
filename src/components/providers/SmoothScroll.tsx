"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

// El desfase real lo define `scroll-mt-*` en cada sección (Lenis respeta scroll-margin-top).
export const SCROLL_OFFSET = 0;

/** Al llegar a una ruta con hash (p. ej. /sobre-mi#reconocimientos) desliza hasta la sección. */
function HashScroll() {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    if (!lenis) return;
    const { hash } = window.location;
    if (!hash) {
      lenis.scrollTo(0, { immediate: true });
      return;
    }
    const id = window.setTimeout(() => {
      const target = document.querySelector(decodeURIComponent(hash));
      if (!(target instanceof HTMLElement)) return;
      // Lenis cachea la altura de la página anterior; sin esto el scroll se queda corto.
      lenis.resize();
      lenis.scrollTo(target, { offset: SCROLL_OFFSET });
    }, 120);
    return () => window.clearTimeout(id);
  }, [lenis, pathname]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        anchors: { offset: SCROLL_OFFSET },
        respectReducedMotion: true,
      }}
    >
      <HashScroll />
      {children}
    </ReactLenis>
  );
}
