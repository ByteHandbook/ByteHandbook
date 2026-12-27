// Set NEXT_PUBLIC_SITE_URL to the real address before building, e.g. https://USERNAME.github.io/REPOSITORY
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').replace(/\/+$/, '');
export const SITE_NAME = 'ByteHandbook';
export const SITE_TITLE = 'ByteHandbook — Computer Science and Technology, Explained in Depth';
export const SITE_DESCRIPTION = 'In-depth, research-level articles on computer science and technology: how systems, networks, algorithms, security and software really work, written for readers worldwide.';
export const TOOLS_URL = 'https://meridianparagon.com';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path}`;
export const DEFAULT_IMAGE = absoluteUrl('/og-default.png');
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, '');

// Every image is our own generated file in public/ (path starts with "/").
// Online or stock image URLs are never used on this site.
export const imageUrl = (image: string) => absoluteUrl(image);
export const photo = (image: string, ..._rest: [width?: number, quality?: number]) => { void _rest; return `${BASE_PATH}${image}`; };
export const photoSet = (..._rest: [image?: string, widths?: number[]]) => { void _rest; return undefined; };
