import { Component, input, output } from '@angular/core';
import { Zdjecie } from '../../../model/zdjecie';

// Komponent zdjęcia z przyciskami; o zmianie zdjęcia decyduje rodzic (zdarzenia)
@Component({
  selector: 'app-podglad-z-nawigacja',
  imports: [],
  template: `
    <figure class="mb-2">
      <img class="img-fluid rounded" [src]="zdjecie().adres" [alt]="zdjecie().opis" />
      <figcaption class="mt-1">{{ zdjecie().opis }}</figcaption>
    </figure>
    <button class="btn btn-outline-primary me-2" [disabled]="!maPoprzednie()" (click)="poprzednie.emit()">Poprzednie</button>
    <button class="btn btn-outline-primary" [disabled]="!maNastepne()" (click)="nastepne.emit()">Następne</button>
  `,
})
export class PodgladZNawigacja {
  zdjecie = input.required<Zdjecie>();
  maPoprzednie = input(true);
  maNastepne = input(true);
  poprzednie = output<void>();
  nastepne = output<void>();
}
