import { Component, inject } from '@angular/core';
import { Header } from '@/components/header';
import { ProjectList } from '@/components/project-list';
import { projects } from '@/content';
import { PageInfo } from '@/lib/page';

@Component({
  selector: 'app-work-page',
  imports: [Header, ProjectList],
  host: { class: 'contents' },
  template: `
    <app-header>
      <h1 class="pt-10 pb-12 text-5xl leading-none font-bold tracking-tight sm:pt-16 sm:pb-16 sm:text-7xl">Work</h1>
    </app-header>
    <main class="mx-auto w-full max-w-6xl px-5 pt-10 pb-24 sm:px-8"><app-project-list [projects]="projects" /></main>
  `,
})
export class WorkPage {
  protected readonly projects = projects;

  constructor() {
    inject(PageInfo).set({ title: 'Work', description: 'All projects, newest first.', path: '/work/' });
  }
}
