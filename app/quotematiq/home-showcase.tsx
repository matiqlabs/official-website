'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import copy from './content.json';
import { VideoPlayer } from './VideoPlayer';
import { TiltCard } from './TiltCard';
import quoteMatiqLogo from './assets/quotematiq-on-dark.png';
import videoStill from './assets/job-overview-video-still.jpg';
import s from './home-showcase.module.css';

const ease = [0.2, 0.8, 0.2, 1] as const;
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.85, ease, delay },
});

export function QuoteMatiqHomeShowcase() {
  return <section className={s.section} id="quotematiq" aria-labelledby="qm-home-title">
    <div className={`mx-wrap ${s.inner}`}>
      <motion.header className={s.header} {...reveal()}>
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
      </motion.header>

      <div className={s.showcase}>
        <TiltCard className={s.videoCard} delay={0.08}>
          <div className={s.videoHeader}><span>{copy.homeShowcase.videoEyebrow}</span><i aria-hidden="true"/></div>
          <VideoPlayer src="/quotematiq/quotematiq-demo.mp4" poster={videoStill.src} label={copy.homeShowcase.videoLabel}/>
        </TiltCard>
        <motion.aside className={s.agents} aria-labelledby="qm-home-agents-title" {...reveal(0.16)}>
          <h3 id="qm-home-agents-title">{copy.homeShowcase.agentsHeading}</h3>
          <ol className={s.agentList}>
            {copy.homeShowcase.steps.map((step, index) => <li key={step.label}>
              <span className={s.agentNumber}>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <span className={s.agentRole}>{step.label}</span>
                <h4>{step.title}</h4>
                <p>{step.input}<ArrowRight size={12} aria-hidden="true"/>{step.output}</p>
              </div>
            </li>)}
          </ol>
        </motion.aside>
      </div>
    </div>
  </section>;
}
