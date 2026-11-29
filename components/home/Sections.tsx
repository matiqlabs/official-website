'use client';

import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Calculator, Check, FileSpreadsheet, FileText, Inbox, Link2, Lock, MessageCircle, Pause, Phone, Plane, Play, Plus, Receipt, Send, ShieldCheck, Ship, Truck, UserCheck, Users, Workflow } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MatiqMark } from '@/components/Logo';
import { useJourneyMotion } from './HomeJourney';
import { Eyebrow, Reveal, Spot } from './JourneyUI';

const ease = [0.2, 0.8, 0.2, 1] as const;

/* ---------- 01 Problem: live race ---------- */
const TODAY = [
  { icon: Inbox, step: 'Read the enquiry', tool: 'Inbox', min: 8 },
  { icon: FileSpreadsheet, step: 'Find the right rate', tool: 'Spreadsheets', min: 35 },
  { icon: Calculator, step: 'Add surcharges & local charges', tool: 'Calculator', min: 25 },
  { icon: MessageCircle, step: 'Chase missing details', tool: 'WhatsApp', min: 70 },
  { icon: Phone, step: 'Confirm with carrier', tool: 'Phone', min: 40 },
  { icon: Send, step: 'Write the quote', tool: 'Email', min: 15 },
];
const WITH = [
  { step: 'Enquiry read & structured', min: 1 },
  { step: 'Rates and charges assembled', min: 2 },
  { step: 'Gaps flagged, draft ready', min: 1 },
];
const PAINS = [
  ['Slow replies lose business', 'The first credible quote often wins the shipment.'],
  ['Missed charges cost margin', 'One forgotten surcharge can erase the profit on a load.'],
  ['Know-how walks out the door', 'Pricing logic lives in people’s heads, not systems.'],
];
const TICKS = 16; // today finishes at tick 12, then holds
const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m` : `${m}m`);
function Clock({ value }: { value: number }) {
  const ref = useRef<HTMLElement>(null);
  const prev = useRef(0);
  useEffect(() => {
    const c = animate(prev.current, value, { duration: 0.8, ease: 'easeOut', onUpdate: v => { if (ref.current) ref.current.textContent = fmt(Math.round(v)); } });
    prev.current = value;
    return () => c.stop();
  }, [value]);
  return <strong ref={ref}>{fmt(0)}</strong>;
}
export function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduceMotion = useJourneyMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduceMotion) { setTick(12); return; }
    if (!inView) return;
    const id = setInterval(() => setTick(t => (t + 1) % TICKS), 850);
    return () => clearInterval(id);
  }, [inView, reduceMotion]);
  const todayDone = Math.min(6, Math.floor(tick / 2));
  const withDone = Math.min(3, tick);
  const todayMin = TODAY.slice(0, todayDone).reduce((a, x) => a + x.min, 0);
  const withMin = WITH.slice(0, withDone).reduce((a, x) => a + x.min, 0);
  return (
    <section className="hp-pb hp-section" id="problem" aria-labelledby="hp-pb-title">
      <div className="mx-wrap">
        <Reveal className="hp-head hp-head-split">
          <div><Eyebrow>The problem</Eyebrow><h2 id="hp-pb-title">Every freight quote is<br /><span>built by hand.</span></h2></div>
          <p>Forwarders win on speed and accuracy. Yet quoting still means stitching together inboxes, spreadsheets and chats, one enquiry at a time.</p>
        </Reveal>
        <div className="hp-pb-compare" ref={ref}>
          <div className="hp-pb-card">
            <div className="hp-pb-card-head"><span className="hp-mono"><i className="hp-rec" /> Today · manual</span><span className="hp-mono">{todayDone}/6 steps</span></div>
            <ul>{TODAY.map(({ icon: Icon, step, tool }, i) => {
              const state = i < todayDone ? 'done' : i === todayDone && tick < 12 ? 'active' : 'idle';
              return <li key={step} className={`is-${state}`}><span className="hp-pb-ic">{state === 'done' ? <Check size={14} aria-hidden="true" /> : <Icon size={15} aria-hidden="true" />}</span><span>{step}</span><em>{state === 'active' ? <span className="hp-typing"><i /><i /><i /></span> : tool}</em><span className="hp-bar"><i style={{ transform: `scaleX(${state === 'done' ? 1 : state === 'active' ? 0.55 : 0})` }} /></span></li>;
            })}</ul>
            <div className="hp-pb-total"><span>Time to quote</span><Clock value={todayMin} /></div>
          </div>
          <div className="hp-pb-card is-matiq">
            <div className="hp-pb-card-head"><span className="hp-mono"><MatiqMark size={14} /> With QuoteMatiq</span><span className="hp-mono">{withDone}/3 steps</span></div>
            <ul>{WITH.map(({ step }, i) => {
              const state = i < withDone ? 'done' : i === withDone ? 'active' : 'idle';
              return <li key={step} className={`is-${state}`}><span className="hp-pb-ic">{state === 'done' ? <Check size={14} aria-hidden="true" /> : <Workflow size={15} aria-hidden="true" />}</span><span>{step}</span><em>{state === 'active' ? <span className="hp-typing"><i /><i /><i /></span> : 'Agent'}</em><span className="hp-bar"><i className="hot" style={{ transform: `scaleX(${state === 'done' ? 1 : state === 'active' ? 0.55 : 0})` }} /></span></li>;
            })}</ul>
            <div className={`hp-pb-review${withDone === 3 ? ' is-ready' : ''}`}><UserCheck size={18} aria-hidden="true" /><div><strong>{withDone === 3 ? 'Draft ready. Your team reviews and sends.' : 'Preparing draft…'}</strong><span>Margin and final call stay with you.</span></div></div>
            <div className="hp-pb-total"><span>Time to quote</span><Clock value={withMin} /></div>
          </div>
        </div>
        <div className="hp-pains">{PAINS.map(([t, d], i) => <Reveal key={t} delay={i * 0.08}><span className="hp-mono">0{i + 1}</span><strong>{t}</strong><p>{d}</p></Reveal>)}</div>
        <p className="hp-note">Live simulation of a typical manual quoting workflow. Timings are illustrative.</p>
      </div>
    </section>
  );
}

/* ---------- Who it's for ---------- */
const SEGMENTS = [
  { icon: Ship, t: 'Freight forwarders', d: 'Quote ocean, air and road enquiries faster, with every charge accounted for.' },
  { icon: FileSpreadsheet, t: 'NVOCCs', d: 'Turn contract and spot rates into consistent, on-margin customer quotes.' },
  { icon: Truck, t: 'Freight brokers', d: 'Respond to load enquiries before the business goes elsewhere.' },
  { icon: Users, t: 'Pricing & sales teams', d: 'One shared workspace instead of five tabs and a notebook.' },
];
export function Audience() {
  return (
    <section className="hp-au hp-section" aria-labelledby="hp-au-title">
      <div className="mx-wrap">
        <Reveal className="hp-head hp-head-split">
          <div><Eyebrow>Who it’s for</Eyebrow><h2 id="hp-au-title">Built for the teams<br /><span>that price freight.</span></h2></div>
          <p>If your business lives on enquiries and quotations, QuoteMatiq is built for your desk.</p>
        </Reveal>
        <div className="hp-au-grid">
          {SEGMENTS.map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 0.07}><Spot className="hp-au-card">
              <span className="hp-au-icon"><Icon size={22} strokeWidth={1.5} aria-hidden="true" /></span>
              <h3>{t}</h3><p>{d}</p>
              <span className="hp-mono hp-au-n">0{i + 1}</span>
            </Spot></Reveal>
          ))}
        </div>
        <div className="hp-modes" aria-label="Modes supported">
          <span className="hp-mono">Across modes</span>
          <span><Ship size={15} aria-hidden="true" /> Ocean · FCL / LCL</span>
          <span><Plane size={15} aria-hidden="true" /> Air</span>
          <span><Truck size={15} aria-hidden="true" /> Road · FTL / LTL</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Why now ---------- */
const DRIVERS = [
  ['The work is unstructured', 'Freight still runs on email, PDFs and spreadsheets. Traditional software never reached it.'],
  ['AI can finally read it', 'Modern models understand messy freight documents well enough to act on them, reliably.'],
  ['Margins demand it', 'Volatile rates and thin margins reward the teams that quote fastest and most accurately.'],
];
export function WhyNow() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 50%'] });
  const fill = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <section className="hp-wn hp-section" aria-labelledby="hp-wn-title">
      <div className="hp-grid-bg" aria-hidden="true" />
      <div className="mx-wrap hp-wn-grid">
        <Reveal className="hp-wn-lead">
          <Eyebrow>Why now</Eyebrow>
          <h2 id="hp-wn-title">A trillion-dollar industry<br /><span>still runs on inboxes.</span></h2>
          <p>Global trade depends on freight. Its most important decisions are still made in email threads. That gap is the opportunity.</p>
        </Reveal>
        <ol className="hp-wn-list" ref={listRef}>
          <motion.i className="hp-wn-progress" style={{ height: fill }} aria-hidden="true" />
          {DRIVERS.map(([t, d], i) => (
            <motion.li key={t} initial="off" whileInView="on" viewport={{ amount: 0.9, margin: '0px 0px -15% 0px' }} variants={{ off: { opacity: 0.35 }, on: { opacity: 1 } }} transition={{ duration: 0.5 }}>
              <motion.span className="hp-wn-n" variants={{ off: { color: 'rgba(255,90,31,0)' }, on: { color: 'rgba(255,90,31,1)' } }} transition={{ duration: 0.6 }}>0{i + 1}</motion.span>
              <div><strong>{t}</strong><p>{d}</p></div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Platform ---------- */
const AGENTS = [
  { icon: Calculator, t: 'QuoteMatiq', d: 'Pricing & quotation', live: true },
  { icon: Workflow, t: 'Booking agent', d: 'Enquiry to confirmed booking' },
  { icon: FileText, t: 'Document agent', d: 'B/L, invoices, customs docs' },
  { icon: Receipt, t: 'Audit agent', d: 'Carrier invoice reconciliation' },
];
const STATUS = ['Reading enquiry', 'Matching lane rates', 'Adding surcharges', 'Flagging cargo-ready date', 'Draft ready for review'];
function LiveStatus() {
  const reduceMotion = useJourneyMotion();
  const [i, setI] = useState(0);
  useEffect(() => { if (reduceMotion) return; const id = setInterval(() => setI(v => (v + 1) % STATUS.length), 1800); return () => clearInterval(id); }, [reduceMotion]);
  return <span className="hp-pf-status" aria-hidden="true"><i className={i === STATUS.length - 1 ? 'ok' : ''} /><motion.b key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>{STATUS[i]}</motion.b></span>;
}
const Pipe = () => <div className="hp-pf-pipe" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6, 7].map(k => <i key={k} style={{ animationDelay: `${(k * 0.37) % 1.6}s` }} />)}</div>;
export function Platform() {
  return (
    <section className="hp-pf hp-section" aria-labelledby="hp-pf-title">
      <div className="mx-wrap">
        <Reveal className="hp-head hp-head-split">
          <div><Eyebrow>The platform</Eyebrow><h2 id="hp-pf-title">One product today.<br /><span>A platform by design.</span></h2></div>
          <p>QuoteMatiq is the first agent on a shared freight foundation. Every new workflow reuses the same data and reasoning, so each product ships faster than the last.</p>
        </Reveal>
        <div className="hp-pf-stack">
          <div className="hp-pf-row">
            <span className="hp-pf-label hp-mono">Agents</span>
            <div className="hp-pf-agents">
              {AGENTS.map(({ icon: Icon, t, d, live }, i) => (
                <motion.div key={t} className={`hp-pf-agent${live ? ' is-live' : ''}`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ delay: i * 0.08, duration: 0.6, ease }}>
                  <Icon size={18} aria-hidden="true" /><strong>{t}</strong><span>{d}</span>
                  {live ? <LiveStatus /> : null}
                  <em className="hp-mono">{live ? 'Building now' : 'Roadmap'}</em>
                </motion.div>
              ))}
            </div>
          </div>
          <Pipe />
          <div className="hp-pf-row"><span className="hp-pf-label hp-mono">Reasoning</span><div className="hp-pf-layer is-mid"><strong>Freight reasoning engine</strong><span>Lanes · equipment · Incoterms · charges · commercial rules</span></div></div>
          <Pipe />
          <div className="hp-pf-row"><span className="hp-pf-label hp-mono">Data</span><div className="hp-pf-layer"><strong>Freight data layer</strong><span>Enquiries · rate sheets · schedules · documents · history</span></div></div>
        </div>
        <div className="hp-trust">
          {[[UserCheck, 'Human approval on every quote'], [Link2, 'Every figure traced to its source'], [Lock, 'Your commercial data stays yours'], [ShieldCheck, 'Built with freight operators']].map(([Icon, t]) => {
            const I = Icon as typeof Lock;
            return <span key={t as string}><I size={17} aria-hidden="true" />{t as string}</span>;
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
const FAQ = [
  ['Does it replace my pricing team?', 'No. It prepares the context and the draft. Your team keeps control of rates, margins and what goes to the customer.'],
  ['Do we need to change our systems?', 'No. QuoteMatiq starts from what you already use: emails, rate sheets and follow-ups.'],
  ['How is our data handled?', 'Your rates and customer information are treated as confidential and used only to deliver the service.'],
  ['How do we get started?', 'Book a walkthrough. We map your current quoting flow and show where QuoteMatiq fits.'],
];
export function Questions() {
  return (
    <section className="hp-faq hp-section" aria-labelledby="hp-faq-title">
      <div className="mx-wrap hp-faq-grid">
        <Reveal className="hp-head">
          <Eyebrow>Questions</Eyebrow>
          <h2 id="hp-faq-title">Straight answers.</h2>
          <p>Anything else? <a className="hp-text-link" href="mailto:info@matiqlabs.com">info@matiqlabs.com</a></p>
        </Reveal>
        <div className="hp-faq-list">
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary><span className="hp-mono">0{i + 1}</span>{q}<Plus size={18} aria-hidden="true" /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing: two paths ---------- */
export function Closing({ paused, onToggleMotion }: { paused: boolean; onToggleMotion: () => void }) {
  return (
    <section className="hp-cl" id="contact" aria-labelledby="hp-cl-title">
      <div className="hp-grid-bg" aria-hidden="true" />
      <div className="mx-wrap">
        <Reveal className="hp-cl-head">
          <Eyebrow>Work with us</Eyebrow>
          <h2 id="hp-cl-title">Let’s build the future<br /><span>of freight, together.</span></h2>
        </Reveal>
        <div className="hp-cl-paths">
          <Reveal><Spot className="hp-cl-path is-primary">
            <span className="hp-mono">For freight teams</span>
            <h3>Become a design partner.</h3>
            <ul><li>Early access to QuoteMatiq</li><li>Shape the roadmap around your desk</li><li>Hands-on onboarding from the founders</li></ul>
            <Link href="/demo" className="hr-btn">Request a demo<span aria-hidden="true">→</span></Link>
          </Spot></Reveal>
          <Reveal delay={0.1}><Spot className="hp-cl-path">
            <span className="hp-mono">For investors</span>
            <h3>Back the intelligence layer for freight.</h3>
            <ul><li>Vertical AI for a trillion-dollar industry</li><li>Platform foundation, first product in market</li><li>Founded in Chennai, built for global trade</li></ul>
            <a href="mailto:info@matiqlabs.com?subject=Investor%20enquiry" className="hp-cl-ghost">Talk to the founders <ArrowUpRight size={16} aria-hidden="true" /></a>
          </Spot></Reveal>
        </div>
      </div>
      <div className="hp-cl-road" aria-hidden="true"><div className="hp-cl-lane" /><span className="hp-cl-box" /><span className="hp-cl-box b2" /><span className="hp-cl-box b3" /></div>
      <footer className="mx-wrap hp-foot">
        <div className="hp-foot-brand"><MatiqMark size={22} /><span>Matiq Labs</span><small className="hp-mono">The intelligence layer freight runs on.</small></div>
        <nav aria-label="Footer" className="hp-foot-nav">
          <div><span className="hp-mono">Product</span><Link href="/quotematiq">QuoteMatiq</Link><Link href="/demo">Request a demo</Link></div>
          <div><span className="hp-mono">Company</span><Link href="/about">About</Link><Link href="/blog">Blog</Link><Link href="/contact">Contact</Link></div>
          <div><span className="hp-mono">Legal</span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </nav>
        <div className="hp-foot-bar">
          <span className="hp-mono">© {new Date().getFullYear()} Matiq Labs · 13.08° N · 80.29° E · Chennai</span>
          <button type="button" className="hp-motion" onClick={onToggleMotion} aria-pressed={paused}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{paused ? 'Resume motion' : 'Pause motion'}</button>
        </div>
      </footer>
    </section>
  );
}
