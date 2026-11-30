import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { site, content, indexable, structuredData } from '@/lib/marketing';
import { display } from '@/lib/fonts';
import './globals.css';
export const metadata: Metadata = { metadataBase: new URL(site.url), title: content.seo['/'].title, description: content.seo['/'].description, applicationName: site.name, robots: indexable ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } } : { index: false, follow: false } };
export default function RootLayout({ children }: Readonly<{
    children: React.ReactNode;
}>) { return <html lang="en" className={display.variable}><body><a className="skip-link" href="#main">Skip to content</a><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}/><Nav /><main id="main">{children}</main><Footer /></body></html>; }
