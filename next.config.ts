import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Paquetes del monorepo (packages/*) publican TypeScript sin compilar;
  // Next.js necesita transpilarlos explícitamente en vez de tratarlos
  // como una dependencia externa ya compilada.
  transpilePackages: ["@enbio/pricing", "@enbio/shared"],
};

export default nextConfig;
