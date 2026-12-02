import { Component, input, OnInit, output, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  template: `
    <div class="d-flex align-items-center gap-2">
      <button class="btn btn-outline-primary" (click)="zmien(-1)">-1</button>
      <span class="fs-4 px-2">{{ wartosc() }}</span>
      <button class="btn btn-outline-primary" (click)="zmien(1)">+1</button>
    </div>
  `,
})
export class Counter implements OnInit {
  start = input.required<number>();
  limitReached = output<number>();

  protected readonly wartosc = signal(0);
  static readonly LIMIT = 10;

  // input jest już ustawiony w ngOnInit, więc tu kopiujemy wartość początkową
  ngOnInit(): void {
    this.wartosc.set(this.start());
  }

  protected zmien(o: number) {
    this.wartosc.update(w => w + o);
    if (this.wartosc() === Counter.LIMIT) {
      this.limitReached.emit(this.wartosc());
    }
  }
}
