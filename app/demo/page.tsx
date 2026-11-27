import { DemoForm } from '@/components/DemoForm';
import { content, pageMetadata } from '@/lib/marketing';
export const metadata = pageMetadata('/demo');
export const dynamic = 'force-dynamic';
export default function Demo() { const enabled = process.env.DEMO_FORM_ENABLED === 'true' && process.env.MARKETING_PRIVACY_APPROVED === 'true' && Boolean(process.env.LEAD_WEBHOOK_URL); return <section className="container section demo-layout"><div><span className="eyebrow">QUOTEMATIQ DEMO</span><h1>{content.demo.title}</h1><p className="lead">{content.demo.body}</p><div className="demo-expect"><h3>A conversation around your pricing desk.</h3><p>Explore the product with our team, ask questions and discuss product fit.</p><a className="text-link" href="mailto:info@matiqlabs.com">info@matiqlabs.com</a></div></div><DemoForm enabled={enabled}/></section>; }
