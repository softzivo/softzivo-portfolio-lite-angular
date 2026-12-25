import { booleanAttribute, Component, computed, input } from '@angular/core';

/** The colors a part of the page can have, and the color of the line on it. */
const tones = {
  canvas: { page: '', line: 'bg-line', ring: 'border-line bg-canvas' },
  panel: { page: 'bg-panel', line: 'bg-line', ring: 'border-line bg-panel' },
  sea: { page: 'bg-sea text-on-sea', line: 'bg-sun', ring: 'border-sun bg-sea' },
  sun: { page: 'bg-sun text-on-sun', line: 'bg-on-sun', ring: 'border-on-sun bg-sun' },
};

/**
 * One part of the home page: a stop on the line. The line is 6 pixels wide and
 * its center is 14 pixels from the left edge, so the 28 pixel ring sits on it.
 */
@Component({
  selector: 'app-section',
  host: {
    role: 'region',
    class: 'block',
    '[id]': 'id()',
    '[attr.aria-labelledby]': '`${id()}-title`',
    '[class]': 'page()',
  },
  templateUrl: './section.html',
})
export class Section {
  readonly id = input.required<string>();
  readonly heading = input.required<string>();
  readonly tone = input<keyof typeof tones>('canvas');
  readonly last = input(false, { transform: booleanAttribute });

  protected readonly page = computed(() => tones[this.tone()].page);

  protected readonly line = computed(() => tones[this.tone()].line);

  protected readonly ring = computed(() => tones[this.tone()].ring);
}
