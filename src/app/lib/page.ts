import { DOCUMENT, inject, Service } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { site } from '@/content';

interface Page {
  /** Leave out on the home page. */
  title?: string;
  description?: string;
  /** Leave out for a page that search engines should skip. */
  path?: string;
  /** Year-month-day, for a post. */
  published?: string;
}

/** The title of a page and what search engines and link previews read. */
@Service()
export class PageInfo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  set({ title, description = site.description, path, published }: Page) {
    const full = title ? `${title} | ${site.name}` : `${site.name}, ${site.jobTitle.toLowerCase()}`;
    const url = path && new URL(path, site.url).href;
    this.title.setTitle(full);
    this.tag('name', 'description', description);
    this.tag('property', 'og:title', full);
    this.tag('property', 'og:description', description);
    this.tag('property', 'og:site_name', site.name);
    this.tag('property', 'og:type', published ? 'article' : 'website');
    this.tag('property', 'og:image', new URL('/opengraph-image.png', site.url).href);
    this.tag('property', 'og:url', url);
    this.tag('property', 'article:published_time', published);
    this.tag('name', 'twitter:card', 'summary_large_image');
    this.tag('name', 'robots', url ? undefined : 'noindex');
    this.canonical(url);
  }

  /** Writes a tag, or removes the one the last page left. */
  private tag(kind: 'name' | 'property', name: string, content?: string) {
    if (content) this.meta.updateTag({ [kind]: name, content });
    else this.meta.removeTag(`${kind}="${name}"`);
  }

  private canonical(url?: string) {
    let link = this.document.head.querySelector('link[rel="canonical"]');
    if (!url) return link?.remove();
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
