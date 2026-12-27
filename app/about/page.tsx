import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';

const description = 'ByteHandbook publishes in-depth, research-level articles on computer science and technology for readers worldwide, from the team behind MeridianParagon free online tools.';

export const metadata = pageMetadata({ title: 'About', description, path: '/about/' });

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: 'About', description, url: absoluteUrl('/about/') },
    breadcrumbs([['Home', '/'], ['About', '/about/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>About</span></div>
    <header className="article-header"><span className="tag">About this blog</span><h1>About</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>ByteHandbook is a publication about <strong>computer science and technology</strong>, written for an international audience. We publish long, careful, research-level articles that explain how things really work underneath: processors and operating systems, networks and protocols, algorithms and data structures, databases, security, programming languages and the web platform.</p>
      <p>We deliberately avoid thin content. Every article is written to be worth your time: first principles first, then the details, the trade-offs, the edge cases and the practical consequences. If a topic is usually explained with a hand-wave, we try to explain it properly instead.</p>
      <h2 className="article-h2">Who writes this blog</h2>
      <p>Articles are written by the <strong>ByteHandbook Team</strong> — the people who build <a className="article-link" href="https://meridianparagon.com">MeridianParagon</a>, a collection of around 400 free online tools: calculators, converters, PDF, image, video and developer tools that run in your browser with no sign-up.</p>
      <p>That is why every article here ends with five related free tools from meridianparagon.com. Reading about an idea is good; trying it hands-on is better.</p>
      <h2 className="article-h2">What we cover</h2>
      <ul>
        <li><strong>Computer Science</strong> — architecture, operating systems, algorithms, databases.</li>
        <li><strong>Programming</strong> — languages, developer tools, version control, software craft.</li>
        <li><strong>Cybersecurity</strong> — encryption, hashing, authentication, web security.</li>
        <li><strong>Technology</strong> — networks, media formats, the systems billions of people use.</li>
        <li><strong>Artificial Intelligence</strong> — machine learning explained carefully and honestly.</li>
        <li><strong>Web Development</strong> — browsers, HTTP, performance and building for the web.</li>
      </ul>
      <h2 className="article-h2">Our standards</h2>
      <p>We aim for technical accuracy, clear structure and honest limits: when something is a simplification, we say so. Articles are updated when the underlying technology changes in ways that matter.</p>
    </div></div>
  </div></main>;
}
