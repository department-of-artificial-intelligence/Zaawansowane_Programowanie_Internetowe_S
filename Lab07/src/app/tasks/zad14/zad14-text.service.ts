import { Injectable, signal } from '@angular/core';

// zadanie14
@Injectable({
  providedIn: 'root'
})
export class Zad14TextService {
  private textState = signal('');

  readonly text = this.textState.asReadonly();

  updateText(newText: string): void {
    this.textState.set(newText);
  }
}