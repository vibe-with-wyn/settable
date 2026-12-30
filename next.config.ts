import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["@prisma/client", "prisma", "pinyin-pro"],
  onDemandEntries: {
    // Keep compiled dev routes warm in memory longer to avoid cold recompiles on tab switches
    maxInactiveAge: 15 * 60 * 1000,
    pagesBufferLength: 12,
  },
  experimental: {
    // Disables Turbopack's qfilter disk cache which requires BMI2 CPU instructions
    // and panics on CPUs without BMI2 during `next dev`.
    turbopackFileSystemCacheForDev: false,
    optimizePackageImports: [
      "lucide-react",
      "recharts",
      "framer-motion",
      "@dnd-kit/core",
      "@dnd-kit/sortable",
      "@dnd-kit/modifiers",
      "@radix-ui/react-dialog",
      "@radix-ui/react-alert-dialog",
      "@radix-ui/react-select",
      "@radix-ui/react-tabs",
      "@radix-ui/react-tooltip",
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-popover",
      "@tanstack/react-query",
      "zod",
    ],
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "http", hostname: "192.168.1.12" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "https", hostname: "www.facebook.com" },
      { protocol: "https", hostname: "api.dicebear.com" },
      { protocol: "https", hostname: "**.vercel.app" },
    ],
  },
};

export default nextConfig;
