import { Component, input, output } from '@angular/core';
import { Strona } from '../../../model/strona';

@Component({
  selector: 'app-szczegoly-strony',
  imports: [],
  template: `
    <div class="card">
      <div class="card-header">Szczegóły strony</div>
      <div class="card-body">
        <h5 class="card-title">{{ strona().nazwa }}</h5>
        <p><a [href]="strona().adres" target="_blank" rel="noopener">{{ strona().adres }}</a></p>
        <p class="mb-0">{{ strona().opis }}</p>
      </div>
      <div class="card-footer text-end">
        <button class="btn btn-secondary btn-sm" (click)="zamknij.emit()">Zamknij</button>
      </div>
    </div>
  `,
})
export class SzczegolyStrony {
  strona = input.required<Strona>();
  zamknij = output<void>();
}
