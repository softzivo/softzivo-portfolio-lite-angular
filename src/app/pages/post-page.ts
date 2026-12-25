import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '@/components/header';
import { posts } from '@/generated/posts';
import { PageInfo } from '@/lib/page';
import { formatDate } from '@/lib/posts';

@Component({
  selector: 'app-post-page',
  imports: [RouterLink, Header],
  host: { class: 'contents' },
  templateUrl: './post-page.html',
})
export class PostPage {
  readonly slug = input.required<string>();
  protected readonly formatDate = formatDate;
  private readonly index = computed(() => posts.findIndex((p) => p.slug === this.slug()));
  protected readonly post = computed(() => posts[this.index()]);
  protected readonly next = computed(() => posts[(this.index() + 1) % posts.length]);

  constructor() {
    const info = inject(PageInfo);
    effect(() => {
      const post = this.post();
      info.set({ title: post.title, description: post.summary, path: `/writing/${post.slug}/`, published: post.date });
    });
  }
}
