'use client';
import copy from './content.json';

import { useState, type ReactNode } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import Link from 'next/link';
import { Pause, Play } from 'lucide-react';
import { MatiqLogo, MatiqMark } from '@/components/Logo';
import { ScrollTracker, SmoothScroll } from '@/components/home/Chrome';
import { HomeMotionProvider, useHomeMotion } from '@/components/home/HomeMotion';
import s from './quotematiq.module.css';

// Same homepage navigation structure and styles, with route-local editable copy.
function QuoteMatiqNav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, 'change', value => setSolid(value > 40));
  return <header className={`mx-nav${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
    <Link href="/" aria-label={copy.navigation.homeLabel} className="mx-logo"><MatiqLogo /></Link>
    <button className="mx-menu" aria-expanded={open} aria-controls="mx-links" onClick={() => setOpen(!open)}>
      {open ? copy.navigation.closeLabel : copy.navigation.menuLabel}
    </button>
    <nav id="mx-links" aria-label={copy.navigation.accessibilityLabel}>
      {copy.navigation.links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
      <a href={copy.navigation.demoHref} className="mx-btn sm" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>{copy.navigation.demoLabel}</a>
    </nav>
  </header>;
}

// The homepage footer is embedded in its Closing section. Keep its exact footer
// markup and shared styles here so this route does not change the other dev's files.
function HomepageFooter() {
  const { paused, togglePaused } = useHomeMotion();
  return <div className={`hp ${s.siteFooter}`} data-motion={paused ? 'paused' : 'on'}>
    <footer className="mx-wrap cx-foot">
      <span className="cx-foot-brand"><MatiqMark size={18} />{' '}{copy.footer.company}</span>
      <nav aria-label={copy.footer.accessibilityLabel}>
        {copy.footer.links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
      </nav>
      <span className="cx-foot-meta">{copy.footer.copyrightSymbol}{' '}{new Date().getFullYear()}{' '}{copy.footer.location}<button type="button" onClick={togglePaused} aria-pressed={paused}>
          {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
          {paused ? copy.footer.resumeMotion : copy.footer.pauseMotion}
        </button>
      </span>
    </footer>
  </div>;
}

export function QuoteMatiqShell({ children, className }: { children: ReactNode; className: string }) {
  return <HomeMotionProvider className={`mx ${s.theme} ${className}`}>
    <SmoothScroll />
    <ScrollTracker />
    <QuoteMatiqNav />
    {children}
    <HomepageFooter />
  </HomeMotionProvider>;
}
