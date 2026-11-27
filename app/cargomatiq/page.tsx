import Link from 'next/link';
export const metadata = { title: 'Archived product — Matiq Labs', alternates: { canonical: '/cargomatiq' }, robots: { index: false, follow: false } };
export default function Archive() { return <section className="container page-hero"><span className="eyebrow">ARCHIVED PRODUCT</span><h1>CargoMatiq is paused.</h1><p>This product is no longer part of our active portfolio.</p><Link className="text-link" href="/contact">Contact Matiq Labs</Link></section>; }
