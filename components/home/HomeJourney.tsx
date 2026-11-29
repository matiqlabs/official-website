'use client';

import { useHomeMotion } from './HomeMotion';
import { Closing, Manifesto } from './Sections';
import { CompanyPositioning } from './sections/company-positioning';
import { FoundersVision } from './sections/founders-vision';
import { ProductEcosystem } from './sections/product-ecosystem';
import './HomeSections.css';

export function useJourneyMotion() {
  return useHomeMotion().paused;
}

export function HomeJourney() {
  const { paused, togglePaused } = useHomeMotion();
  return (
    <div className="hp" data-motion={paused ? 'paused' : 'on'}>
      <Manifesto />
      <CompanyPositioning />
      <ProductEcosystem />
      <FoundersVision />
      <Closing paused={paused} onToggleMotion={togglePaused} />
    </div>
  );
}
