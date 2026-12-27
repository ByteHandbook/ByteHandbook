import type { Category } from './posts';

export const topics: { name: Category; slug: string; description: string }[] = [
  { name: 'Computer Science', slug: 'computer-science', description: 'How computers really work underneath: processors, operating systems, algorithms, data structures and databases, explained from first principles.' },
  { name: 'Programming', slug: 'programming', description: 'Programming languages, developer tools, version control and the craft of writing software that stays correct as it grows.' },
  { name: 'Cybersecurity', slug: 'cybersecurity', description: 'Encryption, hashing, authentication and the security mechanisms that protect data on the modern web.' },
  { name: 'Technology', slug: 'technology', description: 'The technology behind everyday tools and services: networks, media formats, the web platform and the systems billions of people use.' },
  { name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'Machine learning and artificial intelligence explained carefully: models, data, training and what these systems can and cannot do.' },
  { name: 'Web Development', slug: 'web-development', description: 'Building for the web: browsers, HTTP, front-end and back-end engineering, performance and accessibility.' },
];

export const authors = [
  { name: 'ByteHandbook Team', slug: 'bytehandbook-team', initials: 'BH' },
];

export const topicPath = (name: string) => `/topics/${topics.find((topic) => topic.name === name)!.slug}/`;
export const authorPath = (name: string) => `/authors/${authors.find((author) => author.name === name)!.slug}/`;
