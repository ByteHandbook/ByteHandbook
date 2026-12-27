import type { MetadataRoute } from 'next';
import { posts } from '@/content/posts';
import { absoluteUrl, imageUrl } from '@/content/site';
import { authors, authorPath, topics, topicPath } from '@/content/taxonomy';

export const dynamic = 'force-static';

const newest = (list: typeof posts) => list.map((post) => post.updated ?? post.date).sort().at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/'), lastModified: newest(posts), changeFrequency: 'daily', priority: 1 },
    { url: absoluteUrl('/about/'), changeFrequency: 'monthly', priority: 0.6 },
    { url: absoluteUrl('/contact/'), changeFrequency: 'monthly', priority: 0.4 },
    { url: absoluteUrl('/privacy-policy/'), changeFrequency: 'monthly', priority: 0.3 },
    { url: absoluteUrl('/disclaimer/'), changeFrequency: 'monthly', priority: 0.3 },
    { url: absoluteUrl('/terms/'), changeFrequency: 'monthly', priority: 0.3 },
    ...posts.map((post) => ({ url: absoluteUrl(`/posts/${post.slug}/`), lastModified: post.updated ?? post.date, images: [imageUrl(post.image).replace(/&/g, '&amp;')], changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...topics.map((topic) => ({ url: absoluteUrl(topicPath(topic.name)), lastModified: newest(posts.filter((post) => post.category === topic.name)), changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...authors.map((author) => ({ url: absoluteUrl(authorPath(author.name)), lastModified: newest(posts.filter((post) => post.author === author.name)), changeFrequency: 'weekly' as const, priority: 0.5 })),
  ];
}
