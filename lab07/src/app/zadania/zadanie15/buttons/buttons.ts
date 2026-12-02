import { Component, inject } from '@angular/core';
import { CounterService } from '../../counter.service';

@Component({
  selector: 'app-z15-buttons',
  template: `
    <button (click)="counter.change(-2)">-2</button>
    <button (click)="counter.change(-1)">-1</button>
    <button (click)="counter.change(1)">+1</button>
    <button (click)="counter.change(2)">+2</button>
  `,
})
export class Z15Buttons {
  protected readonly counter = inject(CounterService);
}
