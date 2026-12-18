import type { MetadataRoute } from 'next';
import { site } from '@/lib/marketing';
// Only public, indexable pages. /terms is still a placeholder (noindex) and stays out until written.
const pages: [string, number][] = [['', 1], ['/quotematiq', 0.9], ['/about', 0.8], ['/demo', 0.7], ['/contact', 0.6], ['/blog', 0.5], ['/privacy', 0.2]];
export default function sitemap(): MetadataRoute.Sitemap { const lastModified = new Date(); return pages.map(([path, priority]) => ({ url: site.url + path, lastModified, changeFrequency: 'monthly', priority })); }
