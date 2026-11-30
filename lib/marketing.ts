import type { Metadata } from 'next';
import content from '@/content/marketing.json';
export { content };
export const site = { name: 'Matiq Labs', url: 'https://www.matiqlabs.com', email: 'info@matiqlabs.com' };
// Indexed on the Vercel production deployment by default; previews stay hidden.
// Set MARKETING_LAUNCH_READY=false to hide production, or =true to force indexing elsewhere.
export const indexable = process.env.MARKETING_LAUNCH_READY === 'true' || (process.env.VERCEL_ENV === 'production' && process.env.MARKETING_LAUNCH_READY !== 'false');
const orgId = site.url + '/#organization';
export const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
        { '@type': 'Organization', '@id': orgId, name: site.name, alternateName: 'MatiqLabs', url: site.url, logo: site.url + '/matiqlabs-logo.png', image: site.url + '/og-image.png', email: site.email, description: 'Matiq Labs is a vertical AI software company based in Chennai, India, building AI-native software for logistics and freight forwarding, starting with QuoteMatiq, a freight pricing and quotation platform.', foundingDate: '2026-05', address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' }, areaServed: 'Worldwide', sameAs: ['https://www.linkedin.com/company/matiqlabs/'], knowsAbout: ['Freight forwarding', 'Logistics software', 'Freight pricing', 'Freight quotation', 'Artificial intelligence'], contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: site.email, availableLanguage: 'English' } },
        { '@type': 'WebSite', '@id': site.url + '/#website', url: site.url, name: site.name, publisher: { '@id': orgId }, inLanguage: 'en' },
        { '@type': 'SoftwareApplication', '@id': site.url + '/quotematiq#software', name: 'QuoteMatiq', url: site.url + '/quotematiq', applicationCategory: 'BusinessApplication', applicationSubCategory: 'Freight pricing and quotation software', operatingSystem: 'Web', description: 'QuoteMatiq is an AI-native freight pricing and quotation workspace for freight forwarders and brokers, helping pricing teams manage enquiries and prepare quotations.', publisher: { '@id': orgId }, audience: { '@type': 'BusinessAudience', audienceType: 'Freight forwarders and freight brokers' } },
    ],
};
export function pageMetadata(path: keyof typeof content.seo): Metadata {
    const copy = content.seo[path];
    return { ...copy, alternates: { canonical: path }, openGraph: { ...copy, url: path, type: 'website', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'matiqlabs: the intelligence layer freight runs on' }] }, twitter: { card: 'summary_large_image', ...copy, images: ['/og-image.png'] } };
}
