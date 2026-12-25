import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '@/components/header';
import { projects } from '@/content';
import { PageInfo } from '@/lib/page';

@Component({
  selector: 'app-project-page',
  imports: [RouterLink, Header],
  host: { class: 'contents' },
  templateUrl: './project-page.html',
})
export class ProjectPage {
  readonly slug = input.required<string>();

  private readonly index = computed(() => projects.findIndex((p) => p.slug === this.slug()));
  protected readonly project = computed(() => projects[this.index()]);
  protected readonly next = computed(() => projects[(this.index() + 1) % projects.length]);

  constructor() {
    const info = inject(PageInfo);
    effect(() => {
      const project = this.project();
      info.set({ title: project.title, description: project.summary, path: `/work/${project.slug}/` });
    });
  }
}
