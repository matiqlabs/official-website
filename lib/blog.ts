import blog from '@/content/blog.json';

export type BlogPost = {
    slug: string;
    title: string;
    /** ISO date (YYYY-MM-DD). Posts are shown newest first. */
    date: string;
    tags: string[];
    excerpt: string;
    /** Each string is one paragraph of the article. */
    body: string[];
};

export const blogPage = blog.page;

/** Newest first. */
export const blogPosts = (blog.posts as BlogPost[]).slice().sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => blogPosts.find(p => p.slug === slug);

export const postDate = (date: string) => new Date(date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
