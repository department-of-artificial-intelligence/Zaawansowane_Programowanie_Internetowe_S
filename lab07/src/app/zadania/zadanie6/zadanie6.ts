import { Component, computed, signal } from '@angular/core';
import { PHOTOS } from '../photos';
import { Z6PhotoView } from './photo-view/photo-view';

// Galeria: miniatury po lewej, wybrane zdjęcie (osobny komponent) po prawej
@Component({
  selector: 'app-zadanie6',
  imports: [Z6PhotoView],
  templateUrl: './zadanie6.html',
  styleUrl: './zadanie6.css',
})
export class Zadanie6 {
  protected readonly photos = PHOTOS;
  protected readonly selectedIndex = signal<number | undefined>(undefined);
  protected readonly selectedPhoto = computed(() => {
    const i = this.selectedIndex();
    return i === undefined ? undefined : this.photos[i];
  });

  protected select(index: number) {
    this.selectedIndex.set(index);
  }
}
