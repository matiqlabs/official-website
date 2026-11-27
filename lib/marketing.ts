import type { Metadata } from 'next';
import content from '@/content/marketing.json';
export { content };
export const site = { name: 'Matiq Labs', url: 'https://matiqlabs.com', email: 'info@matiqlabs.com' };
export function pageMetadata(path: keyof typeof content.seo): Metadata {
    const copy = content.seo[path];
    return { ...copy, alternates: { canonical: path }, openGraph: { ...copy, url: path, type: 'website', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'matiqlabs: the intelligence layer freight runs on' }] }, twitter: { card: 'summary_large_image', ...copy, images: ['/og-image.png'] } };
}
