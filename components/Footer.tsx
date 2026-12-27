import Link from 'next/link';
import { BASE_PATH } from '@/content/site';

export function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-grid">
    <div><Link className="brand" href="/"><span className="brand-mark">B</span> ByteHandbook.</Link><p>In-depth, research-level articles on computer science and technology, written for readers worldwide. Part of the <a href="https://meridianparagon.com">MeridianParagon</a> family of free online tools.</p><div className="socials"><a href="https://meridianparagon.com">MeridianParagon.com ↗</a></div></div>
    <div><h4>Explore</h4><Link href="/#stories">Latest articles</Link><Link href="/#topics">Topics</Link><Link href="/about/">About</Link><Link href="/contact/">Contact</Link></div>
    <div><h4>Topics</h4><Link href="/topics/computer-science/">Computer Science</Link><Link href="/topics/programming/">Programming</Link><Link href="/topics/cybersecurity/">Cybersecurity</Link><Link href="/topics/technology/">Technology</Link><Link href="/topics/artificial-intelligence/">Artificial Intelligence</Link><Link href="/topics/web-development/">Web Development</Link></div>
    <div><h4>The details</h4><Link href="/privacy-policy/">Privacy policy</Link><Link href="/disclaimer/">Disclaimer</Link><Link href="/terms/">Terms of use</Link><a href={`${BASE_PATH}/rss.xml`}>RSS feed</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} ByteHandbook. All rights reserved.</span><span>Free tools: <a href="https://meridianparagon.com">meridianparagon.com</a></span></div></div></footer>;
}
