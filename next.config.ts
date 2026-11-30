import type { NextConfig } from "next";

// Cabeceras de seguridad para todas las páginas
const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // La dirección vieja (naya-pagina.vercel.app) lleva al dominio propio.
  // Las rutas /api/ no se redirigen: ahí llegan los avisos de Wompi y WhatsApp.
  async redirects() {
    const desdeVercel = [{ type: "host" as const, value: "naya-pagina.vercel.app" }];
    return [
      { source: "/", has: desdeVercel, destination: "https://www.nayarenovacion.com/", permanent: true },
      { source: "/:path((?!api/).+)", has: desdeVercel, destination: "https://www.nayarenovacion.com/:path", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;