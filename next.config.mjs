/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    // Older news rows in the database point to /news/<file>.webp; serve them from the organised images folder.
    return [{ source: '/news/:file(.*\\.webp)', destination: '/images/news/:file' }];
  },
  async redirects() {
    return [
      { source: '/admissions/prospectus', destination: '/admissions/process', permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        // Only the college's own Supabase storage may be resized by the image service
        // (every database photo lives there), so strangers cannot use it to fetch other sites.
        hostname: 'gtglwaxhskvxkcycukor.supabase.co',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
