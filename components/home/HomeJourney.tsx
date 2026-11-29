'use client';

import { useHomeMotion } from './HomeMotion';
import { Closing } from './Sections';
import { CompanyPositioning } from './sections/company-positioning';
import { ConversionEngagement } from './sections/conversion-engagement';
import { FoundersVision } from './sections/founders-vision';
import { ProductEcosystem } from './sections/product-ecosystem';
import { ProductSpotlight } from './sections/product-spotlight';
import { Technology } from './sections/technology';
import './HomeSections.css';

export function useJourneyMotion() {
  return useHomeMotion().paused;
}

export function HomeJourney() {
  const { paused, togglePaused } = useHomeMotion();
  return (
    <div className="hp" data-motion={paused ? 'paused' : 'on'}>
      <CompanyPositioning />
      <ProductEcosystem />
      <Technology />
      <ProductSpotlight />
      <FoundersVision />
      <ConversionEngagement />
      <Closing paused={paused} onToggleMotion={togglePaused} />
    </div>
  );
}
