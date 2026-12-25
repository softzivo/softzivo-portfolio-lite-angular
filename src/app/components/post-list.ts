import { Component, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { formatDate, type Post } from '@/lib/posts';

@Component({
  selector: 'app-post-list',
  imports: [NgTemplateOutlet, RouterLink],
  host: { class: 'contents' },
  templateUrl: './post-list.html',
})
export class PostList {
  readonly posts = input.required<Post[]>();
  readonly level = input<'h2' | 'h3'>('h3');
  protected readonly formatDate = formatDate;
}
