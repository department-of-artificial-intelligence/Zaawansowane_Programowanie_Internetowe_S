import { Component, inject } from '@angular/core';
import { LicznikService } from '../../../services/licznik.service';

// Tylko modyfikuje stan - nie wie nic o tym, kto go wyświetla
@Component({
  selector: 'app-przyciski-licznika',
  imports: [],
  template: `
    @for (o of zmiany; track o) {
      <button class="btn btn-outline-primary me-2" (click)="licznik.zmien(o)">{{ o > 0 ? '+' + o : o }}</button>
    }
  `,
})
export class PrzyciskiLicznika {
  protected readonly licznik = inject(LicznikService);
  protected readonly zmiany = [-2, -1, 1, 2];
}
