import { Component, signal } from '@angular/core';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-zadanie21',
  imports: [Counter],
  template: `
    <p>Licznik A (start = 0): <app-counter [start]="0" (limitReached)="onLimit('A', $event)" /></p>
    <p>Licznik B (start = 7): <app-counter [start]="7" (limitReached)="onLimit('B', $event)" /></p>
    @if (message()) {
      <p class="message">{{ message() }}</p>
    }
  `,
  styles: `.message { margin-top: 8px; padding: 6px 10px; background: #e8f4ff; border-radius: 4px; font-weight: bold; }`,
})
export class Zadanie21 {
  protected readonly message = signal('');

  protected onLimit(name: string, value: number) {
    this.message.set(`Licznik ${name} osiągnął wartość ${value}!`);
  }
}
