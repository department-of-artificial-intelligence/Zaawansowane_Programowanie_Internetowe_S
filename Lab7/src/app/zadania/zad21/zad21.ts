import { Component, signal } from '@angular/core';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-zad21',
  imports: [Counter],
  template: `
    <app-counter [start]="7" (limitReached)="osiagnietoLimit($event)" />
    @if (komunikat()) {
      <div class="alert alert-success mt-3">{{ komunikat() }}</div>
    }
  `,
})
export class Zad21 {
  protected readonly komunikat = signal('');

  protected osiagnietoLimit(wartosc: number) {
    this.komunikat.set(`Licznik osiągnął wartość ${wartosc}!`);
  }
}
