import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { ContactForm } from '@/components/site/ContactForm';
import { Eyebrow, MxPage } from '@/components/site/MxPage';
import { contactFormEnabled } from '@/lib/contact';
import { content, pageMetadata, pageSchema, site } from '@/lib/marketing';
import { founders } from '@/lib/team';

export const metadata = pageMetadata('/contact');

const mail = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
const ROUTES: [string, string][] = [
    ['Product demos', 'Product demo'],
    ['Partnerships & integrations', 'Partnership'],
    ['Careers', 'Careers'],
    ['Press & investors', 'Press / investors'],
];

export default function Contact() {
    return (
        <MxPage>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageSchema('ContactPage', '/contact') }} />
            <section className="pg-hero" aria-labelledby="contact-title">
                <div className="mx-wrap pg-hero-in">
                    <Eyebrow>Contact</Eyebrow>
                    <h1 id="contact-title">{content.contact.title}</h1>
                    <p className="pg-lead">{content.contact.body}</p>
                </div>
            </section>

            <section className="pg-sec" aria-label="Get in touch">
                <div className="mx-wrap pg-contact">
                    <div className="pg-card">
                        <ContactForm enabled={contactFormEnabled()} />
                    </div>

                    <aside className="pg-aside" aria-label="Other ways to reach us">
                        <div className="pg-card">
                            <h2>Email us directly</h2>
                            <a className="pg-big-mail" href={`mailto:${site.email}`}>{site.email}</a>
                            <ul className="pg-meta">
                                <li><b>Reply</b>Within one business day</li>
                                <li><b>Based in</b>Chennai, India</li>
                                <li><b>Time zone</b>IST (UTC+5:30)</li>
                                <li><b>Serving</b>Freight teams worldwide</li>
                            </ul>
                        </div>

                        <div className="pg-card">
                            <h2>Talk to a founder</h2>
                            <div className="pg-people">
                                {founders.map(f => (
                                    <div key={f.name} className="pg-person">
                                        <div className="pg-person-img"><Image src={f.photo} alt="" fill sizes="120px" style={{ objectPosition: f.avatar.position, transformOrigin: f.avatar.origin, transform: `scale(${f.avatar.scale})` }} /></div>
                                        <div>
                                            <strong>{f.name}</strong>
                                            <span>{f.role} · {f.focus}</span>
                                            {f.linkedin && <a href={f.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="pg-card">
                            <h2>Find the right conversation</h2>
                            <ul className="pg-routes">
                                {ROUTES.map(([label, subject]) => <li key={label}><span>{label}</span><a href={mail(subject)}>Email ↗</a></li>)}
                            </ul>
                        </div>
                    </aside>
                </div>
            </section>

            <section className="pg-cta" aria-labelledby="contact-cta-title">
                <div className="mx-wrap">
                    <Eyebrow>Follow along</Eyebrow>
                    <h2 id="contact-cta-title">We share what we learn <em>as we build.</em></h2>
                    <div className="pg-actions">
                        <a href="https://www.linkedin.com/company/matiqlabs/" className="pg-btn" target="_blank" rel="noopener noreferrer">Follow on LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a>
                        <Link href="/about" className="pg-ghost">Read our vision</Link>
                    </div>
                </div>
            </section>
        </MxPage>
    );
}
