'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { Check, FileSpreadsheet, Mail, MessageSquare, Paperclip, Ship, ShieldCheck } from 'lucide-react';
import { MatiqMark } from '@/components/Logo';
import './SignalSection.css';

const SOURCES = [
  { id: 'enquiry', label: 'The enquiry', file: 'customer-enquiry.eml', icon: Mail, caption: 'The shipment, understood.', detail: 'A route, a container and a cargo description. Pulled out of the conversation and into the work.' },
  { id: 'rates', label: 'The rate sheet', file: 'ocean-rates.xlsx', icon: FileSpreadsheet, caption: 'The right context, connected.', detail: 'Commercial terms stay attached to their source, so your team can see what a rate includes.' },
  { id: 'operations', label: 'The follow-up', file: 'operations-thread', icon: MessageSquare, caption: 'The unknowns, made visible.', detail: 'Missing details become clear questions to resolve before anyone commits to a quote.' },
] as const;

function SourceDocument({ source }: { source: number }) {
  if (source === 1) return (
    <div className="sig-sheet">
      <div className="sig-document-title"><FileSpreadsheet size={18} aria-hidden="true" /> Ocean freight · FCL</div>
      <p className="sig-document-meta">Contract extract / USD per container</p>
      <table>
        <caption className="sig-sr-only">Example ocean freight rate sheet</caption>
        <thead><tr><th scope="col">Lane</th><th scope="col">Equipment</th><th scope="col">Basis</th></tr></thead>
        <tbody>
          <tr className="sig-selected-row"><td>MAA – RTM</td><td>40′ HC</td><td>Port / port</td></tr>
          <tr><td>MAA – HAM</td><td>40′ HC</td><td>Port / port</td></tr>
          <tr><td>BOM – RTM</td><td>20′ GP</td><td>Port / port</td></tr>
        </tbody>
      </table>
      <div className="sig-sheet-note"><span>Terms</span>Origin and destination local charges excluded.</div>
      <div className="sig-attachment"><Paperclip size={14} aria-hidden="true" /> Source terms retained</div>
    </div>
  );
  if (source === 2) return (
    <div className="sig-conversation">
      <div className="sig-document-title"><MessageSquare size={18} aria-hidden="true" /> Operations desk</div>
      <p className="sig-document-meta">Re: Chennai to Rotterdam</p>
      <div className="sig-chat"><span>Customer · 09:42</span><p>One more thing — cargo will be ready <mark>next week</mark>. Can you check the next sailing?</p></div>
      <div className="sig-chat sig-chat-reply"><span>Operations · 09:46</span><p>We still need the <mark>exact cargo-ready date</mark> to confirm the schedule.</p></div>
      <div className="sig-attachment"><Paperclip size={14} aria-hidden="true" /> Linked to the original enquiry</div>
    </div>
  );
  return (
    <div className="sig-email">
      <div className="sig-email-sender"><span className="sig-avatar">AC</span><div><strong>Alex · Customer</strong><span>To: Pricing desk</span></div><time>09:41</time></div>
      <div className="sig-document-title">Rate request / Chennai to Rotterdam</div>
      <p>Hi team,</p>
      <p>Could you quote <mark>1 × 40′ HC</mark> from <mark>Chennai</mark> to <mark>Rotterdam</mark>?</p>
      <p>We’re moving <mark>machine parts, 18,000 kg</mark>. Please share the ocean freight and any additional charges.</p>
      <div className="sig-attachment"><Paperclip size={14} aria-hidden="true" /> packing-list.pdf <span>1 attachment</span></div>
    </div>
  );
}

