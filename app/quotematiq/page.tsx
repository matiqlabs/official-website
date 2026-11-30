import type { Metadata } from 'next';
import Image from 'next/image';
import { Play } from 'lucide-react';
import copy from './content.json';
import portWallpaper from './assets/port-wallpaper.png';
import jobOverviewStill from './assets/job-overview-video-still.jpg';
import dashboardScreenshot from './assets/matiq-ss-8.png';
import jobDetailScreenshot from './assets/matiq-ss-2.png';
import quoteMatiqLogo from './assets/quotematiq-on-dark (1).png';
import { CapabilityCards } from './capability-cards';
import { IntelligenceBento } from './intelligence-bento';
import s from './quotematiq.module.css';

export const metadata: Metadata = {
  title: copy.seo.title,
  description: copy.seo.description,
  alternates: { canonical: '/quotematiq' },
};

export default function QuoteMatiqPage() {
  return <div className={s.page}>
    <section className={`${s.hero} ${s.wrap}`} aria-labelledby="qm-title">
      <div className={s.heroCopy}>
        <div className={s.productIdentity}>
          <Image src={quoteMatiqLogo} alt={copy.hero.logoAlt} width={240} height={48} priority />
          <span className={s.eyebrow}>{copy.hero.eyebrow}</span>
        </div>
        <h1 id="qm-title">{copy.hero.title}</h1>
        <p>{copy.hero.description}</p>
        <div className={s.actions}>
          <a className={s.primaryButton} href={copy.navigation.demoHref} target="_blank" rel="noopener noreferrer">{copy.hero.demoLabel}</a>
          <a className={s.textButton} href="#watch"><Play size={15} aria-hidden="true"/>{copy.hero.videoLabel}</a>
        </div>
      </div>
      <figure className={s.heroFigure}>
        <div className={s.wallpaper}>
          <Image src={portWallpaper} alt="" fill priority sizes="(max-width: 700px) 100vw, 1200px" className={s.wallpaperImage}/>
          <div className={s.wallpaperShade}/>
          <Image src={dashboardScreenshot} alt={copy.hero.imageAlt} priority sizes="(max-width: 700px) 100vw, 970px" className={s.fullProductScreenshot}/>
        </div>
      </figure>
    </section>

    <CapabilityCards/>

    <section className={`${s.watch} ${s.wrap}`} id="watch" aria-labelledby="watch-title">
      <div className={s.watchIntro}><span className={s.eyebrow}>{copy.video.eyebrow}</span><h2 id="watch-title">{copy.video.title}</h2><p>{copy.video.description}</p></div>
      <video className={s.productVideo} controls preload="metadata" playsInline poster={jobOverviewStill.src} aria-label={copy.video.playLabel}>
        <source src="/quotematiq/product-video" type="video/mp4"/>
        {copy.video.fallback}
      </video>
    </section>

    <section className={`${s.desk} ${s.wrap}`} aria-labelledby="desk-title">
      <div className={s.deskCopy}><span className={s.eyebrow}>{copy.desk.eyebrow}</span><h2 id="desk-title">{copy.desk.title}</h2><p>{copy.desk.description}</p></div>
      <div className={s.deskVisual}>
        <Image src={portWallpaper} alt="" fill sizes="(max-width: 700px) 100vw, 700px" className={s.wallpaperImage}/>
        <div className={s.wallpaperShade}/>
        <Image src={jobDetailScreenshot} alt={copy.desk.imageAlt} sizes="(max-width: 700px) 100vw, 1060px" className={s.deskScreenshot}/>
      </div>
    </section>

    <IntelligenceBento/>

    <section className={s.closing} aria-labelledby="closing-title"><div className={`${s.wrap} ${s.closingInner}`}>
      <div><span className={s.eyebrow}>{copy.closing.eyebrow}</span><h2 id="closing-title">{copy.closing.title}</h2><p>{copy.closing.description}</p></div>
      <a className={s.primaryButton} href={copy.navigation.demoHref} target="_blank" rel="noopener noreferrer">{copy.closing.demoLabel}</a>
    </div></section>
  </div>;
}
