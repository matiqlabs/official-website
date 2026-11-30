import type { MetadataRoute } from 'next';
import { indexable, site } from '@/lib/marketing';
export default function robots(): MetadataRoute.Robots {
    if (!indexable) return { rules: { userAgent: '*', disallow: '/' } };
    return { rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/previews/'] }, sitemap: site.url + '/sitemap.xml', host: site.url };
}
