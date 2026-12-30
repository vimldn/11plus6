/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
];

const nextConfig = {
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },

  // Retired tutor pages and tutor articles still appear in Search Console.
  // Send them to the closest live resources rather than a 404.
  async redirects() {
    return [
      // London still earns impressions. Every other tutor URL returns 410 in middleware.ts.
      { source: '/tutors/london', destination: '/papers', permanent: true },
      { source: '/blog/do-we-need-an-11-plus-tutor', destination: '/blog/how-to-prepare-for-the-11-plus-at-home', permanent: true },
      { source: '/blog/online-vs-in-person-11-plus-tutoring-which-is-better', destination: '/blog/how-to-prepare-for-the-11-plus-at-home', permanent: true },
      { source: '/blog/is-a-tutor-necessary-for-grammar-school-entrance', destination: '/blog/how-to-prepare-for-the-11-plus-at-home', permanent: true },
      ...require('./lib/prunedRedirects.json'),
    ];
  },
  reactStrictMode: true,
  output: 'standalone',
  compress: true,
  productionBrowserSourceMaps: false,

  // Fix: ensure framer-motion is included correctly in the Client Manifest
  transpilePackages: ['framer-motion'],

  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'files.autoblogging.ai' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'api.dicebear.com' },
    ],
  },
};

module.exports = nextConfig;
