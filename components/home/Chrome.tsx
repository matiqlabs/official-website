'use client';

import { MoonStar, Sunset } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MatiqLogo } from '@/components/Logo';
import { useHomeMotion } from './HomeMotion';
import { PortBackground } from './PortBackground';


export function HomeNav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, 'change', v => setSolid(v > 40));
  return (
    <header className={`mx-nav${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
      <Link href="/" aria-label="matiqlabs, Matiq Labs home" className="mx-logo">
        <MatiqLogo />
      </Link>
      <button className="mx-menu" aria-expanded={open} aria-controls="mx-links" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="mx-links" aria-label="Main navigation">
        <Link href="/quotematiq" onClick={() => setOpen(false)}>QuoteMatiq</Link>
        <Link href="/blog" onClick={() => setOpen(false)}>Blog</Link>
        <Link href="/about" onClick={() => setOpen(false)}>Company</Link>
        <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        <Link href="/demo" className="mx-btn sm" onClick={() => setOpen(false)}>Request a demo</Link>
      </nav>
    </header>
  );
}

export function ScrollTracker() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const left = useTransform(p, v => `${v * 100}%`);
  return (
    <div className="mx-tracker" aria-hidden="true">
      <motion.i style={{ scaleX: p }} />
      <motion.span style={{ left }} />
    </div>
  );
}

export function SmoothScroll() {
  const { paused } = useHomeMotion();
  useEffect(() => {
    if (paused) return;
    let raf = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | undefined;
    import('lenis').then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1 });
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, [paused]);
  return null;
}

export function Hero() {
  const { scrollY } = useScroll();
  const { sceneMode, setSceneMode } = useHomeMotion();
  const copyY = useTransform(scrollY, [0, 700], [0, -90]);
  const sceneY = useTransform(scrollY, [0, 900], [0, 160]);

  return (
    <section className="hr" data-scene={sceneMode} aria-labelledby="hr-title">
      <motion.div className="hr-scene-wrap" style={{ y: sceneY }}>
        <PortBackground />
      </motion.div>
      <motion.div className="hr-inner mx-wrap" style={{ y: copyY }}>
        <h1 id="hr-title" className="hr-title">
          <span className="hr-line"><span className="l1">The intelligence layer</span></span>{' '}
          <span className="hr-line"><span className="l2">freight runs on<em>.</em></span></span>
        </h1>
        <div className="hr-foot">
          <p className="hr-in">
            We build agentic AI for the businesses behind global trade, bringing intelligence to how freight is priced, quoted and moved.
          </p>
          <div className="hr-actions hr-in d2">
            <Link href="/demo" className="hr-btn">Request a demo<span aria-hidden="true">→</span></Link>
            <a href="#quotematiq" className="hr-ghost">Meet QuoteMatiq</a>
          </div>
        </div>
      </motion.div>
      <div className="hr-mode" role="group" aria-label="Background lighting">
        <button type="button" aria-label="Evening mode" title="Evening" aria-pressed={sceneMode === 'evening'} onClick={() => setSceneMode('evening')}>
          <Sunset size={16} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Night mode" title="Night" aria-pressed={sceneMode === 'night'} onClick={() => setSceneMode('night')}>
          <MoonStar size={16} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
