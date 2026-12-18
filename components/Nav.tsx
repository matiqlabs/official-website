'use client';

import Link from 'next/link';
import { MatiqLogo } from '@/components/Logo';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const links = [['QuoteMatiq', '/quotematiq'], ['Blog', '/blog'], ['Company', '/about'], ['Contact', '/contact']];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const dark = pathname === '/' && !pastHero;

  useEffect(() => {
    const hero = document.querySelector('[data-hero]');
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setPastHero(!entry.isIntersecting);
    }, { rootMargin: '-96px 0px 0px 0px' });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className={`site-header pill-header${dark ? ' on-dark-hero' : ''}`} onKeyDown={event => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="container nav-inner">
        <Link href="/" aria-label="matiqlabs, Matiq Labs home" onClick={() => setOpen(false)}>
          <MatiqLogo className={dark ? '' : 'on-light'} />
        </Link>
        <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? 'Close menu' : 'Menu'}
        </button>
        <nav id="navigation" aria-label="Main navigation" className={open ? 'navigation is-open' : 'navigation'}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/demo" className="button nav-mobile-cta" onClick={() => setOpen(false)}>Request a demo</Link>
        </nav>
        <div className="nav-actions">
          <Link href="/demo" className="button nav-desktop-cta" onClick={() => setOpen(false)}>Request a demo</Link>
        </div>
      </div>
    </header>
  );
}
