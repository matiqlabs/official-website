'use client';

import { useEffect, useRef, useState } from 'react';
import type { Anchor, PortScene } from '@/lib/port-scene';
import { useHomeMotion } from './HomeMotion';

type Tag = { id: 'truck' | 'vessel'; mode: string; lane: string};
const TAGS: Tag[] = [
  { id: 'vessel', mode: 'FCL · Ocean', lane: 'MAA → RTM' },
  { id: 'truck', mode: 'FTL · Road', lane: 'MAA → BLR'},
];

/** Real-time WebGL container terminal with tracked shipment tags. Decorative. */
export function PortBackground() {
  const host = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const sceneRef = useRef<PortScene | undefined>(undefined);
  const { paused, sceneMode } = useHomeMotion();
  const pausedRef = useRef(paused);
  const modeRef = useRef(sceneMode);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
    sceneRef.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    modeRef.current = sceneMode;
    sceneRef.current?.setMode(sceneMode);
  }, [sceneMode]);

  useEffect(() => {
    let disposed = false;
    let scene: PortScene | undefined;
    const still = false;
    // cached viewport width for the tag flip check — read on resize, never per frame
    let viewW = 0;
    const cacheW = () => { viewW = host.current?.clientWidth ?? 0; };
    const onFrame = (anchors: Record<'truck' | 'vessel', Anchor>) => {
      for (const id of ['truck', 'vessel'] as const) {
        const el = tagRefs.current[id];
        const a = anchors[id];
        if (!el) continue;
        el.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0)`;
        el.dataset.on = a.visible ? '1' : '0';
        const flip = a.visible && viewW > 0 && a.x > viewW - 175 ? '1' : '0';
        if (el.dataset.flip !== flip) el.dataset.flip = flip;
      }
    };
    cacheW();
    window.addEventListener('resize', cacheW, { passive: true });
    // Download the Three.js chunk immediately after hydration, and build + precompile the
    // 3D world during the headline entrance (its transform animation is GPU-composited, so
    // setup doesn't jank it). The render loop starts once the headline has visually landed
    // (~62% through its rise), not on the animation's dead tail — otherwise WebGL and the
    // text animation compete for the GPU and the headline stutters.
    let idle = 0;
    let fallback = 0;
    let heroWatch = 0;
    let wantActive = false;
    const mod: Promise<typeof import('@/lib/port-scene')> = import('@/lib/port-scene');
    const mount = () => mod.then(({ mountPortScene }) => {
      if (disposed || !host.current) return;
      try {
        scene = mountPortScene(host.current, { still, mode: modeRef.current, deferStart: true, onFrame, onReady: () => setReady(true) });
        sceneRef.current = scene;
        if (wantActive && !pausedRef.current) scene.setPaused(false);
      } catch (err) {
        console.warn('Port scene unavailable, keeping the static backdrop.', err);
      }
    });
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const scheduleMount = () => {
      if (disposed || idle) return;
      if (fallback) { window.clearTimeout(fallback); fallback = 0; }
      idle = ric(mount, { timeout: 1000 });
    };
    const activate = () => {
      if (disposed) return;
      wantActive = true;
      if (fallback) { window.clearTimeout(fallback); fallback = 0; }
      if (scene && !pausedRef.current) scene.setPaused(false);
    };
    const heroLine = document.querySelector('.hr-line .l1');
    const animations = heroLine?.getAnimations?.() ?? [];
    const heroAnim = animations[0];
    const watchHero = () => {
      if (disposed || heroWatch || wantActive) return;
      const timing = (heroAnim?.effect as { getTiming?: () => { duration?: number | string } } | null | undefined)?.getTiming?.();
      const duration = Number(timing?.duration ?? 1150) || 1150;
      const landAt = duration * 0.62;
      const tick = () => {
        heroWatch = 0;
        const at = typeof heroAnim?.currentTime === 'number' ? heroAnim.currentTime : Infinity;
        if (disposed || wantActive || at >= landAt) { activate(); return; }
        heroWatch = window.requestAnimationFrame(tick);
      };
      heroWatch = window.requestAnimationFrame(tick);
    };
    scheduleMount();
    if (heroAnim && heroAnim.playState !== 'finished') watchHero();
    else activate();
    fallback = window.setTimeout(activate, 2500); // never block the scene indefinitely
    return () => {
      disposed = true; sceneRef.current = undefined; scene?.dispose();
      window.removeEventListener('resize', cacheW);
      if (heroWatch) window.cancelAnimationFrame(heroWatch);
      if (fallback) window.clearTimeout(fallback);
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
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
