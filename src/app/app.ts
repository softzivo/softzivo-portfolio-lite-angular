import { Component, DOCUMENT, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Footer } from '@/components/footer';

@Component({ selector: 'app-root', imports: [RouterOutlet, Footer], template: '<router-outlet /><app-footer />' })
export class App {
  constructor() {
    // Links inside a page scroll smoothly. A new page opens at its top at once.
    const { style } = inject(DOCUMENT).documentElement;
    let last = '';
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (!(event instanceof NavigationEnd)) return;
        const path = event.urlAfterRedirects.split('#')[0];
        if (last) style.scrollBehavior = path === last ? '' : 'auto';
        last = path;
      });
  }
}
