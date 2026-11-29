'use client';

import { useHomeMotion } from './HomeMotion';
import { BuiltFor, Closing, Engine, Layer, Manifesto, Speed } from './Sections';
import './HomeSections.css';

export function useJourneyMotion() {
  return useHomeMotion().paused;
}

export function HomeJourney() {
  const { paused, togglePaused } = useHomeMotion();
  return (
    <div className="hp" data-motion={paused ? 'paused' : 'on'}>
      <Manifesto />
      <Engine />
      <Speed />
      <Layer />
      <BuiltFor />
      <Closing paused={paused} onToggleMotion={togglePaused} />
    </div>
  );
}
