import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';

const description = 'The terms that apply when you read and use ByteHandbook.';

export const metadata = pageMetadata({ title: 'Terms of Use', description, path: '/terms/' });

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: 'Terms of Use', description, url: absoluteUrl('/terms/') },
    breadcrumbs([['Home', '/'], ['Terms of Use', '/terms/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Terms of Use</span></div>
    <header className="article-header"><span className="tag">Terms</span><h1>Terms of Use</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>By using ByteHandbook you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2 className="article-h2">Content</h2>
      <p>Articles, images and other content on this blog are owned by the ByteHandbook Team unless stated otherwise. You may read, link to and quote short excerpts with attribution and a link back to the original article. Republishing full articles without permission is not allowed.</p>
      <h2 className="article-h2">Acceptable use</h2>
      <ul>
        <li>Do not attempt to disrupt, overload or gain unauthorized access to the site.</li>
        <li>Do not scrape the site in a way that harms its availability for other readers.</li>
        <li>Do not misrepresent our content as your own.</li>
      </ul>
      <h2 className="article-h2">Free tools</h2>
      <p>Links to <a className="article-link" href="https://meridianparagon.com">meridianparagon.com</a> lead to free tools provided as-is, without warranty. Check important results independently.</p>
      <h2 className="article-h2">Changes</h2>
      <p>We may update these terms from time to time. Continued use of the site after changes means you accept the updated terms.</p>
    </div></div>
  </div></main>;
}
