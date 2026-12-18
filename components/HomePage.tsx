import { Hero, HomeNav, ScrollTracker, SmoothScroll } from '@/components/home/Chrome';
import { HomeJourney } from '@/components/home/HomeJourney';
import { HomeMotionProvider } from '@/components/home/HomeMotion';
import { TruckSplash } from '@/components/home/TruckSplash';
import { mxFonts } from '@/lib/fonts';
import '@/app/home.css';

export default function HomePage() {
  return (
    <HomeMotionProvider className={`mx ${mxFonts}`}>
      <TruckSplash />
      <SmoothScroll />
      <ScrollTracker />
      <HomeNav />
      <Hero />
      <HomeJourney />
    </HomeMotionProvider>
  );
}
