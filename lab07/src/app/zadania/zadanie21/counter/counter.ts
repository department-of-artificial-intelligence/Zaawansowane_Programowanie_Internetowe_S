import { Component, input, linkedSignal, output } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <span class="value">{{ value() }}</span>
    <button (click)="increment()">+1</button>
    <button (click)="reset()">Od początku</button>
  `,
  styles: `.value { display: inline-block; min-width: 40px; font-size: 22px; font-weight: bold; }`,
})
export class Counter {
  static readonly LIMIT = 10;

  // wartość początkowa – musi zostać podana przez rodzica
  readonly start = input.required<number>();
  readonly limitReached = output<number>();

  // input() jest tylko do odczytu, więc licznik trzyma własny stan,
  // inicjowany (i resetowany przy zmianie) wartością start
  protected readonly value = linkedSignal(() => this.start());

  protected increment() {
    this.value.update(v => v + 1);
    if (this.value() === Counter.LIMIT) {
      this.limitReached.emit(this.value());
    }
  }

  protected reset() {
    this.value.set(this.start());
  }
}
