import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Las reglas para agentes viven en ../CLAUDE.md; evita que `next dev` regenere AGENTS.md aquí.
  agentRules: false,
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
