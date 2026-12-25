/**
 * Turns the Markdown files in `src/posts` into `src/app/generated/posts.ts`, and writes the
 * feed and the sitemap. Runs before `npm start` and `npm run build`.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { marked } from 'marked';
import { projects, site } from '../src/app/content.ts';
import type { Post } from '../src/app/lib/posts.ts';

function readPost(file: string): Post {
  const source = readFileSync(`src/posts/${file}`, 'utf8').replaceAll('\r\n', '\n');
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file} must start with title, date and summary between two --- lines.`);

  const [, head, body] = match;
  const field = (name: string) => {
    const value = head.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim();
    if (!value) throw new Error(`${file} has no ${name}.`);
    return value;
  };

  return {
    slug: file.replace(/\.md$/, ''),
    title: field('title'),
    date: field('date'),
    summary: field('summary'),
    html: marked.parse(body, { async: false }),
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
  };
}

const posts = readdirSync('src/posts')
  .filter((file) => file.endsWith('.md'))
  .map(readPost)
  .sort((a, b) => b.date.localeCompare(a.date));

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const address = (path: string) => new URL(path, site.url).href;

const items = posts.map((p) => {
  const url = address(`/writing/${p.slug}/`);
  return `<item><title>${escape(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${escape(p.summary)}</description></item>`;
});

const pages = [
  '/',
  '/work/',
  ...projects.map((p) => `/work/${p.slug}/`),
  '/writing/',
  ...posts.map((p) => `/writing/${p.slug}/`),
  '/cv/',
];

mkdirSync('src/app/generated', { recursive: true });
writeFileSync(
  'src/app/generated/posts.ts',
  `// Made by scripts/content.ts from the files in src/posts. Changes here are lost.
import type { Post } from '@/lib/posts';

export const posts: Post[] = ${JSON.stringify(posts, null, 2)};
`,
);
writeFileSync(
  'public/feed.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${escape(site.name)}</title><link>${site.url}</link><description>${escape(site.description)}</description>${items.join('')}</channel></rss>`,
);
writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((path) => `<url><loc>${address(path)}</loc></url>`).join('')}</urlset>`,
);
