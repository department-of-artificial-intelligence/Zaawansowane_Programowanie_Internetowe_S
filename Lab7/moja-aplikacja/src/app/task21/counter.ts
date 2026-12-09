import { Component, input, linkedSignal, output } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
})
export class Counter {
  start = input.required<number>();
  limitReached = output<number>();

  protected value = linkedSignal(() => this.start());

  protected increase() {
    this.value.update(v => v + 1);
    if (this.value() === 10) {
      this.limitReached.emit(10);
    }
  }
}
