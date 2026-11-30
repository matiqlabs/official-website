import type { MetadataRoute } from 'next';
import { site } from '@/lib/marketing';
// Only public, indexable pages. Archived (/blog, /cargomatiq) and placeholder legal pages are noindex and stay out.
const pages: [string, number][] = [['', 1], ['/quotematiq', 0.9], ['/about', 0.8], ['/demo', 0.7], ['/contact', 0.6]];
export default function sitemap(): MetadataRoute.Sitemap { const lastModified = new Date(); return pages.map(([path, priority]) => ({ url: site.url + path, lastModified, changeFrequency: 'monthly', priority })); }
