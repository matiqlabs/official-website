import Link from 'next/link';
import { blogPosts } from '@/lib/blog-posts';
export const metadata = { title: 'Article archive — Matiq Labs', description: 'Archived articles from earlier work at Matiq Labs.', alternates: { canonical: '/blog' }, robots: { index: false, follow: false } };
export default function Blog() { return <section className="container page-hero"><span className="eyebrow">ARTICLE ARCHIVE</span><h1>Earlier perspectives.</h1><p className="lead">These articles reflect earlier work at Matiq Labs.</p><div className="archive-list">{blogPosts.map(post => <article key={post.slug}><h2><Link className="text-link" href={'/blog/' + post.slug}>{post.title}</Link></h2><p>{post.excerpt}</p></article>)}</div></section>; }
