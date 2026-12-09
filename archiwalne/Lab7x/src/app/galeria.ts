import { Component } from '@angular/core';
import { Podglad } from './podglad';

@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [Podglad],
  template: `
    <div style="display: flex; gap: 20px;">
      <div style="width: 35%;">
        <h3>Miniatury</h3>
        @for (z of zdjecia; track z.id; let i = $index) {
          <div 
            (click)="wybierz(i)" 
            [style.background-color]="i === indeks ? '#cce5ff' : '#f9f9f9'"
            style="padding: 8px; margin-bottom: 8px; cursor: pointer; border: 1px solid #ccc; border-radius: 4px; display: flex; align-items: center; gap: 10px;">
            <img [src]="z.miniatura" width="50" height="40" style="object-fit: cover;" />
            <span>{{ z.tytul }}</span>
          </div>
        }
      </div>

      <div style="width: 65%; border-left: 1px solid #ddd; padding-left: 20px;">
        <app-podglad 
          [zdjecie]="zdjecia[indeks]" 
          (zmien)="zmienZdjecie($event)" />
      </div>
    </div>
  `
})
export class Galeria {
  zdjecia = [
    { id: 1, tytul: 'Góry', url: 'https://picsum.photos/id/10/600/400', miniatura: 'https://picsum.photos/id/10/100/70' },
    { id: 2, tytul: 'Las', url: 'https://picsum.photos/id/20/600/400', miniatura: 'https://picsum.photos/id/20/100/70' },
    { id: 3, tytul: 'Morze', url: 'https://picsum.photos/id/30/600/400', miniatura: 'https://picsum.photos/id/30/100/70' }
  ];

  indeks = 0;

  wybierz(i: number) {
    this.indeks = i;
  }

  zmienZdjecie(kierunek: number) {
    this.indeks += kierunek;
    if (this.indeks < 0) {
      this.indeks = this.zdjecia.length - 1;
    } else if (this.indeks >= this.zdjecia.length) {
      this.indeks = 0; 
    }
  }
}
