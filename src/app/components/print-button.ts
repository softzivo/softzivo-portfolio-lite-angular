import { Component } from '@angular/core';
import { LucidePrinter } from '@lucide/angular';

@Component({
  selector: 'app-print-button',
  imports: [LucidePrinter],
  host: { class: 'contents' },
  template: `
    <button
      type="button"
      (click)="print()"
      class="no-print inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-on-sun px-6 font-semibold text-white hover:underline"
    >
      <svg lucidePrinter aria-hidden="true" class="h-5 w-5" />
      Print or save as PDF
    </button>
  `,
})
export class PrintButton {
  protected print() {
    window.print();
  }
}
