'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

type Props = { className?: string; style?: CSSProperties; paused?: boolean };

/** Decorative, locally rendered ocean animation. Parent must have a defined height. */
export default function CargoShipBackground({ className, style, paused = false }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<ReturnType<typeof import('@/lib/cargo-ship').mountCargoShip> | null>(null);
  const pausedRef = useRef(paused);
  useEffect(() => {
    let cancelled = false;
    import('@/lib/cargo-ship').then(({ mountCargoShip }) => {
      if (cancelled || !host.current) return;
      try {
        controller.current = mountCargoShip(host.current);
        controller.current.setPaused(pausedRef.current);
      } catch (error) {
        // The poster remains visible on devices without WebGL.
        console.warn('Cargo ship animation unavailable; using poster.', error);
      }
    }).catch(() => { /* Keep the poster if the deferred chunk cannot load. */ });
    return () => { cancelled = true; controller.current?.dispose(); controller.current = null; };
  }, []);
  useEffect(() => { pausedRef.current = paused; controller.current?.setPaused(paused); }, [paused]);
  return <div ref={host} className={className} aria-hidden="true" style={{
    position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
    background: '#163a44 url(/cargo-ship-poster.jpg) center / cover no-repeat', ...style,
  }} />;
}
