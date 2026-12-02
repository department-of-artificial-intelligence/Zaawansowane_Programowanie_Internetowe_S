import { Component, inject } from '@angular/core';
import { PhotoService } from '../photo.service';

@Component({
  selector: 'app-z17-thumbnails',
  template: `
    @for (photo of photoService.photos; track photo.src; let i = $index) {
      <div class="thumb" [class.selected]="i === photoService.selectedIndex()" (click)="photoService.select(i)">
        <img [src]="photo.src" [alt]="photo.title" />
      </div>
    }
  `,
  styles: `
    :host { display: flex; flex-wrap: wrap; gap: 8px; }
    .thumb { padding: 6px; border-radius: 6px; background: #eee; cursor: pointer; }
    .thumb img { width: 80px; height: 60px; object-fit: cover; display: block; }
    .thumb.selected { background-color: #3b82f6; }
  `,
})
export class Z17Thumbnails {
  protected readonly photoService = inject(PhotoService);
}
