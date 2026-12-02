import { Component } from '@angular/core';
import { Z17Thumbnails } from './thumbnails/thumbnails';
import { Z17PhotoView } from './photo-view/photo-view';

// Galeria z zadania 7 – miniatury i zdjęcie komunikują się przez PhotoService
@Component({
  selector: 'app-zadanie17',
  imports: [Z17Thumbnails, Z17PhotoView],
  template: `
    <div class="layout">
      <app-z17-thumbnails />
      <app-z17-photo-view />
    </div>
  `,
  styles: `
    .layout { display: flex; gap: 16px; align-items: flex-start; }
    .layout > * { flex: 1; min-width: 0; }
  `,
})
export class Zadanie17 {}
