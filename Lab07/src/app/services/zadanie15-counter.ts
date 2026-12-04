import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Zadanie15Counter {
  private readonly counterValue = signal(0);

  readonly count = this.counterValue.asReadonly();

  changeValue(delta: number): void {
    this.counterValue.update((current) => current + delta);
  }
}
