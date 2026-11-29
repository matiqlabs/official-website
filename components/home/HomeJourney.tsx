'use client';

import { MotionConfig, useReducedMotion } from 'framer-motion';
import { createContext, useContext, useState } from 'react';
import { AgentSection } from './AgentSection';
import { Audience, Closing, Platform, Problem, Questions, WhyNow } from './Sections';
import { SignalSection } from './SignalSection';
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
          <Problem />
          <SignalSection />
          <AgentSection />
          <Audience />
          <WhyNow />
          <Platform />
          <Questions />
          <Closing paused={paused} onToggleMotion={() => setPaused(value => !value)} />
        </div>
      </MotionConfig>
    </MotionPreference.Provider>
  );
}
