import { Component, inject } from '@angular/core';
import { CounterService } from '../../counter.service';

@Component({
  selector: 'app-z15-display',
  template: `<p class="value">Wartość: {{ counter.value() }}</p>`,
  styles: `.value { font-size: 28px; font-weight: bold; }`,
})
export class Z15Display {
  protected readonly counter = inject(CounterService);
}
