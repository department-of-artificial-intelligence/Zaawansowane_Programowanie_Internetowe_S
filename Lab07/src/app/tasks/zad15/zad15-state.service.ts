import { Injectable, signal } from '@angular/core';

// zadanie15
@Injectable({
  providedIn: 'root'
})
export class Zad15StateService {
  private valueState = signal('Stan początkowy');

  readonly value = this.valueState.asReadonly();

  setValue(newValue: string): void {
    this.valueState.set(newValue);
  }

  appendText(suffix: string): void {
    this.valueState.update(current => current + suffix);
  }

  reset(): void {
    this.valueState.set('');
  }
}