import { Component, OnInit, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter implements OnInit {
  start = input.required<number>();
  limitReached = output<number>();

  protected readonly count = signal(0);

  ngOnInit(): void {
    this.count.set(this.start());
  }

  protected increment(): void {
    const nextValue = this.count() + 1;
    this.count.set(nextValue);

    if (nextValue === 10) {
      this.limitReached.emit(nextValue);
    }
  }

  protected decrement(): void {
    const nextValue = this.count() - 1;
    this.count.set(nextValue);

    if (nextValue === 10) {
      this.limitReached.emit(nextValue);
    }
  }

  protected reset(): void {
    this.count.set(this.start());
  }
}
