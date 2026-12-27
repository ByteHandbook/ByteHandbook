import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';

const description = 'How ByteHandbook handles data: what is collected, cookies, analytics and advertising, and the choices you have.';

export const metadata = pageMetadata({ title: 'Privacy Policy', description, path: '/privacy-policy/' });

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: 'Privacy Policy', description, url: absoluteUrl('/privacy-policy/') },
    breadcrumbs([['Home', '/'], ['Privacy Policy', '/privacy-policy/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Privacy Policy</span></div>
    <header className="article-header"><span className="tag">Privacy</span><h1>Privacy Policy</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>This Privacy Policy explains how ByteHandbook (this website) handles information when you read our articles. We aim to collect as little as possible.</p>
      <h2 className="article-h2">Information we collect</h2>
      <p>This is a static website. We do not ask you to create an account, and we do not collect names, email addresses or phone numbers through this blog. Your theme preference and bookmarks are stored only in your own browser.</p>
      <h2 className="article-h2">Cookies and analytics</h2>
      <p>We may use privacy-respecting analytics to understand which articles are read and how the site performs, in aggregate. Analytics providers may set cookies or use similar technologies to measure visits. You can block or delete cookies in your browser settings at any time; the articles will still work.</p>
      <h2 className="article-h2">Advertising</h2>
      <p>We may display advertising, including through Google AdSense. Advertising partners may use cookies to show ads based on your visits to this and other websites. You can manage personalized advertising through your Google account settings and your browser&apos;s cookie controls.</p>
      <h2 className="article-h2">External links</h2>
      <p>Articles link to external websites, including our own tools at <a className="article-link" href="https://meridianparagon.com">meridianparagon.com</a>. Those sites have their own privacy policies, which we encourage you to read.</p>
      <h2 className="article-h2">Children</h2>
      <p>This blog is written for a general adult audience and is not directed at children under 13.</p>
      <h2 className="article-h2">Changes to this policy</h2>
      <p>We may update this policy when our practices change. The current version will always be available on this page.</p>
      <h2 className="article-h2">Contact</h2>
      <p>Questions about privacy can be sent through our main website, <a className="article-link" href="https://meridianparagon.com">meridianparagon.com</a>.</p>
    </div></div>
  </div></main>;
}
