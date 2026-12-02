import { Component, inject } from '@angular/core';
import { GaleriaService } from '../../../services/galeria.service';

@Component({
  selector: 'app-miniatury',
  imports: [],
  styleUrl: '../../galeria.css',
  template: `
    <div class="miniatury">
      @for (zdjecie of galeria.zdjecia; track zdjecie.adres; let i = $index) {
        <img class="miniatura" [class.wybrana]="i === galeria.indeks()"
             [src]="zdjecie.adres" [alt]="zdjecie.opis" (click)="galeria.wybierz(i)" />
      }
    </div>
  `,
})
export class Miniatury {
  protected readonly galeria = inject(GaleriaService);
}
