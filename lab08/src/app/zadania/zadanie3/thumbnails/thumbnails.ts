import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PHOTOS } from '../../photos';

// Każda miniatura to odnośnik do /zadanie3/photos/:id; routerLinkActive podświetla aktualne zdjęcie
@Component({
  selector: 'app-z3-thumbnails',
  imports: [RouterLink, RouterLinkActive],
  template: `
    @for (photo of photos; track photo.src; let i = $index) {
      <a class="thumb" [routerLink]="['/zadanie3/photos', i + 1]" routerLinkActive="selected">
        <img [src]="photo.src" [alt]="photo.title" />
      </a>
    }
  `,
  styles: `
    :host { display: flex; flex-wrap: wrap; gap: 8px; }
    .thumb { padding: 6px; border-radius: 6px; background: #eee; cursor: pointer; }
    .thumb img { width: 80px; height: 60px; object-fit: cover; display: block; }
    .thumb.selected { background-color: #3b82f6; }
  `,
})
export class Thumbnails {
  protected readonly photos = PHOTOS;
}
