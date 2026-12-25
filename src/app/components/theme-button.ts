import { Component } from '@angular/core';
import { LucideMoon, LucideSun } from '@lucide/angular';

/** Switches between light and dark. Until it is used, the site follows the device. */
@Component({
  selector: 'app-theme-button',
  imports: [LucideMoon, LucideSun],
  host: { class: 'contents' },
  template: `
    <button
      type="button"
      (click)="change()"
      aria-label="Switch between light and dark"
      class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full hover:bg-on-sun/10"
    >
      <svg lucideMoon aria-hidden="true" class="h-5 w-5 dark:hidden" /><svg
        lucideSun
        aria-hidden="true"
        class="hidden h-5 w-5 dark:block"
      />
    </button>
  `,
})
export class ThemeButton {
  protected change() {
    const root = document.documentElement;
    const dark = root.dataset['theme']
      ? root.dataset['theme'] === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset['theme'] = dark ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', root.dataset['theme']);
    } catch {
      // Private windows can refuse storage. The choice then lasts for this page.
    }
  }
}
