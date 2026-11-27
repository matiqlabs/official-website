'use client';

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MatiqLogo } from '@/components/Logo';
import { PortBackground } from './PortBackground';

const ease = [0.2, 0.8, 0.2, 1] as const;

export function HomeNav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, 'change', v => setSolid(v > 40));
  return (
    <header className={`mx-nav${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
      <Link href="/" aria-label="Matiq Labs home" className="mx-logo">
        <MatiqLogo />
      </Link>
      <button className="mx-menu" aria-expanded={open} aria-controls="mx-links" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="mx-links" aria-label="Main navigation">
        <Link href="/quotematiq" onClick={() => setOpen(false)}>QuoteMatiq</Link>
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
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | undefined;
    import('lenis').then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1 });
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
  return null;
}

export function Hero() {
  const { scrollY } = useScroll();
  const copyY = useTransform(scrollY, [0, 700], [0, -90]);
  const sceneY = useTransform(scrollY, [0, 900], [0, 160]);
  return (
    <section className="hr" aria-labelledby="hr-title">
      <motion.div className="hr-scene-wrap" style={{ y: sceneY }}>
        <PortBackground />
      </motion.div>
      <div className="hr-grade" />
      <motion.div className="hr-inner mx-wrap" style={{ y: copyY }}>
        <h1 id="hr-title" className="hr-title">
          <span className="hr-line"><span className="l1">The intelligence layer</span></span>
          <span className="hr-line"><span className="l2">freight runs on<em>.</em></span></span>
        </h1>
        <div className="hr-foot">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8, ease }}>
            We build AI agents that understand freight: they read the enquiry, reason over rates and lanes, and prepare the work. Your team makes the call.
          </motion.p>
          <motion.div className="hr-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8, ease }}>
            <Link href="/demo" className="hr-btn">Request a demo<span aria-hidden="true">→</span></Link>
            <a href="#quotematiq" className="hr-ghost">Meet QuoteMatiq</a>
          </motion.div>
        </div>
      </motion.div>
      <div className="hr-rail mx-wrap" aria-hidden="true">
        <span>13.08° N · 80.29° E</span>
        <span className="hr-rail-mid">Ocean <i /> Road</span>
        <span>Real-time scene</span>
      </div>
    </section>
  );
}
