/** @type {import('next').NextConfig} */
const nextConfig = {
  // The old Maya Forge pages are not part of abdullahgraphics.pro.
  async redirects() {
    return ['/amazon', '/portfolio'].map((source) => ({ source, destination: '/', permanent: false }));
  },
  // Pictures rarely change, so browsers may keep them for a day and refresh them in the background for a week.
  async headers() {
    return ['/t/:path*', '/work/:path*'].map((source) => ({ source, headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] }));
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'plus.unsplash.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },
};
module.exports = nextConfig;
