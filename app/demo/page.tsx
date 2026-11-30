import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { DemoForm } from '@/components/site/DemoForm';
import { Eyebrow, MxPage } from '@/components/site/MxPage';
import { contactFormEnabled } from '@/lib/contact';
import { content, pageMetadata } from '@/lib/marketing';
import { founders } from '@/lib/team';

export const metadata = pageMetadata('/demo');

const CALENDLY = 'https://calendly.com/matiqlabs/discovery-call';
const { demo } = content;

export default function Demo() {
    return (
        <MxPage>
            <section className="pg-hero pg-hero-tight" aria-labelledby="demo-title">
                <div className="mx-wrap pg-hero-in">
                    <Eyebrow>QuoteMatiq demo</Eyebrow>
                    <h1 id="demo-title">{demo.title_lead} <span>{demo.title_accent}</span></h1>
                    <p className="pg-lead">{demo.body}</p>
                </div>
            </section>

            <section className="pg-sec pg-sec-flush" aria-label="Request a demo">
                <div className="mx-wrap pg-contact">
                    <div className="pg-card">
                        <DemoForm enabled={contactFormEnabled()} />
                    </div>

                    <aside className="pg-aside" aria-label="About the demo">
                        <div className="pg-card">
                            <h2>What happens next</h2>
                            <ol className="pg-steps">
                                {demo.steps.map(([title, body]) => <li key={title}><strong>{title}</strong><span>{body}</span></li>)}
                            </ol>
                        </div>

                        <div className="pg-card">
                            <h2>What we’ll cover</h2>
                            <ul className="pg-checks">
                                {demo.covers.map(item => <li key={item}>{item}</li>)}
                            </ul>
                        </div>

                        <div className="pg-card">
                            <h2>Who you’ll meet</h2>
                            <div className="pg-people">
                                {founders.map(f => (
                                    <div key={f.name} className="pg-person">
                                        <div className="pg-person-img"><Image src={f.photo} alt="" fill sizes="120px" style={{ objectPosition: f.avatar.position, transformOrigin: f.avatar.origin, transform: `scale(${f.avatar.scale})` }} /></div>
                                        <div><strong>{f.name}</strong><span>{f.role} · {f.focus}</span></div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <a className="pg-card pg-book" href={CALENDLY} target="_blank" rel="noopener noreferrer">
                            <span><strong>Rather pick a time yourself?</strong>Book a slot straight into our calendar.</span>
                            <ArrowUpRight size={20} aria-hidden="true" />
                        </a>
                    </aside>
                </div>
            </section>
        </MxPage>
    );
}
