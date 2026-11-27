import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { site, content } from '@/lib/marketing';
import { display } from '@/lib/fonts';
import './globals.css';
export const metadata: Metadata = { metadataBase: new URL(site.url), title: content.seo['/'].title, description: content.seo['/'].description, robots: process.env.MARKETING_LAUNCH_READY === 'true' ? { index: true, follow: true } : { index: false, follow: false } };
export default function RootLayout({ children }: Readonly<{
    children: React.ReactNode;
}>) { return <html lang="en" className={display.variable}><body><a className="skip-link" href="#main">Skip to content</a><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url, logo: site.url + '/matiqlabs-logo.png', description: content.seo['/'].description, email: site.email }) }}/><Nav /><main id="main">{children}</main><Footer /></body></html>; }
