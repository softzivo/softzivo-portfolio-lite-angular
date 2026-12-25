import type { Routes } from '@angular/router';
import { projects } from '@/content';
import { posts } from '@/generated/posts';
import { HomePage } from '@/pages/home-page';
import { NotFoundPage } from '@/pages/not-found-page';

/** Every project and post has its own address, so the build knows which pages to write. */
export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomePage },
  { path: 'work', pathMatch: 'full', loadComponent: () => import('@/pages/work-page').then((m) => m.WorkPage) },
  ...projects.map(({ slug }) => ({
    path: `work/${slug}`,
    data: { slug },
    loadComponent: () => import('@/pages/project-page').then((m) => m.ProjectPage),
  })),
  {
    path: 'writing',
    pathMatch: 'full',
    loadComponent: () => import('@/pages/writing-page').then((m) => m.WritingPage),
  },
  ...posts.map(({ slug }) => ({
    path: `writing/${slug}`,
    data: { slug },
    loadComponent: () => import('@/pages/post-page').then((m) => m.PostPage),
  })),
  { path: 'cv', loadComponent: () => import('@/pages/cv-page').then((m) => m.CvPage) },
  { path: '404', component: NotFoundPage },
  { path: '**', component: NotFoundPage },
];
