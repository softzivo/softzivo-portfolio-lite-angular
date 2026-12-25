import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { site } from '@/content';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  host: { class: 'contents' },
  template: `
    <footer class="no-print mt-auto bg-sea text-on-sea">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 px-5 py-6 sm:px-8">
        <p>{{ site.name }}, {{ site.city }}</p>
        <ul class="flex flex-wrap gap-x-6">
          @for (l of site.links; track l.label) {
            <li>
              <a [href]="l.url" class="inline-flex min-h-11 items-center hover:underline">{{ l.label }}</a>
            </li>
          }
          <li><a routerLink="/cv/" class="inline-flex min-h-11 items-center hover:underline">CV</a></li>
          <li><a href="/feed.xml" class="inline-flex min-h-11 items-center hover:underline">RSS</a></li>
        </ul>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly site = site;
}
