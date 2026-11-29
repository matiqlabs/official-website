'use client';

import { motion, useSpring } from 'framer-motion';
import { type ReactNode, type KeyboardEvent, type PointerEvent } from 'react';
import { useJourneyMotion } from './HomeJourney';

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useJourneyMotion();
  return <motion.div className={className} initial={{ y: 20 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: reduceMotion ? 0 : .65, delay: reduceMotion ? 0 : delay, ease: [.2, .8, .2, 1] }}>{children}</motion.div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <span className={`hp-eyebrow${light ? ' on-light' : ''}`}><span aria-hidden="true" />{children}</span>;
}

export function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number, count: number, select: (index: number) => void) {
  let next = index;
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % count;
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + count - 1) % count;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = count - 1;
  else return;
  event.preventDefault();
  select(next);
  const tabs = event.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  tabs?.[next].focus();
}

/* Pointer-tracked spotlight + subtle 3D tilt. */
export function Spot({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduceMotion = useJourneyMotion();
  const rx = useSpring(0, { stiffness: 150, damping: 18 });
  const ry = useSpring(0, { stiffness: 150, damping: 18 });
  function move(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    e.currentTarget.style.setProperty('--sx', `${x * 100}%`);
    e.currentTarget.style.setProperty('--sy', `${y * 100}%`);
    if (!reduceMotion) { ry.set((x - .5) * 8); rx.set((.5 - y) * 8); }
  }
  function leave() { rx.set(0); ry.set(0); }
  return <motion.div className={`hp-spot ${className}`} onPointerMove={move} onPointerLeave={leave} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}>{children}</motion.div>;
}