export function SignalSection() {
  const [source, setSource] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const active = SOURCES[source];

  function navigateSources(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % SOURCES.length;
    else if (event.key === 'ArrowLeft') next = (index + SOURCES.length - 1) % SOURCES.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = SOURCES.length - 1;
    else return;
    event.preventDefault();
    setSource(next);
    buttons.current[next]?.focus();
  }

  return (
    <section className="sig" id="freight-context" aria-labelledby="sig-title">
      <div className="sig-grid" aria-hidden="true" />
      <div className="mx-wrap sig-inner">
        <div className="sig-eyebrow"><span className="sig-rule" /> Intelligence starts with understanding <span className="sig-eyebrow-end">Built around freight</span></div>
        <div className="sig-intro">
          <h2 id="sig-title">Before freight moves, <br />information has to <span>connect.</span></h2>
          <p>The enquiry is in your inbox. The rates are in a spreadsheet. The missing detail is in a follow-up. <br /><strong>Bring the whole shipment into view.</strong></p>
        </div>

        <div className="sig-workspace">
          <div className="sig-workspace-bar"><span><span className="sig-bracket">[</span> From scattered information to freight context <span className="sig-bracket">]</span></span><span className="sig-example">Illustrative workflow</span></div>
          <div className="sig-workspace-body">
            <div className="sig-input">
              <div className="sig-column-label"><span>Your everyday inputs</span><span>03 sources</span></div>
              <div className="sig-tabs" role="tablist" aria-label="Explore shipment source documents">
                {SOURCES.map((item, index) => {
                  const Icon = item.icon;
                  return <button key={item.id} type="button" role="tab" id={`sig-tab-${item.id}`} aria-controls="sig-source-panel" aria-selected={source === index} tabIndex={source === index ? 0 : -1} ref={el => { buttons.current[index] = el; }} onClick={() => setSource(index)} onKeyDown={event => navigateSources(event, index)}><Icon size={16} aria-hidden="true" /><span>{item.label}</span></button>;
                })}
              </div>
              <div className="sig-document" id="sig-source-panel" role="tabpanel" aria-labelledby={`sig-tab-${active.id}`} tabIndex={0}>
                <div className="sig-filebar"><span>{active.file}</span><span>Source / {String(source + 1).padStart(2, '0')}</span></div>
                <div key={active.id} className="sig-document-content"><SourceDocument source={source} /></div>
              </div>
              <span className="sig-input-hint">Select a source. See where it fits.</span>
            </div>

            <div className="sig-engine" aria-hidden="true">
              <svg className="sig-wires" viewBox="0 0 180 380" fill="none" preserveAspectRatio="none">
                <path d="M0 90H30Q42 90 42 102V178Q42 190 54 190H180M0 190H180M0 290H30Q42 290 42 278V202Q42 190 54 190" className="sig-wire-base" />
                <path key={source} d={source === 0 ? 'M0 90H30Q42 90 42 102V178Q42 190 54 190H180' : source === 1 ? 'M0 190H180' : 'M0 290H30Q42 290 42 278V202Q42 190 54 190H180'} className="sig-wire-active" pathLength="1" />
              </svg>
              <div className="sig-engine-core"><MatiqMark size={36} /></div>
              <span className="sig-engine-label">Read <br />Connect <br />Understand</span>
            </div>

            <div className="sig-output">
              <div className="sig-column-label"><span>One connected brief</span><Ship size={17} aria-hidden="true" /></div>
              <div className="sig-brief">
                <div className="sig-brief-heading"><span>Shipment context</span><span className="sig-review-label">For team review</span></div>
                <div className={`sig-route${source === 0 ? ' is-highlighted' : ''}`}>
                  <div><span>INMAA</span><strong>Chennai</strong></div>
                  <div className="sig-route-line" aria-hidden="true"><span /><Ship size={21} /><span /></div>
                  <div><span>NLRTM</span><strong>Rotterdam</strong></div>
                </div>
                <dl className="sig-facts">
                  <div className={source === 0 ? 'is-highlighted' : ''}><dt>Equipment</dt><dd>1 × 40′ high cube</dd></div>
                  <div className={source === 0 ? 'is-highlighted' : ''}><dt>Cargo</dt><dd>Machine parts · 18,000 kg</dd></div>
                  <div className={source === 1 ? 'is-highlighted' : ''}><dt>Rate basis</dt><dd>Port to port <span>Local charges excluded</span></dd></div>
                </dl>
                <div className={`sig-question${source === 2 ? ' is-highlighted' : ''}`}><span className="sig-question-icon" aria-hidden="true">?</span><div><strong>Cargo-ready date</strong><span>“Next week” needs an exact date.</span></div><span className="sig-open-label">Open</span></div>
                <div className="sig-brief-footer"><Check size={14} aria-hidden="true" /> Context linked to all three sources</div>
              </div>
            </div>
          </div>
          <div className="sig-explanation" aria-live="polite" aria-atomic="true"><span className="sig-explanation-index" aria-hidden="true">{String(source + 1).padStart(2, '0')} / 03</span><strong>{active.caption}</strong><p>{active.detail}</p></div>
        </div>

        <div className="sig-bottom"><div><ShieldCheck size={20} aria-hidden="true" /><p>Connected context.<br className="sig-mobile-break" /> <strong>Human judgment, always.</strong></p></div><a href="#quotematiq">Meet the agent built for this work <span className="sig-link-line" aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
