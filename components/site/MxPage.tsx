import Link from 'next/link';
import type { ReactNode } from 'react';
import { HomeNav } from '@/components/home/Chrome';
import { MatiqMark } from '@/components/Logo';
import { mxFonts } from '@/lib/fonts';
import { site } from '@/lib/marketing';
import '@/app/home.css';
import '@/app/pages.css';

/** Inner pages in the homepage's dark design language: same nav, fonts and palette. */
export function MxPage({ children }: { children: ReactNode }) {
    return (
        <div className={`mx ${mxFonts}`}>
            <HomeNav />
            <div className="pg">
                {children}
                <footer className="mx-wrap pg-foot">
                    <div className="pg-foot-left">
                        <span className="pg-foot-brand"><MatiqMark size={18} /> Matiq Labs</span>
                        <span className="pg-foot-tagline">Vertical AI for logistics &amp; freight forwarding. Chennai, India.</span>
                    </div>
                    <nav aria-label="Footer">
                        <Link href="/quotematiq">QuoteMatiq</Link>
                        <Link href="/about">Company</Link>
                        <Link href="/contact">Contact</Link>
                        <a href={`mailto:${site.email}`}>{site.email}</a>
                    </nav>
                    <span className="pg-foot-meta">© {new Date().getFullYear()} Matiq Labs</span>
                </footer>
            </div>
        </div>
    );
}

/** Mono eyebrow with the orange rule, as used across the homepage chapters. */
export function Eyebrow({ children }: { children: ReactNode }) {
    return <span className="pg-eyebrow"><i aria-hidden="true" />{children}</span>;
}
