import { Geist, Geist_Mono, IBM_Plex_Mono, Instrument_Serif } from 'next/font/google';
import { AgentSection } from '@/components/home/AgentSection';
import { Hero, HomeNav, ScrollTracker, SmoothScroll } from '@/components/home/Chrome';
import { Closing, Company, Principles, Thesis, Vocabulary } from '@/components/home/Sections';
import { SignalSection } from '@/components/home/SignalSection';
import '@/app/home.css';

const sans = Geist({ subsets: ['latin'], variable: '--mx-sans' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--mx-mono' });
const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--mx-plex' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--mx-serif' });

export default function HomePage() {
  return (
    <div className={`mx ${sans.variable} ${mono.variable} ${serif.variable} ${plex.variable}`}>
      <SmoothScroll />
      <ScrollTracker />
      <HomeNav />
      <Hero />
      <SignalSection />
      <AgentSection />
      <Vocabulary />
      <Principles />
      <Thesis />
      <Company />
      <Closing />
    </div>
  );
}
