import { Component, input, output } from '@angular/core';
import { Strona } from '../../../model/strona';

// Zadanie 5: trzeci komponent - prośba o potwierdzenie usunięcia
@Component({
  selector: 'app-potwierdzenie-usuniecia',
  imports: [],
  template: `
    <div class="card border-danger">
      <div class="card-header text-bg-danger">Usuwanie strony</div>
      <div class="card-body">
        <p class="mb-0">Czy na pewno usunąć stronę <strong>{{ strona().nazwa }}</strong>?</p>
      </div>
      <div class="card-footer text-end">
        <button class="btn btn-danger btn-sm me-2" (click)="potwierdz.emit()">Usuń</button>
        <button class="btn btn-secondary btn-sm" (click)="anuluj.emit()">Anuluj</button>
      </div>
    </div>
  `,
})
export class PotwierdzenieUsuniecia {
  strona = input.required<Strona>();
  potwierdz = output<void>();
  anuluj = output<void>();
}
