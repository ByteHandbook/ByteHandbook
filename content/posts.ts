import HowTcpIpHandshakeWorks from './posts/how-tcp-ip-handshake-works.mdx';
import HowCompilersWork from './posts/how-compilers-work.mdx';
import HowMachineLearningModelsLearn from './posts/how-machine-learning-models-learn.mdx';
import HowBrowsersRenderWebPages from './posts/how-browsers-render-web-pages.mdx';
import HowCachingWorks from './posts/how-caching-works.mdx';
import HowPublicKeyCryptographyWorks from './posts/how-public-key-cryptography-works.mdx';
import HowVideoCompressionWorks from './posts/how-video-compression-works.mdx';
import HowSearchEnginesIndexTheWeb from './posts/how-search-engines-index-the-web.mdx';
import HowGarbageCollectionWorks from './posts/how-garbage-collection-works.mdx';
import HowRestApisWork from './posts/how-rest-apis-work.mdx';
import HowDnsWorks from './posts/how-dns-works.mdx';
import HashingVsEncryption from './posts/hashing-vs-encryption.mdx';
import HowCpusExecuteInstructions from './posts/how-cpus-execute-instructions.mdx';
import BigONotationPracticalGuide from './posts/big-o-notation-practical-guide.mdx';
import HowHttpsTlsHandshakeWorks from './posts/how-https-tls-handshake-works.mdx';
import HowDatabaseIndexesWork from './posts/how-database-indexes-work.mdx';
import HowGitWorksInternally from './posts/how-git-works-internally.mdx';
import HowRegularExpressionsWork from './posts/how-regular-expressions-work.mdx';
import HowJpegCompressionWorks from './posts/how-jpeg-compression-works.mdx';
import HowOperatingSystemsScheduleProcesses from './posts/how-operating-systems-schedule-processes.mdx';

export type Category =
  | 'Computer Science'
  | 'Programming'
  | 'Cybersecurity'
  | 'Technology'
  | 'Artificial Intelligence'
  | 'Web Development';

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  date: string;
  /** Set when an article is meaningfully edited (YYYY-MM-DD). */
  updated?: string;
  tags: string[];
  readTime: number;
  author: string;
  authorInitials: string;
  image: string;
  featured?: boolean;
  popular: number;
  Content: React.ComponentType;
};

const AUTHOR = 'ByteHandbook Team';
const INITIALS = 'BH';

