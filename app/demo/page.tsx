import { DemoForm } from '@/components/DemoForm';
import { contactFormEnabled } from '@/lib/contact';
import { content, pageMetadata } from '@/lib/marketing';
export const metadata = pageMetadata('/demo');
export const dynamic = 'force-dynamic';
export default function Demo() { const enabled = contactFormEnabled(); return <section className="container section demo-layout"><div><span className="eyebrow">QUOTEMATIQ DEMO</span><h1>{content.demo.title}</h1><p className="lead">{content.demo.body}</p><div className="demo-expect"><h3>A conversation around your pricing desk.</h3><p>Walk through it with a founder, ask anything and see whether it fits how your team works.</p><a className="text-link" href="mailto:info@matiqlabs.com">info@matiqlabs.com</a></div></div><DemoForm enabled={enabled}/></section>; }
