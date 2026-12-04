import { Component, inject } from '@angular/core';
import { Zadanie17Gallery } from '../../services/zadanie17-gallery';

@Component({
  selector: 'app-zadanie17-photo',
  imports: [],
  templateUrl: './zadanie17-photo.html',
  styleUrl: './zadanie17-photo.css',
})
export class Zadanie17Photo {
  protected readonly galleryService = inject(Zadanie17Gallery);
}
