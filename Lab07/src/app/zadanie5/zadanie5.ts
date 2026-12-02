import { Component, computed, signal } from '@angular/core';
import { Zadanie5Photo } from './zadanie5-photo/zadanie5-photo';

export interface Photo {
  id: number;
  title: string;
  url: string;
}

@Component({
  selector: 'app-zadanie5',
  imports: [Zadanie5Photo],
  templateUrl: './zadanie5.html',
  styleUrl: './zadanie5.css',
})
export class Zadanie5 {
  protected readonly photos = signal<Photo[]>([
    { id: 1, title: 'Zdjęcie 1', url: 'images/photo1.jpg' },
    { id: 2, title: 'Zdjęcie 2', url: 'images/photo2.jpg' },
    { id: 3, title: 'Zdjęcie 3', url: 'images/photo3.jpg' },
    { id: 4, title: 'Zdjęcie 4', url: 'images/photo4.jpg' },
  ]);

  protected readonly selectedIndex = signal<number | null>(null);

  protected readonly selectedPhoto = computed(() => {
    const idx = this.selectedIndex();
    return idx !== null ? this.photos()[idx] : undefined;
  });

  protected readonly canGoPrev = computed(() => {
    const idx = this.selectedIndex();
    return idx !== null && idx > 0;
  });

  protected readonly canGoNext = computed(() => {
    const idx = this.selectedIndex();
    return idx !== null && idx < this.photos().length - 1;
  });

  protected selectPhoto(index: number): void {
    this.selectedIndex.set(index);
  }

  protected prevPhoto(): void {
    if (this.canGoPrev()) {
      this.selectedIndex.update((idx) => idx! - 1);
    }
  }

  protected nextPhoto(): void {
    if (this.canGoNext()) {
      this.selectedIndex.update((idx) => idx! + 1);
    }
  }
}
