import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  // Redirecciones 301 desde las URLs del Wix actual (verificar sitemap antes del lanzamiento).
  // Mapear cada URL indexada a su equivalente nueva. Ejemplo:
  async redirects() {
    return [
      { source: "/contacto", destination: "/agenda", permanent: true },
      { source: "/nuestro-equipo", destination: "/equipo", permanent: true },
      { source: "/invisalign", destination: "/especialidades/ortodoncia-invisalign", permanent: true },
      { source: "/implantes", destination: "/especialidades/implantes-dentales", permanent: true },
      // ⚠️ VALIDAR: rastrear clinicakurth.cl/sitemap.xml y completar antes del lanzamiento.
    ];
  },
};

export default nextConfig;