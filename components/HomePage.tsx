import { Hero, HomeNav, ScrollTracker, SmoothScroll } from '@/components/home/Chrome';
import { HomeJourney } from '@/components/home/HomeJourney';
import { HomeMotionProvider } from '@/components/home/HomeMotion';
import { mxFonts } from '@/lib/fonts';
import '@/app/home.css';

export default function HomePage() {
  return (
    <HomeMotionProvider className={`mx ${mxFonts}`}>
      <SmoothScroll />
      <ScrollTracker />
      <HomeNav />
      <Hero />
      <HomeJourney />
    </HomeMotionProvider>
  );
}
