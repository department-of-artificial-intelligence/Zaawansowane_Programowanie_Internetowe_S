import { Component, signal } from '@angular/core';
import { Komunikat } from './komunikat/komunikat';

// Pierwszy komponent: przycisk wyświetla drugi komponent (Komunikat)
@Component({
  selector: 'app-zad01',
  imports: [Komunikat],
  template: `
    <button class="btn btn-primary mb-3" (click)="pokaz()">Pokaż komunikat</button>
    @if (czyPokazany()) {
      <app-komunikat />
    }
  `,
})
export class Zad01 {
  protected readonly czyPokazany = signal(false);

  protected pokaz() {
    this.czyPokazany.set(true);
  }
}
