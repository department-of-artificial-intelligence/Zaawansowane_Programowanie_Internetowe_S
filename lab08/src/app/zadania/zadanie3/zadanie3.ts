import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Thumbnails } from './thumbnails/thumbnails';

// Galeria z zadania 17 (lab07) obsługiwana przez routing.
// Schemat adresów:
//   /zadanie3            – miniatury, żadne zdjęcie nie jest wybrane
//   /zadanie3/photos/:id – miniatury + zdjęcie o numerze :id (1..liczba zdjęć)
// Wybrane zdjęcie jest teraz zapisane w adresie, więc usługa PhotoService nie jest już potrzebna.
@Component({
  selector: 'app-zadanie3',
  imports: [Thumbnails, RouterOutlet],
  template: `
    <section>
      <h2>Zadanie 3 (galeria – routing)</h2>
      <div class="layout">
        <app-z3-thumbnails />
        <div><router-outlet /></div>
      </div>
    </section>
  `,
  styles: `
    section { border: 1px solid #ccc; border-radius: 8px; padding: 12px 16px; }
    h2 { font-size: 20px; font-weight: bold; margin-bottom: 8px; }
    .layout { display: flex; gap: 16px; align-items: flex-start; }
    .layout > * { flex: 1; min-width: 0; }
  `,
})
export class Zadanie3 {}
