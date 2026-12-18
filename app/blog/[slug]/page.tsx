import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Eyebrow, MxPage } from '@/components/site/MxPage';
import { blogPage, blogPosts, getPost, postDate } from '@/lib/blog';
import { site } from '@/lib/marketing';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return blogPosts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) return {};
    return {
        title: `${post.title} | ${site.name}`,
        description: post.excerpt,
        alternates: { canonical: `/blog/${post.slug}` },
    };
}

export default async function BlogPost({ params }: Props) {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) notFound();
    return (
        <MxPage>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, datePublished: post.date, description: post.excerpt, author: { '@type': 'Organization', name: site.name, url: site.url }, mainEntityOfPage: `${site.url}/blog/${post.slug}` }).replace(/</g, '\\u003c') }} />
            <article>
                <section className="pg-hero pg-hero-tight" aria-labelledby="post-title">
                    <div className="mx-wrap pg-hero-in">
                        <Eyebrow>{post.tags[0] ?? 'Blog'}</Eyebrow>
                        <h1 id="post-title">{post.title}</h1>
                        <p className="pg-post-byline">
                            <time dateTime={post.date}>{postDate(post.date)}</time>
                            <span aria-hidden="true">·</span>
                            {blogPage.writtenBy}
                        </p>
                    </div>
                </section>

                <section className="pg-sec pg-sec-flush" aria-label="Article">
                    <div className="mx-wrap pg-legal pg-body">
                        {post.body.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                    </div>
                </section>
            </article>

            <section className="pg-sec" aria-label="More posts">
                <div className="mx-wrap">
                    <Link className="pg-link" href="/blog">{blogPage.backLabel} →</Link>
                </div>
            </section>
        </MxPage>
    );
}
