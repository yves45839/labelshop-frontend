import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // ✅ Ignore les erreurs ESLint bloquantes au build
  },
  images: {
    domains: ['lr-samr.pythonanywhere.com', 'labr1.odoo.com', 'images.unsplash.com'],
    loader: 'custom',
    loaderFile: './lib/imageLoader.ts',
  },
  async redirects() {
    return [
      { source: '/lr-time', destination: '/galon-time', permanent: true },
      { source: '/lr-time/fonctionnalites/:slug', destination: '/galon-time/fonctionnalites/:slug', permanent: true },
      { source: '/contact', has: [{ type: 'query', key: 'sujet', value: 'demo' }], destination: '/galon-time/demande?type=demo', permanent: false },
      {
        source: '/shop/:slug',       // 🔁 ancienne structure
        destination: '/products/:slug', // ✅ nouvelle structure
        permanent: true,             // 🔁 redirection 301
      },
    ];
  },
};

export default nextConfig;
