import { Component, inject } from '@angular/core';
import { LicznikService } from '../../services/licznik.service';

// Licznik z zadania 8 z poprzednich zajęć (±1, ±2), ale stan trzyma usługa
@Component({
  selector: 'app-zad14',
  imports: [],
  template: `
    <p class="display-6">{{ licznik.wartosc() }}</p>
    @for (o of zmiany; track o) {
      <button class="btn btn-outline-primary me-2" (click)="licznik.zmien(o)">{{ o > 0 ? '+' + o : o }}</button>
    }
  `,
})
export class Zad14 {
  protected readonly licznik = inject(LicznikService);
  protected readonly zmiany = [-2, -1, 1, 2];
}
