import Image, { type StaticImageData } from 'next/image';
import copy from './content.json';
import communicationWallpaper from './assets/intelligence-communication-wallpaper.png';
import requirementsWallpaper from './assets/intelligence-requirements-wallpaper.png';
import vendorsWallpaper from './assets/intelligence-vendors-wallpaper.png';
import bidsWallpaper from './assets/intelligence-bids-wallpaper.png';
import quotationWallpaper from './assets/intelligence-quotation-wallpaper.png';
import communicationScreenshot from './assets/matiq-ss-3.png';
import validationDetailScreenshot from './assets/matiq-ss-4.png';
import validationOverviewScreenshot from './assets/matiq-ss-5.png';
import vendorsScreenshot from './assets/matiq-ss-6.png';
import bidsScreenshot from './assets/matiq-ss-7.png';
import quotationScreenshot from './assets/quotation-ui-generated.png';
import s from './quotematiq.module.css';

type CardVisual = {
  wallpaper: StaticImageData;
  interfaceImage: StaticImageData | null;
  narrowInterfaceImage?: StaticImageData;
};

const visuals: CardVisual[] = [
  { wallpaper: communicationWallpaper, interfaceImage: communicationScreenshot },
  { wallpaper: requirementsWallpaper, interfaceImage: validationOverviewScreenshot, narrowInterfaceImage: validationDetailScreenshot },
  { wallpaper: vendorsWallpaper, interfaceImage: vendorsScreenshot },
  { wallpaper: bidsWallpaper, interfaceImage: bidsScreenshot },
  { wallpaper: quotationWallpaper, interfaceImage: quotationScreenshot },
];

export function IntelligenceBento() {
  return <section className={s.intelligence} aria-labelledby="intelligence-title">
    <div className={s.wrap}>
      <div className={s.intelligenceIntro}>
        <h2 id="intelligence-title">{copy.intelligence.title}</h2>
        <p>{copy.intelligence.description}</p>
      </div>
      <div className={s.intelligenceGrid}>
        {copy.intelligence.cards.map((card, index) => {
          const visual = visuals[index];
          return <article className={`${s.intelligenceCard} ${index === 0 ? s.intelligenceCardWide : ''}`} key={card.title}>
            <div className={s.intelligenceVisual}>
              <Image src={visual.wallpaper} alt="" fill sizes={index === 0 ? '(max-width: 650px) 100vw, 650px' : '(max-width: 650px) 100vw, 380px'} className={s.intelligenceWallpaper}/>
              <div className={s.intelligenceInterfaceSlot} aria-hidden={visual.interfaceImage ? undefined : true}>
                {visual.interfaceImage && <Image src={visual.interfaceImage} alt={visual.narrowInterfaceImage ? '' : card.title} fill sizes="(max-width: 650px) 90vw, 430px" className={`${s.intelligenceInterfaceImage} ${visual.narrowInterfaceImage ? s.intelligenceInterfaceWide : ''}`}/>}
                {visual.narrowInterfaceImage && <Image src={visual.narrowInterfaceImage} alt={card.title} fill sizes="90vw" className={`${s.intelligenceInterfaceImage} ${s.intelligenceInterfaceNarrow}`}/>}
              </div>
            </div>
            <div className={s.intelligenceBody}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}
