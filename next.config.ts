import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera um site estático em /out: publica em Vercel, Netlify ou GitHub Pages.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
