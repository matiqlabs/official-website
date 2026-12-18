'use client';

import { MotionConfig } from 'framer-motion';
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { PortSceneMode } from '@/lib/port-scene';

type HomeMotionContextValue = {
  paused: boolean;
  togglePaused: () => void;
  sceneMode: PortSceneMode;
  setSceneMode: (mode: PortSceneMode) => void;
};

const HomeMotionContext = createContext<HomeMotionContextValue>({
  paused: false,
  togglePaused: () => {},
  sceneMode: 'evening',
  setSceneMode: () => {},
});

export function useHomeMotion() {
  return useContext(HomeMotionContext);
}

export function HomeMotionProvider({ className, children }: { className?: string; children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [sceneMode, setSceneMode] = useState<PortSceneMode>('evening');
  const togglePaused = useCallback(() => setPaused(value => !value), []);

  return (
    <HomeMotionContext.Provider value={{ paused, togglePaused, sceneMode, setSceneMode }}>
      <MotionConfig reducedMotion={paused ? 'always' : 'never'}>
        <div className={className} data-motion={paused ? 'paused' : 'on'} data-scene={sceneMode}>
          {children}
        </div>
      </MotionConfig>
    </HomeMotionContext.Provider>
  );
}
