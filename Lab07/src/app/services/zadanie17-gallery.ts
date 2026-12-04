import { Injectable, computed, signal } from '@angular/core';

export interface Photo {
  id: number;
  title: string;
  url: string;
}

@Injectable({
  providedIn: 'root',
})
export class Zadanie17Gallery {
  private readonly photosCollection = signal<Photo[]>([
    { id: 1, title: 'Zdjęcie 1', url: 'images/photo1.jpg' },
    { id: 2, title: 'Zdjęcie 2', url: 'images/photo2.jpg' },
    { id: 3, title: 'Zdjęcie 3', url: 'images/photo3.jpg' },
    { id: 4, title: 'Zdjęcie 4', url: 'images/photo4.jpg' },
  ]);

  private readonly currentIndex = signal<number | null>(null);

  readonly photos = this.photosCollection.asReadonly();
  readonly selectedIndex = this.currentIndex.asReadonly();

  readonly selectedPhoto = computed(() => {
    const idx = this.currentIndex();
    return idx !== null ? this.photosCollection()[idx] : undefined;
  });

  readonly canGoPrev = computed(() => {
    const idx = this.currentIndex();
    return idx !== null && idx > 0;
  });

  readonly canGoNext = computed(() => {
    const idx = this.currentIndex();
    return idx !== null && idx < this.photosCollection().length - 1;
  });

  selectPhoto(index: number): void {
    if (index >= 0 && index < this.photosCollection().length) {
      this.currentIndex.set(index);
    }
  }

  prevPhoto(): void {
    if (this.canGoPrev()) {
      this.currentIndex.update((idx) => idx! - 1);
    }
  }

  nextPhoto(): void {
    if (this.canGoNext()) {
      this.currentIndex.update((idx) => idx! + 1);
    }
  }
}
