'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useRef, useState, type KeyboardEvent } from 'react';
import copy from './content.json';
import quoteMatiqLogo from './assets/quotematiq-on-dark.png';
import communicationUi from './assets/intelligence-communication-ui-v2.png';
import requirementsUi from './assets/intelligence-requirements-ui-generated.png';
import vendorsUi from './assets/intelligence-vendors-ui-v2.png';
import bidsUi from './assets/intelligence-bids-ui-generated.png';
import quotationUi from './assets/quotation-ui-generated.png';
import communicationWallpaper from './assets/intelligence-communication-wallpaper.png';
import requirementsWallpaper from './assets/intelligence-requirements-wallpaper.png';
import vendorsWallpaper from './assets/intelligence-vendors-wallpaper.png';
import bidsWallpaper from './assets/intelligence-bids-wallpaper.png';
import quotationWallpaper from './assets/intelligence-quotation-wallpaper.png';
import s from './home-showcase.module.css';

const media = [
  { ui: communicationUi, wallpaper: communicationWallpaper },
  { ui: requirementsUi, wallpaper: requirementsWallpaper },
  { ui: vendorsUi, wallpaper: vendorsWallpaper },
  { ui: bidsUi, wallpaper: bidsWallpaper },
  { ui: quotationUi, wallpaper: quotationWallpaper },
] as const;

export function QuoteMatiqHomeShowcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = copy.homeShowcase.steps[active];
  const visual = media[active];

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % media.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + media.length) % media.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = media.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return <section className={s.section} id="quotematiq" aria-labelledby="qm-home-title">
    <div className={`mx-wrap ${s.inner}`}>
      <header className={s.header}>
        <div>
          <div className={s.identity}>
            <Image src={quoteMatiqLogo} alt={copy.hero.logoAlt} className={s.logo}/>
            <span>{copy.homeShowcase.eyebrow}</span>
          </div>
          <h2 id="qm-home-title">{copy.homeShowcase.title}</h2>
        </div>
        <div className={s.headerAside}>
          <p>{copy.homeShowcase.description}</p>
          <div className={s.actions}>
            <Link href="/quotematiq" className={s.productLink}>{copy.homeShowcase.productLabel}<ArrowUpRight size={17} aria-hidden="true"/></Link>
            <a href={copy.navigation.demoHref} className={s.demoLink} target="_blank" rel="noopener noreferrer">{copy.homeShowcase.demoLabel}</a>
          </div>
        </div>
      </header>

      <div className={s.tabs} role="tablist" aria-label={copy.homeShowcase.stepsLabel}>
        {copy.homeShowcase.steps.map((item, index) => <button
          key={item.label}
          ref={element => { tabs.current[index] = element; }}
          type="button"
          role="tab"
          id={`qm-home-tab-${index}`}
          aria-controls="qm-home-panel"
          aria-selected={active === index}
          tabIndex={active === index ? 0 : -1}
          onClick={() => setActive(index)}
          onKeyDown={event => onTabKeyDown(event, index)}
          className={active === index ? s.activeTab : undefined}
        ><span>{String(index + 1).padStart(2, '0')}</span>{item.label}</button>)}
      </div>

      <div className={s.panel} id="qm-home-panel" role="tabpanel" aria-labelledby={`qm-home-tab-${active}`} tabIndex={0}>
        <div className={s.stage}>
          <Image src={visual.wallpaper} alt="" fill sizes="(max-width: 700px) 100vw, 1240px" className={s.wallpaper}/>
          <div className={s.uiFrame}>
            <Image src={visual.ui} alt={step.imageAlt} fill sizes="(max-width: 700px) 90vw, 1150px" className={s.ui} loading="eager"/>
          </div>
        </div>
        <div className={s.caption}>
          <span>{String(active + 1).padStart(2, '0')} / {String(media.length).padStart(2, '0')}</span>
          <div><h3>{step.title}</h3><p>{step.description}</p></div>
        </div>
      </div>
    </div>
  </section>;
}
