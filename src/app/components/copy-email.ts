import { Component, signal, computed, input } from '@angular/core';
import { LucideCheck, LucideCopy, LucideDynamicIcon } from '@lucide/angular';

@Component({
  selector: 'app-copy-email',
  imports: [LucideDynamicIcon],
  host: { class: 'contents' },
  template: `
    <button
      type="button"
      (click)="copy()"
      class="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-2 border-on-sun px-6 font-semibold hover:underline"
    >
      <svg [lucideIcon]="icon()" aria-hidden="true" class="h-5 w-5" />
      <span aria-live="polite">
        {{
          state() === 'ready'
            ? 'Copy address'
            : state() === 'copied'
              ? 'Address copied'
              : 'Select the address to copy it'
        }}
      </span>
    </button>
  `,
})
export class CopyEmail {
  readonly email = input.required<string>();

  protected readonly state = signal<'ready' | 'copied' | 'failed'>('ready');

  protected async copy() {
    try {
      await navigator.clipboard.writeText(this.email());
      this.state.set('copied');
    } catch {
      this.state.set('failed');
    }
    setTimeout(() => this.state.set('ready'), 3000);
  }

  protected readonly icon = computed(() => (this.state() === 'copied' ? LucideCheck : LucideCopy));
}
