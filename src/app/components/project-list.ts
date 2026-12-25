import { Component, signal, computed, input } from '@angular/core';
import { ProjectCard } from '@/components/project-card';
import { type Project } from '@/content';

/** All projects, with one button for each tool that at least two of them use. */
@Component({
  selector: 'app-project-list',
  imports: [ProjectCard],
  host: { class: 'contents' },
  template: `
    <div role="group" aria-label="Show projects made with" class="flex flex-wrap gap-2">
      @for (name of [null, ...tools()]; track name ?? 'all') {
        <button
          type="button"
          [attr.aria-pressed]="tool() === name"
          (click)="tool.set(name)"
          class="min-h-11 cursor-pointer rounded-full bg-panel px-5 font-semibold hover:underline aria-pressed:bg-sun aria-pressed:text-on-sun"
        >
          {{ name ?? 'All' }}
        </button>
      }
    </div>
    <p role="status" class="sr-only">{{ shown().length }} projects</p>
    <ul class="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
      @for (p of shown(); track p.slug) {
        <li><app-project-card [project]="p" level="h2" /></li>
      }
    </ul>
  `,
})
export class ProjectList {
  readonly projects = input.required<Project[]>();

  protected readonly tool = signal<string | null>(null);

  /** The tools that at least two projects use. */
  protected readonly tools = computed(() => {
    const count = new Map<string, number>();
    for (const name of this.projects().flatMap((p) => p.tools)) count.set(name, (count.get(name) ?? 0) + 1);
    return [...count].filter(([, n]) => n > 1).map(([name]) => name);
  });

  protected readonly shown = computed(() => {
    const tool = this.tool();
    return tool ? this.projects().filter((p) => p.tools.includes(tool)) : this.projects();
  });
}
