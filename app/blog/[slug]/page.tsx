import { notFound } from 'next/navigation';
import Link from 'next/link';
import { blogPosts } from '@/lib/blog-posts';
export function generateStaticParams() { return blogPosts.map(post => ({ slug: post.slug })); }
export async function generateMetadata({ params }: {
    params: Promise<{
        slug: string;
    }>;
}) { const { slug } = await params; const post = blogPosts.find(p => p.slug === slug); return { title: post ? post.title + ' — Matiq Labs archive' : 'Article not found', alternates: { canonical: '/blog/' + slug }, robots: { index: false, follow: false } }; }
export default async function Article({ params }: {
    params: Promise<{
        slug: string;
    }>;
}) { const { slug } = await params; const post = blogPosts.find(p => p.slug === slug); if (!post)
    notFound(); return <article className="container page-hero legal"><span className="eyebrow">ARCHIVED ARTICLE · {post.date}</span><h1>{post.title}</h1><p className="lead">{post.excerpt}</p><div className="article-body">{post.content.map((block, i) => { switch (block.type) {
    case 'h2': return <h2 key={i}>{block.text}</h2>;
    case 'p': return <p key={i}>{block.text}</p>;
    case 'list': return <ul key={i}>{block.items.map(item => <li key={item}>{item}</li>)}</ul>;
    case 'quote': return <blockquote key={i}>{block.text}</blockquote>;
} })}</div><Link className="text-link" href="/blog">Back to article archive</Link></article>; }
