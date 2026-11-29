'use client';

import { MotionConfig, useReducedMotion } from 'framer-motion';
import { createContext, useContext, useState } from 'react';
import { AgentSection } from './AgentSection';
import { Closing, Company, Principles, Questions, Thesis, Vocabulary } from './Sections';
import './HomeSections.css';

const MotionPreference = createContext(false);
export function useJourneyMotion() { return useContext(MotionPreference); }

export function HomeJourney() {
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const reduceMotion = Boolean(prefersReducedMotion || paused);
  return (
    <MotionPreference.Provider value={reduceMotion}>
      <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
        <div className="hp" data-motion={reduceMotion ? 'paused' : 'on'}>
          <AgentSection />
          <Vocabulary />
          <Principles />
          <Thesis />
          <Company />
          <Questions />
          <Closing paused={paused} onToggleMotion={() => setPaused(value => !value)} />
        </div>
      </MotionConfig>
    </MotionPreference.Provider>
  );
}
