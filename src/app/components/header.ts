import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeButton } from '@/components/theme-button';
import { site } from '@/content';

const links: { path: string; fragment?: string; label: string }[] = [
  { path: '/work/', label: 'Work' },
  { path: '/', fragment: 'experience', label: 'Experience' },
  { path: '/', fragment: 'services', label: 'Services' },
  { path: '/writing/', label: 'Writing' },
];

/** The yellow top of every page. */
@Component({
  selector: 'app-header',
  imports: [RouterLink, ThemeButton],
  host: { class: 'block bg-sun text-on-sun' },
  template: `
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <nav
        aria-label="Main"
        class="no-print grid grid-cols-[1fr_auto] items-center gap-x-6 py-4 font-semibold md:grid-cols-[1fr_auto_auto]"
      >
        <a routerLink="/" class="inline-flex min-h-11 items-center text-xl font-bold tracking-tight">{{ site.name }}</a>
        <div class="flex items-center gap-1 md:order-last">
          <app-theme-button />
          <a
            routerLink="/"
            fragment="contact"
            class="inline-flex min-h-11 items-center rounded-full bg-on-sun px-5 text-white hover:underline"
          >
            Write to me
          </a>
        </div>
        <div class="col-span-2 -mx-2 flex flex-wrap md:col-span-1 md:mx-0">
          @for (l of links; track l.label) {
            <a
              [routerLink]="l.path"
              [fragment]="l.fragment"
              class="inline-flex min-h-11 items-center px-2 hover:underline md:px-3"
            >
              {{ l.label }}
            </a>
          }
        </div>
      </nav>
      <ng-content />
    </div>
  `,
})
export class Header {
  protected readonly site = site;
  protected readonly links = links;
}
