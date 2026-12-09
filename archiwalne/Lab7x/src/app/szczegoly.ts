import { Component, Input } from '@angular/core';
import { Strona } from './strona.model';

@Component({
  selector: 'app-szczegoly',
  standalone: true,
  template: `
    <div style="border: 1px solid #28a745; padding: 15px; margin-top: 15px; background: #e8f5e9;">
      <h3>Szczegóły strony: {{ strona.nazwa }}</h3>
      <p><strong>Adres URL:</strong> <a [href]="strona.url" target="_blank">{{ strona.url }}</a></p>
      <p><strong>Opis:</strong> {{ strona.opis }}</p>
    </div>
  `
})
export class Szczegoly {
  @Input() strona!: Strona;
}
