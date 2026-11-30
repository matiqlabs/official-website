import { Archivo, Geist, Geist_Mono, IBM_Plex_Mono, Instrument_Serif } from 'next/font/google';

// Brand display face. Used by the logo wordmark site-wide and the homepage headlines.
export const display = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--mx-display' });

// Dark "mx" design language (homepage, Company, Contact).
const sans = Geist({ subsets: ['latin'], variable: '--mx-sans' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--mx-mono' });
const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--mx-plex' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--mx-serif' });
export const mxFonts = `${sans.variable} ${mono.variable} ${serif.variable} ${plex.variable}`;
