import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';

const description = 'How to reach the team behind ByteHandbook and MeridianParagon.';

export const metadata = pageMetadata({ title: 'Contact', description, path: '/contact/' });

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: 'Contact', description, url: absoluteUrl('/contact/') },
    breadcrumbs([['Home', '/'], ['Contact', '/contact/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></div>
    <header className="article-header"><span className="tag">Get in touch</span><h1>Contact</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>The fastest way to reach us is through our main website, <a className="article-link" href="https://meridianparagon.com">meridianparagon.com</a>, where you will also find around 400 free online tools.</p>
      <p>We read feedback about our articles carefully, especially corrections: if you spot a technical error, an outdated claim or a clearer way to explain something, please let us know through the main website and mention the article title so we can find and fix it quickly.</p>
      <h2 className="article-h2">Before you write</h2>
      <ul>
        <li>For tool problems or feature ideas, the main website is the right place.</li>
        <li>For article corrections, include the article title and the section you mean.</li>
        <li>We do not publish personal contact details on this blog.</li>
      </ul>
    </div></div>
  </div></main>;
}
