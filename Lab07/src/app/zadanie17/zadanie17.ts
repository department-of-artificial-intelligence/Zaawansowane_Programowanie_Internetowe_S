import { Component, inject } from '@angular/core';
import { Zadanie17Gallery } from '../services/zadanie17-gallery';
import { Zadanie17Photo } from './zadanie17-photo/zadanie17-photo';

@Component({
  selector: 'app-zadanie17',
  imports: [Zadanie17Photo],
  templateUrl: './zadanie17.html',
  styleUrl: './zadanie17.css',
})
export class Zadanie17 {
  protected readonly galleryService = inject(Zadanie17Gallery);
}
