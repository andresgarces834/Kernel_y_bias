import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export estático: todo el sitio se genera como HTML/CSS/JS puros en `out/`,
  // listo para servirse desde Cloudflare (Pages/Workers) o cualquier CDN.
  output: "export",
  images: {
    // El optimizador de imágenes de Next requiere un servidor; en un sitio
    // estático se sirven los PNG originales (los logos son livianos).
    unoptimized: true,
  },
};

export default nextConfig;
