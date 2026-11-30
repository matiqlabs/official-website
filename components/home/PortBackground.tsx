'use client';

import { useEffect, useRef, useState } from 'react';
import type { Anchor, PortScene } from '@/lib/port-scene';
import { useHomeMotion } from './HomeMotion';

type Tag = { id: 'truck' | 'vessel'; mode: string; lane: string; status: string };
const TAGS: Tag[] = [
  { id: 'vessel', mode: 'FCL · Ocean', lane: 'MAA → RTM', status: 'Context assembled' },
  { id: 'truck', mode: 'FTL · Road', lane: 'MAA → BLR', status: 'Ready for pricing review' },
];

/** Real-time WebGL container terminal with tracked shipment tags. Decorative. */
export function PortBackground() {
  const host = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const sceneRef = useRef<PortScene | undefined>(undefined);
  const { paused } = useHomeMotion();
  const pausedRef = useRef(paused);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
    sceneRef.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    let disposed = false;
    let scene: PortScene | undefined;
    const still = false;
    const onFrame = (anchors: Record<'truck' | 'vessel', Anchor>) => {
      for (const id of ['truck', 'vessel'] as const) {
        const el = tagRefs.current[id];
        const a = anchors[id];
        if (!el) continue;
        el.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0)`;
        el.dataset.on = a.visible ? '1' : '0';
      }
    };
    // Build the heavy WebGL scene only once the page has loaded and the main thread is idle,
    // so it never competes with first paint or hydration. The canvas fades in when ready.
    let idle = 0;
    const start = () => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle = ric(mount, { timeout: 2500 });
    };
    const mount = () => import('@/lib/port-scene').then(({ mountPortScene }) => {
      if (disposed || !host.current) return;
      try {
        scene = mountPortScene(host.current, { still, onFrame, onReady: () => setReady(true) });
        sceneRef.current = scene;
        scene.setPaused(pausedRef.current);
      } catch (err) {
        console.warn('Port scene unavailable, keeping the static backdrop.', err);
      }
    });
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
    return () => {
      disposed = true; sceneRef.current = undefined; scene?.dispose();
      window.removeEventListener('load', start);
      if (idle) (window.cancelIdleCallback ?? window.clearTimeout)(idle);
    };
  }, []);

  return (
    <div className={`hr-scene${ready ? ' is-ready' : ''}`} aria-hidden="true">
      <div ref={host} className="hr-canvas" />
      <div className="hr-tags">
        {TAGS.map(t => (
          <div key={t.id} className={`hr-tag t-${t.id}`} data-on="0" ref={el => { tagRefs.current[t.id] = el; }}>
            <i className="hr-tag-reticle" />
            <i className="hr-tag-stem" />
            <div className="hr-tag-card">
              <span className="hr-tag-mode">{t.mode}</span>
              <b>{t.lane}</b>
              <span className="hr-tag-status"><i />{t.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
