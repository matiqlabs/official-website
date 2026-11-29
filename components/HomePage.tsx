import { Geist, Geist_Mono, IBM_Plex_Mono, Instrument_Serif } from 'next/font/google';
import { Hero, HomeNav, ScrollTracker, SmoothScroll } from '@/components/home/Chrome';
import { HomeJourney } from '@/components/home/HomeJourney';
import { HomeMotionProvider } from '@/components/home/HomeMotion';
import '@/app/home.css';

const sans = Geist({ subsets: ['latin'], variable: '--mx-sans' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--mx-mono' });
const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--mx-plex' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--mx-serif' });

export default function HomePage() {
  return (
    <HomeMotionProvider className={`mx ${sans.variable} ${mono.variable} ${serif.variable} ${plex.variable}`}>
      <SmoothScroll />
      <ScrollTracker />
      <HomeNav />
      <Hero />
      <HomeJourney />
    </HomeMotionProvider>
  );
}
