import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '@/components/header';
import { PageInfo } from '@/lib/page';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, Header],
  host: { class: 'contents' },
  template: `
    <app-header>
      <main class="min-h-[70vh] pt-16">
        <h1 class="text-5xl leading-none font-bold tracking-tight sm:text-7xl">This page doesn’t exist</h1>
        <p class="mt-6 text-xl">
          The address may have changed.
          <a routerLink="/work/" class="font-semibold underline">See all work</a>
        </p>
      </main>
    </app-header>
  `,
})
export class NotFoundPage {
  constructor() {
    inject(PageInfo).set({ title: 'Page not found' });
  }
}
