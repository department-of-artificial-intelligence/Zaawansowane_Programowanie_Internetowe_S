import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Zadanie14Counter {
  private readonly counterValue = signal(0);

  // Sygnał tylko do odczytu — komponenty nie mogą go modyfikować bezpośrednio
  readonly count = this.counterValue.asReadonly();

  changeValue(delta: number): void {
    this.counterValue.update((current) => current + delta);
  }
}
