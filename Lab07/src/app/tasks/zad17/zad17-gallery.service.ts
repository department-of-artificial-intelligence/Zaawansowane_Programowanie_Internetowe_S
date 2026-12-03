import { computed, Injectable, signal } from '@angular/core';

// zadanie17
export interface Photo {
  id: number;
  title: string;
  url: string;
}

@Injectable({
  providedIn: 'root'
})
export class Zad17GalleryService {
  private photosCollection = signal<Photo[]>([
    { id: 1, title: 'Las o poranku', url: 'https://picsum.photos/id/10/600/400' },
    { id: 2, title: 'Górski szczyt', url: 'https://picsum.photos/id/29/600/400' },
    { id: 3, title: 'Wybrzeże oceanu', url: 'https://picsum.photos/id/16/600/400' },
    { id: 4, title: 'Droga przez las', url: 'https://picsum.photos/id/28/600/400' }
  ]);

  private selectedIndexState = signal<number | undefined>(undefined);

  readonly photos = this.photosCollection.asReadonly();
  readonly selectedIndex = this.selectedIndexState.asReadonly();

  readonly selectedPhoto = computed(() => {
    const idx = this.selectedIndexState();
    return idx !== undefined ? this.photosCollection()[idx] : undefined;
  });

  readonly hasPrev = computed(() => {
    const idx = this.selectedIndexState();
    return idx !== undefined && idx > 0;
  });

  readonly hasNext = computed(() => {
    const idx = this.selectedIndexState();
    return idx !== undefined && idx < this.photosCollection().length - 1;
  });

  selectPhoto(index: number): void {
    if (index >= 0 && index < this.photosCollection().length) {
      this.selectedIndexState.set(index);
    }
  }

  showPrevious(): void {
    if (this.hasPrev()) {
      this.selectedIndexState.update(idx => idx! - 1);
    }
  }

  showNext(): void {
    if (this.hasNext()) {
      this.selectedIndexState.update(idx => idx! + 1);
    }
  }
}