export const posts: Post[] = [
  {
    slug: 'how-tcp-ip-handshake-works',
    tags: ['tcp/ip', 'networking', 'internet protocols', 'three-way handshake'],
    title: 'How TCP/IP and the Three-Way Handshake Work',
    description: 'How IP routes packets on a best-effort basis and how TCP builds a reliable, ordered byte stream on top of it — from the SYN, SYN-ACK, ACK handshake through flow control, congestion control, and connection teardown.',
    category: 'Technology', date: '2026-12-28', readTime: 21, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-tcp-ip-handshake-works.jpg', popular: 99, Content: HowTcpIpHandshakeWorks,
  },
  {
    slug: 'how-compilers-work',
    tags: ['compilers', 'programming languages', 'llvm', 'code optimization'],
    title: 'How Compilers Turn Code Into Machine Instructions',
    description: 'A full walk through the compiler pipeline — lexical analysis, parsing, semantic analysis, intermediate representation, optimization, code generation, and linking — plus JIT compilation and why error messages matter.',
    category: 'Programming', date: '2026-12-28', readTime: 21, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-compilers-work.jpg', popular: 98, Content: HowCompilersWork,
  },
  {
    slug: 'how-machine-learning-models-learn',
    tags: ['machine learning', 'gradient descent', 'neural networks', 'deep learning'],
    title: 'How Machine Learning Models Actually Learn: Gradient Descent Explained',
    description: 'A ground-up explanation of how models learn by minimizing a loss function with gradient descent, covering learning rates, mini-batches, backpropagation, momentum and Adam, and why overfitting is the central risk.',
    category: 'Artificial Intelligence', date: '2026-12-28', readTime: 20, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-machine-learning-models-learn.jpg', popular: 97, Content: HowMachineLearningModelsLearn,
  },
  {
    slug: 'how-browsers-render-web-pages',
    tags: ['web browsers', 'rendering', 'css', 'web performance'],
    title: 'How Browsers Render a Web Page: From HTML to Pixels',
    description: 'A step-by-step tour of the browser rendering pipeline — DOM and CSSOM construction, the preload scanner, render tree, layout, paint, and compositing — and how JavaScript, fonts, and images affect it.',
    category: 'Web Development', date: '2026-12-28', readTime: 16, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-browsers-render-web-pages.jpg', popular: 96, Content: HowBrowsersRenderWebPages,
  },
  {
    slug: 'how-caching-works',
    tags: ['caching', 'web performance', 'cdn', 'computer architecture'],
    title: 'How Caching Works at Every Layer: CPU, Browser, CDN, and Database',
    description: 'Caching keeps copies of data closer to whoever needs them, at every layer from CPU registers to global CDNs. This guide explains hits, misses, eviction, and invalidation across processor, operating system, browser, CDN, application, and database caches.',
    category: 'Technology', date: '2026-12-28', readTime: 21, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-caching-works.jpg', popular: 95, Content: HowCachingWorks,
  },
  {
    slug: 'how-public-key-cryptography-works',
    tags: ['cryptography', 'digital signatures', 'cybersecurity', 'encryption'],
    title: 'How Public-Key Cryptography and Digital Signatures Work',
    description: 'Public-key cryptography lets strangers communicate privately and prove identity without sharing a secret first, using a public/private key pair bound by hard mathematics. This guide covers encryption, digital signatures, certificates and trust, everyday uses from TLS to passkeys, and the post-quantum transition.',
    category: 'Cybersecurity', date: '2026-12-28', readTime: 17, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-public-key-cryptography-works.jpg', popular: 94, Content: HowPublicKeyCryptographyWorks,
  },
  {
    slug: 'how-video-compression-works',
    tags: ['video compression', 'h.264', 'h.265', 'codecs'],
    title: 'How Video Compression Works: Inside H.264 and H.265',
    description: 'How H.264 and H.265 shrink enormous raw video into streamable files through chroma subsampling, intra and inter prediction, motion compensation, transform, quantization, and entropy coding — plus GOPs, keyframes, and bitrate control.',
    category: 'Technology', date: '2026-12-28', readTime: 23, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-video-compression-works.jpg', popular: 93, Content: HowVideoCompressionWorks,
  },
  {
    slug: 'how-search-engines-index-the-web',
    tags: ['search engines', 'web crawling', 'indexing', 'seo'],
    title: 'How Search Engines Index the Web: Crawling, Indexing, and Ranking',
    description: 'How search engines crawl the link graph, analyze and file pages into an inverted index, and rank matches by relevance, quality, context, usability, and freshness — and what publishers can do at each of the three gates.',
    category: 'Technology', date: '2026-12-28', readTime: 19, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-search-engines-index-the-web.jpg', popular: 92, Content: HowSearchEnginesIndexTheWeb,
  },
  {
    slug: 'how-garbage-collection-works',
    tags: ['garbage collection', 'memory management', 'runtime systems', 'performance'],
    title: 'How Memory Allocation and Garbage Collection Work',
    description: 'How allocators hand out heap memory in a few CPU cycles, how tracing collectors prove which objects are still reachable, and why generational, concurrent designs keep pauses near-invisible — plus leaks and tuning signals.',
    category: 'Computer Science', date: '2026-12-28', readTime: 27, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-garbage-collection-works.jpg', popular: 91, Content: HowGarbageCollectionWorks,
  },
  {
    slug: 'how-rest-apis-work',
    tags: ['rest api', 'http', 'web development', 'api design'],
    title: 'How APIs and REST Really Work: A Practical Deep Dive',
    description: 'A practical deep dive into REST — resources, the uniform interface, statelessness, caching, and hypermedia — plus status codes, error design, authentication, pagination, versioning, idempotency, and rate limiting.',
    category: 'Web Development', date: '2026-12-28', readTime: 24, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-rest-apis-work.jpg', popular: 90, Content: HowRestApisWork,
  },
  {
    slug: 'how-dns-works',
    tags: ['dns', 'networking', 'internet', 'web infrastructure'],
    title: "How DNS Works: The Internet's Phone Book, Explained From First Principles",
    description: 'A first-principles tour of DNS — the delegated hierarchy, record types, recursive resolution, caching and TTLs, encrypted transports, DNSSEC, anycast, and practical troubleshooting with dig.',
    category: 'Technology', date: '2026-12-27', readTime: 16, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-dns-works.jpg', featured: true, popular: 100, Content: HowDnsWorks,
  },
  {
    slug: 'hashing-vs-encryption',
    tags: ['hashing', 'encryption', 'passwords', 'security'],
    title: 'Hashing vs Encryption: Two Different Tools That People Constantly Confuse',
    description: 'Why encryption is a reversible locked box and hashing is a one-way fingerprint — with password storage, HMACs, signatures, common mistakes, and a practical decision framework for choosing the right tool.',
    category: 'Cybersecurity', date: '2026-12-26', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/hashing-vs-encryption.jpg', popular: 97, Content: HashingVsEncryption,
  },
  {
    slug: 'how-cpus-execute-instructions',
    tags: ['cpu', 'computer architecture', 'cache', 'performance'],
    title: 'How a CPU Executes Instructions: Fetch, Decode, Execute, and the Cache Hierarchy',
    description: 'Follow an instruction through fetch, decode, execute, and write-back, and see how pipelining, out-of-order execution, and the cache hierarchy hide the huge speed gap between a CPU core and main memory.',
    category: 'Computer Science', date: '2026-12-25', readTime: 15, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-cpus-execute-instructions.jpg', popular: 96, Content: HowCpusExecuteInstructions,
  },
  {
    slug: 'big-o-notation-practical-guide',
    tags: ['algorithms', 'big o', 'data structures', 'performance'],
    title: 'Big O Notation in Practice: How to Reason About Algorithm Speed Like an Engineer',
    description: 'A practical guide to Big O notation — the complexity classes that matter, how to read growth rates off real code, data-structure trade-offs, and where the notation misleads so you know when to benchmark instead.',
    category: 'Computer Science', date: '2026-12-24', readTime: 14, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/big-o-notation-practical-guide.jpg', popular: 94, Content: BigONotationPracticalGuide,
  },
  {
    slug: 'how-https-tls-handshake-works',
    tags: ['https', 'tls', 'certificates', 'web security'],
    title: 'How HTTPS Works: Inside the TLS Handshake That Secures the Web',
    description: 'A deep, plain-language walk through the TLS 1.3 handshake — certificates, key exchange, forward secrecy, and what the padlock really guarantees.',
    category: 'Cybersecurity', date: '2026-12-23', readTime: 16, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-https-tls-handshake-works.jpg', popular: 95, Content: HowHttpsTlsHandshakeWorks,
  },
  {
    slug: 'how-database-indexes-work',
    tags: ['databases', 'sql', 'indexes', 'b-tree'],
    title: 'How Database Indexes Work: Why One B-Tree Makes Queries a Thousand Times Faster',
    description: 'How B-tree indexes turn full table scans into a handful of page reads, and how to design composite and covering indexes around real query patterns.',
    category: 'Computer Science', date: '2026-12-22', readTime: 15, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-database-indexes-work.jpg', popular: 93, Content: HowDatabaseIndexesWork,
  },
  {
    slug: 'how-git-works-internally',
    tags: ['git', 'version control', 'developer tools'],
    title: 'How Git Works Internally: Blobs, Trees, Commits, and the DAG Under Every Repository',
    description: "A deep tour of Git's object store — blobs, trees, commits, references, the DAG, packfiles, and garbage collection — that turns confusing commands into predictable manipulations of a simple graph.",
    category: 'Programming', date: '2026-12-21', readTime: 18, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-git-works-internally.jpg', popular: 92, Content: HowGitWorksInternally,
  },
  {
    slug: 'how-regular-expressions-work',
    tags: ['regex', 'programming', 'text processing'],
    title: 'How Regular Expressions Work: Engines, Backtracking, and Catastrophic Slowdowns',
    description: 'How regex engines really match — finite automata, backtracking search, catastrophic slowdowns and ReDoS, and why linear-time engines like RE2 guarantee safety that Perl-style engines cannot.',
    category: 'Programming', date: '2026-12-20', readTime: 17, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-regular-expressions-work.jpg', popular: 91, Content: HowRegularExpressionsWork,
  },
  {
    slug: 'how-jpeg-compression-works',
    tags: ['jpeg', 'image compression', 'multimedia', 'dct'],
    title: 'How JPEG Compression Works: The Mathematics That Shrinks Photos by 90 Percent',
    description: 'How color conversion, chroma subsampling, the discrete cosine transform, quantization, and Huffman coding combine to shrink photographs by ninety percent while preserving what human eyes actually see.',
    category: 'Technology', date: '2026-12-19', readTime: 17, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-jpeg-compression-works.jpg', popular: 90, Content: HowJpegCompressionWorks,
  },
  {
    slug: 'how-operating-systems-schedule-processes',
    tags: ['operating systems', 'scheduling', 'virtual memory', 'processes'],
    title: 'How Operating Systems Schedule Processes: Time Slices, Priorities, and Virtual Memory',
    description: 'How operating systems use time slices, priorities, fairness algorithms, and virtual memory to make dozens of programs appear to run at once on finite hardware.',
    category: 'Computer Science', date: '2026-12-18', readTime: 17, author: AUTHOR,
    authorInitials: INITIALS, image: '/images/how-operating-systems-schedule-processes.jpg', popular: 89, Content: HowOperatingSystemsScheduleProcesses,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(current: Post, limit = 3) {
  return posts
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.popular - a.popular)
    .slice(0, limit);
}
