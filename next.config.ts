import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // Las reglas para agentes viven en ../CLAUDE.md; evita que `next dev` regenere AGENTS.md aquí.
  agentRules: false,
  // Los medios de public/media ya vienen optimizados (scripts/optimize-media.py): se sirven tal cual
  // desde los assets de Cloudflare, sin transformaciones de imagen.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

// Expone el contexto de Cloudflare (bindings, variables) a `next dev`.
initOpenNextCloudflareForDev();
