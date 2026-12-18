'use client';

import { useEffect, useState } from 'react';
import { MatiqLogo } from '@/components/Logo';
import './TruckSplash.css';

/**
 * Full-viewport intro. One truck crosses the route once, then the whole splash lifts away.
 *
 * The exit is a CSS animation chained to the truck's timing — not a React state change —
 * so it runs on the compositor and can never be delayed by WebGL setup on the main thread.
 * The 3D port loads underneath and fades in whenever it is ready.
 */
export function TruckSplash() {
  const [mounted, setMounted] = useState(true);

  // Unmount only for cleanup; the visible transition has already finished by now.
  useEffect(() => {
    const done = window.setTimeout(() => setMounted(false), 4000);
    return () => window.clearTimeout(done);
  }, []);

  if (!mounted) return null;

  return (
    <div className="ts-splash" aria-hidden="true">
      <i className="ts-grid" />
      <MatiqLogo className="ts-brand" />
      <span className="ts-meta">Port · 01</span>

      <div className="ts-route">
        <div className="ts-track"><i className="ts-progress" /></div>

        <div className="ts-truck">
          <svg viewBox="0 0 320 100" role="presentation">
            <defs>
              <pattern id="ts-ribs" width="9" height="56" patternUnits="userSpaceOnUse">
                <path d="M1 0v56" className="ts-rib" />
              </pattern>
            </defs>
            <ellipse className="ts-shadow" cx="160" cy="95" rx="148" ry="4" />
            <rect className="ts-body" x="6" y="14" width="214" height="56" rx="4" />
            <rect className="ts-accent" x="6" y="14" width="4" height="56" rx="2" />
            <rect x="14" y="19" width="198" height="46" fill="url(#ts-ribs)" opacity=".55" />
            <text className="ts-label" x="113" y="47" textAnchor="middle">MATIQ</text>
            <path className="ts-body" d="M226 26h34c8 0 13 3 16 9l12 22v15h-62z" />
            <path className="ts-glass" d="M243 32h18c5 0 8 2 10 6l6 11h-34z" />
            <rect className="ts-bumper" x="288" y="66" width="10" height="6" rx="2" />
            <path className="ts-chassis" d="M8 72h290" />
            {[[44, 82], [68, 82], [252, 82]].map(([cx, cy]) => (
              <g key={cx}>
                <circle className="ts-wheel" cx={cx} cy={cy} r="11" />
                <circle className="ts-hub" cx={cx} cy={cy} r="4" />
              </g>
            ))}
          </svg>
          <i className="ts-beam" />
        </div>
      </div>

      <div className="ts-kicker"><i />Freight intelligence, in motion</div>
    </div>
  );
}
