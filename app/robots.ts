import type { MetadataRoute } from 'next';
import { site } from '@/lib/marketing';
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: '*', ...(process.env.MARKETING_LAUNCH_READY === 'true' ? { allow: '/', disallow: '/api/' } : { disallow: '/' }) }, sitemap: site.url + '/sitemap.xml', host: site.url }; }
