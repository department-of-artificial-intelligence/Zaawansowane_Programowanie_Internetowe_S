import { Component, inject } from '@angular/core';
import { GaleriaService } from '../../../services/galeria.service';

@Component({
  selector: 'app-podglad',
  imports: [],
  template: `
    @if (galeria.wybrane(); as zdjecie) {
      <figure class="mb-2">
        <img class="img-fluid rounded" [src]="zdjecie.adres" [alt]="zdjecie.opis" />
        <figcaption class="mt-1">{{ zdjecie.opis }}</figcaption>
      </figure>
      <button class="btn btn-outline-primary me-2" [disabled]="galeria.czyPierwsze()" (click)="galeria.poprzednie()">Poprzednie</button>
      <button class="btn btn-outline-primary" [disabled]="galeria.czyOstatnie()" (click)="galeria.nastepne()">Następne</button>
    } @else {
      <p class="text-muted">Kliknij miniaturę, aby wyświetlić zdjęcie.</p>
    }
  `,
})
export class Podglad {
  protected readonly galeria = inject(GaleriaService);
}
