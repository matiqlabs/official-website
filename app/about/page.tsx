import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Eyebrow, MxPage } from '@/components/site/MxPage';
import { content as c, pageMetadata, pageSchema } from '@/lib/marketing';
import { founders, foundersIntro } from '@/lib/team';

export const metadata = pageMetadata('/about');

export default function About() {
    return (
        <MxPage>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageSchema('AboutPage', '/about') }} />
            <section className="pg-hero" aria-labelledby="about-title">
                <div className="mx-wrap pg-hero-in">
                    <Eyebrow>Company</Eyebrow>
                    <h1 id="about-title">{c.company.h1_lead} <span>{c.company.h1_accent}</span></h1>
                    <p className="pg-lead">{c.company.intro}</p>
                    <ul className="pg-facts" aria-label="Company facts">
                        <li>Chennai, India</li>
                        <li>Founded May 2026</li>
                        <li>Vertical AI · B2B software</li>
                        <li>Building for a global market</li>
                    </ul>
                </div>
            </section>

            <section className="pg-sec" aria-labelledby="beliefs-title">
                <div className="mx-wrap">
                    <Eyebrow>What we believe</Eyebrow>
                    <h2 id="beliefs-title" className="pg-h2">Why freight, <span>and why now.</span></h2>
                    <div className="pg-principles">
                        {c.company.beliefs.map(([title, body], i) => (
                            <div key={title} className="pg-principle">
                                <b>0{i + 1}</b>
                                <h3>{title}</h3>
                                <p>{body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pg-sec" aria-labelledby="vision-title">
                <div className="mx-wrap pg-split">
                    <div>
                        <Eyebrow>Where we’re going</Eyebrow>
                        <h2 id="vision-title" className="pg-h2">One system for the whole freight business.</h2>
                    </div>
                    <div className="pg-body">
                        {c.company.vision.map(p => <p key={p}>{p}</p>)}
                        <p>{c.company.first_product}</p>
                        <Link className="pg-link" href="/quotematiq">See QuoteMatiq <ArrowUpRight size={15} aria-hidden="true" /></Link>
                    </div>
                </div>
            </section>

            <section className="pg-sec" aria-labelledby="founders-title">
                <div className="mx-wrap">
                    <Eyebrow>The people behind it</Eyebrow>
                    <h2 id="founders-title" className="pg-h2">Meet the founders. <span>Two engineers, building it ourselves.</span></h2>
                    <p className="pg-founders-intro">{foundersIntro}</p>
                    <div className="pg-founders">
                        {founders.map(f => (
                            <article key={f.name} className="pg-founder">
                                <div className="pg-founder-photo">
                                    <Image src={f.photo} alt={f.photoAlt} fill sizes="(max-width: 960px) 100vw, 600px" style={{ filter: f.tone }} />
                                </div>
                                <div className="pg-founder-body">
                                    <div className="pg-founder-head">
                                        <h3>{f.name}</h3>
                                        <span className="pg-role">{f.role}</span>
                                    </div>
                                    <span className="pg-focus">{f.focus}</span>
                                    <p className="pg-bio">{f.bio}</p>
                                    {f.linkedin && <a className="pg-li" href={f.linkedin} target="_blank" rel="noopener noreferrer">{f.name} on LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pg-sec" aria-labelledby="principles-title">
                <div className="mx-wrap">
                    <Eyebrow>How we build</Eyebrow>
                    <h2 id="principles-title" className="pg-h2">Three rules we work by.</h2>
                    <div className="pg-principles">
                        {c.philosophy.map(([title, body], i) => (
                            <div key={title} className="pg-principle">
                                <b>0{i + 1}</b>
                                <h3>{title}</h3>
                                <p>{body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pg-cta" aria-labelledby="about-cta-title">
                <div className="mx-wrap">
                    <Eyebrow>Build it with us</Eyebrow>
                    <h2 id="about-cta-title">Freight’s next chapter is being written now. <em>Let’s talk.</em></h2>
                    <div className="pg-actions">
                        <Link href="/contact" className="pg-btn">Contact the founders <ArrowUpRight size={17} aria-hidden="true" /></Link>
                        <a href="https://www.linkedin.com/company/matiqlabs/" className="pg-ghost" target="_blank" rel="noopener noreferrer">Follow Matiq Labs on LinkedIn</a>
                    </div>
                </div>
            </section>
        </MxPage>
    );
}
