/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Dopušta izolirani build direktorij (koristi se samo za provjeru; inače .next)
  distDir: process.env.BUILD_DIST || '.next',
  // Slike su lokalni SVG/optimizirani formati u /public — nije potreban remote loader.
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
