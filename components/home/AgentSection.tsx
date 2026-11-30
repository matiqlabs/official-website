'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Check, Copy, FileText, Layers3, Mail, Pause, Play, RotateCcw, Ship, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import { MatiqMark } from '@/components/Logo';
import { Eyebrow, moveTab, Reveal } from './JourneyUI';
import { useJourneyMotion } from './HomeJourney';

const STEPS = [
  { name: 'Review the context', description: 'Start with the shipment, its source documents and the questions that still need an answer.', icon: Layers3 },
  { name: 'Shape the quote', description: 'Bring the charges together. Explore a commercial decision with a margin your team controls.', icon: SlidersHorizontal },
  { name: 'Prepare the response', description: 'Turn that work into a clear draft. Your team reviews the details and decides what goes out.', icon: FileText },
];
const CHARGES = [{ name: 'Ocean freight', value: 1480 }, { name: 'Bunker adjustment', value: 180 }, { name: 'Documentation', value: 65 }];
const COST = CHARGES.reduce((sum, charge) => sum + charge.value, 0);
const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

export function AgentSection() {
  const [step, setStep] = useState(0);
  const [markup, setMarkup] = useState(12);
  const [confirmed, setConfirmed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState('');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: .15 });
  const reduceMotion = useJourneyMotion();
  const total = Math.round(COST * (1 + markup / 100));
  const response = `Illustrative quotation — Chennai to Rotterdam\n1 × 40′ HC · Machine parts · 18,000 kg\nDraft quote: ${money(total)} USD\nBasis: port to port. Local charges excluded.\nCargo-ready date: ${confirmed ? 'confirmed in this example' : 'to be confirmed'}.\nSubject to schedule, capacity and final commercial review.`;

  useEffect(() => {
    if (!playing || !inView || reduceMotion) return;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      clearTimeout(timer);
      if (!document.hidden) timer = setTimeout(() => {
        if (step === STEPS.length - 1) setPlaying(false);
        else setStep(value => value + 1);
      }, 5500);
    };
    schedule();
    document.addEventListener('visibilitychange', schedule);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', schedule); };
  }, [playing, step, inView, reduceMotion]);

  function selectStep(index: number) { setStep(index); setPlaying(false); setCopied(''); }
  function reset() { setStep(0); setMarkup(12); setConfirmed(false); setPlaying(false); setCopied(''); }
  async function copyExample() {
    try { await navigator.clipboard.writeText(response); setCopied('Example copied.'); }
    catch { setCopied('Copy unavailable. You can select the draft text above.'); }
  }

  return (
    <section className="hp-product hp-section" id="quotematiq" aria-labelledby="hp-product-title" ref={ref}>
      <div className="mx-wrap">
        <Reveal className="hp-product-heading">
          <div><Eyebrow>Our first product</Eyebrow><h2 id="hp-product-title">Good context. <br /><span>A better starting point.</span></h2></div>
          <div className="hp-product-summary"><span className="hp-product-name"><MatiqMark size={23} /> QuoteMatiq</span><p>An AI-native pricing and quotation workspace, being built for freight forwarders and brokers.</p><Link className="hp-text-link" href="/quotematiq">Explore the product</Link></div>
        </Reveal>
        <div className="hp-product-layout">
          <div className="hp-product-controls">
            <div className="hp-step-list" role="tablist" aria-label="Quote walkthrough steps" aria-orientation="vertical">
              {STEPS.map((item, index) => {
                const Icon = item.icon;
                return <button type="button" role="tab" key={item.name} id={`hp-step-${index}`} aria-controls="hp-product-panel" aria-selected={step === index} tabIndex={step === index ? 0 : -1} onClick={() => selectStep(index)} onKeyDown={event => moveTab(event, index, STEPS.length, selectStep)}>
                  <span className="hp-step-icon"><Icon size={21} aria-hidden="true" /></span><span><strong>{item.name}</strong><span>{item.description}</span></span><span className="hp-step-number" aria-hidden="true">0{index + 1}</span>
                </button>;
              })}
            </div>
            <div className="hp-playback">
              {!reduceMotion && <button type="button" className="hp-play" onClick={() => { if (playing) setPlaying(false); else { if (step === 2) setStep(0); setPlaying(true); } }} aria-pressed={playing}>{playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}{playing ? 'Pause walkthrough' : 'Play walkthrough'}</button>}
              <button type="button" className="hp-reset" onClick={reset}><RotateCcw size={14} aria-hidden="true" /> Reset example</button>
            </div>
            <p className="hp-demo-note">Try the example. Figures and workflows are illustrative; current capabilities are discussed in a walkthrough.</p>
          </div>
          <div className="hp-app" id="hp-product-panel" role="tabpanel" aria-labelledby={`hp-step-${step}`} tabIndex={0}>
            <div className="hp-app-bar"><span><MatiqMark size={16} /> QuoteMatiq <span className="hp-app-bar-secondary">/ Pricing desk</span></span><span className="hp-tag">Interactive example</span></div>
            <div className="hp-app-shipment"><div><span className="hp-mini">ENQUIRY / MAA–RTM</span><h3>Chennai <span aria-hidden="true">—</span> Rotterdam</h3><p>1 × 40′ HC <span>·</span> Machine parts <span>·</span> 18,000 kg</p></div><Ship size={25} strokeWidth={1.3} aria-hidden="true" /></div>
            <div className="hp-app-content" key={step}>
              {step === 0 && <>
                <div className="hp-panel-heading"><h4>The work, in one place.</h4><span className="hp-mini">CONTEXT REVIEW</span></div>
                <div className="hp-context-list">
                  {[['Customer enquiry', 'Shipment details and packing list'], ['Ocean rate sheet', 'Port-to-port basis · local charges excluded'], ['Operations follow-up', 'Cargo-ready date needs confirmation']].map(([name, detail], index) => <div key={name}><span className={`hp-context-check${index === 2 && !confirmed ? ' pending' : ''}`}>{index === 2 && !confirmed ? '?' : <Check size={13} aria-hidden="true" />}</span><div><strong>{name}</strong><span>{detail}</span></div><span className="hp-mini">0{index + 1}</span></div>)}
                </div>
                <div className="hp-date-check"><div><strong>{confirmed ? 'Sample date confirmed' : 'One detail to clarify'}</strong><p>{confirmed ? 'This example is ready for the next review step.' : '“Next week” needs an exact cargo-ready date.'}</p></div><button type="button" onClick={() => setConfirmed(value => !value)} aria-pressed={confirmed}>{confirmed ? 'Undo' : 'Confirm in example'}</button></div>
              </>}
              {step === 1 && <>
                <div className="hp-panel-heading"><h4>Your commercial call.</h4><span className="hp-mini">SAMPLE CHARGES / USD</span></div>
                <dl className="hp-charge-list">{CHARGES.map(charge => <div key={charge.name}><dt>{charge.name}</dt><dd>{money(charge.value)}</dd></div>)}</dl>
                <div className="hp-markup"><label htmlFor="hp-markup">Explore your markup <output htmlFor="hp-markup">{markup}%</output></label><input id="hp-markup" type="range" min="0" max="30" step="1" value={markup} onChange={event => { setMarkup(Number(event.target.value)); setPlaying(false); }} aria-valuetext={`${markup} percent markup`} /><div><span>0%</span><span>30%</span></div></div>
                <div className="hp-quote-total"><div><span>Draft quote</span><small>Port to port · local charges excluded</small></div><strong>{money(total)}<small>USD</small></strong></div>
              </>}
              {step === 2 && <>
                <div className="hp-panel-heading"><h4>A draft. Your decision.</h4><span className="hp-mini">CUSTOMER RESPONSE</span></div>
                <div className="hp-response"><div><Mail size={15} aria-hidden="true" /><span>Re: Chennai to Rotterdam</span><span className="hp-tag">Draft</span></div><p>Hi Alex,</p><p>For your 1 × 40′ HC shipment from Chennai to Rotterdam, our indicative quotation is <strong>{money(total)} USD</strong>, on a port-to-port basis.</p><p>Local charges are excluded. {confirmed ? 'The cargo-ready date has been confirmed in this example.' : 'Please confirm the exact cargo-ready date so we can check the sailing.'}</p><p className="hp-response-terms">Subject to schedule, capacity and final commercial review.</p></div>
                <div className="hp-copy-row"><button type="button" onClick={copyExample}><Copy size={14} aria-hidden="true" />Copy example</button><span role="status">{copied || 'Nothing is sent from this demo.'}</span></div>
              </>}
            </div>
            <div className="hp-app-bottom"><span className="hp-mini">{step === 0 ? 'Understand the request' : step === 1 ? 'Apply your judgment' : 'Keep the final say'}</span>{step < 2 ? <button type="button" onClick={() => selectStep(step + 1)}>Next: {step === 0 ? 'shape the quote' : 'prepare the response'}</button> : <Link href="/demo">Discuss your workflow</Link>}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
