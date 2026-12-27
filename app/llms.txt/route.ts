import { posts } from '@/content/posts';
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from '@/content/site';
import { topics, topicPath } from '@/content/taxonomy';

export const dynamic = 'force-static';

export function GET() {
  const list = posts.map((post) => `- [${post.title}](${absoluteUrl(`/posts/${post.slug}/`)}): ${post.description}`).join('\n');
  const topicList = topics.map((t) => `- [${t.name}](${absoluteUrl(topicPath(t.name))}): ${t.description}`).join('\n');
  return new Response(`# ${SITE_NAME}\n\n> ${SITE_DESCRIPTION}\n\n## Topics\n\n${topicList}\n\n## Stories\n\n${list}\n\n## Pages\n\n- [About](${absoluteUrl('/about/')})\n- [Contact](${absoluteUrl('/contact/')})\n- [Free online tools](https://meridianparagon.com)\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
