import { Component, effect, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-zad21-counter',
  imports: [],
  templateUrl: './zad21-counter.html',
  styleUrl: './zad21-counter.css'
})
export class Zad21Counter {
  // zadanie21
  start = input.required<number>();
  limitReached = output<number>();

  protected count = signal(0);

  constructor() {
    effect(() => {
      this.count.set(this.start());
    });
  }

  protected increment() {
    const nextValue = this.count() + 1;
    this.count.set(nextValue);

    if (nextValue === 10) {
      this.limitReached.emit(nextValue);
    }
  }

  protected reset() {
    this.count.set(this.start());
  }
}