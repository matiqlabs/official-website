import type { MetadataRoute } from 'next';
import { site } from '@/lib/marketing';
export default function sitemap(): MetadataRoute.Sitemap { return ['', '/quotematiq', '/about', '/demo', '/contact'].map(path => ({ url: site.url + path, changeFrequency: 'monthly', priority: path ? 0.8 : 1 })); }
