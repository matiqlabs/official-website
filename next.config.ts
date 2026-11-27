import type { NextConfig } from 'next';
const nextConfig: NextConfig = { async redirects() { return [{ source: '/services', destination: '/quotematiq', permanent: true }, { source: '/products', destination: '/quotematiq', permanent: true }]; }, async headers() { return [{ source: '/(.*)', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }] }]; } };
export default nextConfig;
