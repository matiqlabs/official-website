'use client';

import { MotionConfig } from 'framer-motion';
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

type HomeMotionContextValue = {
  paused: boolean;
  togglePaused: () => void;
};

const HomeMotionContext = createContext<HomeMotionContextValue>({
  paused: false,
  togglePaused: () => {},
});

export function useHomeMotion() {
  return useContext(HomeMotionContext);
}

export function HomeMotionProvider({ className, children }: { className?: string; children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const togglePaused = useCallback(() => setPaused(value => !value), []);

  return (
    <HomeMotionContext.Provider value={{ paused, togglePaused }}>
      <MotionConfig reducedMotion={paused ? 'always' : 'never'}>
        <div className={className} data-motion={paused ? 'paused' : 'on'}>
          {children}
        </div>
      </MotionConfig>
    </HomeMotionContext.Provider>
  );
}
