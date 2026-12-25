/** A Markdown file from `src/posts`. `scripts/content.ts` turns the files into this. */
export interface Post {
  /** The file name without `.md`, and the address: /writing/<slug>/ */
  slug: string;
  title: string;
  /** Year-month-day */
  date: string;
  summary: string;
  html: string;
  minutes: number;
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
