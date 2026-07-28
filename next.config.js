/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['supabase.co', 'localhost'],
  },
  // Multi-tenant: permitir dinámicamente subdominios
  async rewrites() {
    return {
      beforeFiles: [
        // Rewrite de subdominio a ruta interna (ej: club-ong.localhost -> /club-ong/...)
        {
          source: '/:path*',
          destination: '/:path*',
          has: [
            {
              type: 'host',
              value: '(?<tenant>[^.]+)\\.(?<domain>.*)',
            },
          ],
        },
      ],
    };
  },
};

module.exports = nextConfig;
