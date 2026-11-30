import Image from 'next/image';
import copy from './content.json';
import airportWallpaper from './assets/capability-airport-wallpaper-v2.png';
import terminalWallpaper from './assets/capability-terminal-wallpaper-v2.png';
import shipWallpaper from './assets/capability-ship-wallpaper-v2.png';
import enquiryIllustration from './assets/capability-extraction-interface.png';
import clarificationIllustration from './assets/capability-freight-quote-card.png';
import contextIllustration from './assets/capability-freight-context-card.png';
import s from './quotematiq.module.css';

const cardVisuals = [
  { wallpaper: airportWallpaper, illustration: enquiryIllustration },
  { wallpaper: terminalWallpaper, illustration: clarificationIllustration },
  { wallpaper: shipWallpaper, illustration: contextIllustration },
] as const;

export function CapabilityCards() {
  return <section className={`${s.capabilities} ${s.wrap}`} id="capabilities" aria-labelledby="capabilities-title">
    <div className={s.capabilitiesIntro}>
      <h2 id="capabilities-title">{copy.capabilities.title}</h2>
      <p>{copy.capabilities.description}</p>
    </div>
    <div className={s.capabilityGrid}>
      {copy.capabilities.cards.map((card, index) => <article className={s.capabilityCard} key={card.eyebrow}>
        <div className={s.capabilityVisual}>
          <Image src={cardVisuals[index].wallpaper} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 380px" className={s.capabilityWallpaper}/>
          <Image src={cardVisuals[index].illustration} alt={card.imageAlt} sizes="(max-width: 700px) 90vw, (max-width: 1050px) 44vw, 340px" className={s.capabilityIllustration} unoptimized/>
        </div>
        <div className={s.capabilityBody}>
          <span className={s.capabilityEyebrow}>{card.eyebrow}</span>
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </div>
      </article>)}
    </div>
  </section>;
}
