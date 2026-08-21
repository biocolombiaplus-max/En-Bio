import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Paquetes del monorepo (packages/*) publican TypeScript sin compilar;
  // Next.js necesita transpilarlos explícitamente en vez de tratarlos
  // como una dependencia externa ya compilada.
  transpilePackages: ["@enbio/pricing", "@enbio/shared"],
  images: {
    // Restaurantes y domiciliarios pegan la URL de su logo/foto desde
    // donde ya la tengan (Instagram, su sitio, Google Drive público,
    // etc.) — todavía no hay un flujo propio de subida de imágenes, así
    // que se permite cualquier host https. Cuando exista un pipeline de
    // subida real (ej. Cloudinary/S3), restringir remotePatterns a ese
    // host es el cambio a hacer aquí, en un solo lugar.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
