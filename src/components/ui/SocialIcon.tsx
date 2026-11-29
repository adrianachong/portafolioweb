import type { ReactNode, SVGProps } from "react";
import type { SocialNetwork } from "@/data/types";

// lucide-react ya no incluye íconos de marca, así que usamos SVG propios
// con el mismo lenguaje visual (trazo 1.5, 24×24, currentColor).
const paths: Record<SocialNetwork, ReactNode> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  tiktok: (
    <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.5 5 4.7" />
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9 5 3-5 3z" fill="currentColor" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V16M8 7.5v.01M12 16v-5.5M12 13c0-1.7 1-2.6 2.3-2.6S16.5 11.2 16.5 13v3" />
    </>
  ),
  linktree: (
    <path d="M12 21v-8M12 13 6.5 7.5M12 13l5.5-5.5M12 13V3M5 11h14M8 5.5 12 3l4 2.5" />
  ),
};

export function SocialIcon({
  network,
  ...props
}: { network: SocialNetwork } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {paths[network]}
    </svg>
  );
}
