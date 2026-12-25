import { Component, inject } from '@angular/core';
import { LucideCheck } from '@lucide/angular';
import { RouterLink } from '@angular/router';
import { Header } from '@/components/header';
import { Harbour } from '@/components/harbour';
import { Section } from '@/components/section';
import { PostList } from '@/components/post-list';
import { CopyEmail } from '@/components/copy-email';
import { site, projects, toolbox, experience, services } from '@/content';
import { posts } from '@/generated/posts';
import { PageInfo } from '@/lib/page';

@Component({
  selector: 'app-home-page',
  imports: [LucideCheck, RouterLink, Header, Harbour, Section, PostList, CopyEmail],
  host: { class: 'contents' },
  templateUrl: './home-page.html',
})
export class HomePage {
  protected readonly site = site;
  protected readonly projects = projects;
  protected readonly toolbox = toolbox;
  protected readonly experience = experience;
  protected readonly services = services;
  protected readonly posts = posts;

  constructor() {
    inject(PageInfo).set({ path: '/' });
  }
}
