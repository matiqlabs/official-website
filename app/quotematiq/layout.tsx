import type { ReactNode } from 'react';
import { Geist, Geist_Mono, IBM_Plex_Mono, Instrument_Serif } from 'next/font/google';
import { QuoteMatiqShell } from './site-shell';
import '@/app/home.css';
import '@/components/home/HomeSections.css';

// Use the homepage's font definitions and shared chrome without editing its files.
const sans = Geist({ subsets: ['latin'], variable: '--mx-sans' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--mx-mono' });
const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--mx-plex' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--mx-serif' });

export default function QuoteMatiqLayout({ children }: { children: ReactNode }) {
  return <QuoteMatiqShell className={`${sans.variable} ${mono.variable} ${plex.variable} ${serif.variable}`}>{children}</QuoteMatiqShell>;
}
