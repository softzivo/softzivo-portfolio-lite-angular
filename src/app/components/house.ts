import { Component, input } from '@angular/core';

const navy = '#1b2350';

@Component({
  // An attribute on a <g>, because an element of our own can't draw inside an <svg>.
  selector: 'g[appHouse]',
  host: { '[attr.transform]': '`translate(${x()} ${y()})`' },
  templateUrl: './house.html',
})
export class House {
  readonly x = input.required<number>();
  readonly y = input.required<number>();
  readonly w = input<number>(46);
  readonly color = input<string>('#ffffff');
  protected readonly navy = navy;
}
