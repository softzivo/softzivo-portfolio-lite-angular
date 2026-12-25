import { Component, inject } from '@angular/core';
import { Header } from '@/components/header';
import { PostList } from '@/components/post-list';
import { posts } from '@/generated/posts';
import { PageInfo } from '@/lib/page';

@Component({
  selector: 'app-writing-page',
  imports: [Header, PostList],
  host: { class: 'contents' },
  template: `
    <app-header>
      <div class="pt-10 pb-12 sm:pt-16 sm:pb-16">
        <h1 class="text-5xl leading-none font-bold tracking-tight sm:text-7xl">Writing</h1>
        <p class="mt-5 max-w-2xl text-xl sm:text-2xl">Notes from building systems that have to work in bad weather.</p>
      </div>
    </app-header>
    <main class="mx-auto w-full max-w-6xl px-5 pt-4 pb-24 sm:px-8"><app-post-list [posts]="posts" level="h2" /></main>
  `,
})
export class WritingPage {
  protected readonly posts = posts;

  constructor() {
    inject(PageInfo).set({
      title: 'Writing',
      description: 'Notes from building systems that have to work in bad weather.',
      path: '/writing/',
    });
  }
}
