import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';

const description = 'The information on ByteHandbook is for general educational purposes and is not professional advice.';

export const metadata = pageMetadata({ title: 'Disclaimer', description, path: '/disclaimer/' });

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: 'Disclaimer', description, url: absoluteUrl('/disclaimer/') },
    breadcrumbs([['Home', '/'], ['Disclaimer', '/disclaimer/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Disclaimer</span></div>
    <header className="article-header"><span className="tag">Disclaimer</span><h1>Disclaimer</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>The articles on ByteHandbook are provided for <strong>general educational and informational purposes only</strong>. They explain how computer science and technology concepts work; they are not professional, legal, financial or security advice for your specific situation.</p>
      <h2 className="article-h2">Accuracy</h2>
      <p>We work hard to keep articles technically accurate and up to date, but technology changes quickly and mistakes can happen. We make no warranty that every detail is complete or current at the moment you read it. Always verify critical details against primary documentation before acting on them, especially for security-sensitive work.</p>
      <h2 className="article-h2">External links and tools</h2>
      <p>Articles link to external websites, including free tools at <a className="article-link" href="https://meridianparagon.com">meridianparagon.com</a>. We are not responsible for the content or availability of external sites, and a link does not imply endorsement of everything on that site.</p>
      <h2 className="article-h2">No liability</h2>
      <p>To the fullest extent permitted by law, we are not liable for any loss or damage arising from the use of information on this blog. Your use of the site is at your own discretion and risk.</p>
    </div></div>
  </div></main>;
}
