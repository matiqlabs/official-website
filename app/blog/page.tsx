import Link from 'next/link';
import { Eyebrow, MxPage } from '@/components/site/MxPage';
import { blogPage, blogPosts, postDate } from '@/lib/blog';
import { pageMetadata } from '@/lib/marketing';

export const metadata = pageMetadata('/blog');

export default function Blog() {
    return (
        <MxPage>
            <section className="pg-hero" aria-labelledby="blog-title">
                <div className="mx-wrap pg-hero-in">
                    <Eyebrow>{blogPage.eyebrow}</Eyebrow>
                    <h1 id="blog-title">{blogPage.title}</h1>
                    <p className="pg-lead">{blogPage.lead}</p>
                </div>
            </section>

            <section className="pg-sec" aria-label="Posts">
                <div className="mx-wrap">
                    {blogPosts.length === 0
                        ? <div className="pg-card"><h2>{blogPage.emptyTitle}</h2><p>{blogPage.emptyBody}</p></div>
                        : <div className="pg-posts">
                            {blogPosts.map(post => (
                                <Link key={post.slug} href={`/blog/${post.slug}`} className="pg-card pg-post">
                                    <span className="pg-post-meta">
                                        <time dateTime={post.date}>{postDate(post.date)}</time>
                                        {post.tags.map(tag => <b key={tag}>{tag}</b>)}
                                    </span>
                                    <h2>{post.title}</h2>
                                    <p>{post.excerpt}</p>
                                    <span className="pg-li">{blogPage.readLabel} →</span>
                                </Link>
                            ))}
                        </div>}
                </div>
            </section>
        </MxPage>
    );
}
