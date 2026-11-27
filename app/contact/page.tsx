import Link from 'next/link';
import { content, pageMetadata } from '@/lib/marketing';
export const metadata = pageMetadata('/contact');
export default function Contact() { return <section className="container page-hero contact-page"><span className="eyebrow">CONTACT MATIQ LABS</span><h1>{content.contact.title}</h1><p className="lead">{content.contact.body}</p><a className="contact-email" href="mailto:info@matiqlabs.com">info@matiqlabs.com</a><p>Chennai, India</p><div className="contact-demo"><h2>Take a closer look at QuoteMatiq.</h2><Link className="button" href="/demo">Request a QuoteMatiq demo</Link></div></section>; }
