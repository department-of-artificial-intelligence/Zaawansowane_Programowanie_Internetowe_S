import { Component, computed, signal } from '@angular/core';
import { Photo, Zad7PhotoView } from '../zad7-photo-view/zad7-photo-view';

@Component({
  selector: 'app-zad7-gallery',
  imports: [Zad7PhotoView],
  templateUrl: './zad7-gallery.html',
  styleUrl: './zad7-gallery.css',
})
export class Zad7Gallery {
  // zadanie7
  protected photos = signal<Photo[]>([
    { id: 1, title: 'Las o poranku', url: 'https://picsum.photos/id/10/600/400' },
    { id: 2, title: 'Górski szczyt', url: 'https://picsum.photos/id/29/600/400' },
    { id: 3, title: 'Wybrzeże oceanu', url: 'https://picsum.photos/id/16/600/400' },
    { id: 4, title: 'Droga przez las', url: 'https://picsum.photos/id/28/600/400' },
  ]);

  protected selectedIndex = signal<number | undefined>(undefined);

  protected selectedPhoto = computed(() => {
    const idx = this.selectedIndex();
    return idx !== undefined ? this.photos()[idx] : undefined;
  });

  protected hasPrev = computed(() => {
    const idx = this.selectedIndex();
    return idx !== undefined && idx > 0;
  });

  protected hasNext = computed(() => {
    const idx = this.selectedIndex();
    return idx !== undefined && idx < this.photos().length - 1;
  });

  protected selectPhoto(index: number) {
    this.selectedIndex.set(index);
  }

  protected showPrevious() {
    if (this.hasPrev()) {
      this.selectedIndex.update((idx) => idx! - 1);
    }
  }

  protected showNext() {
    if (this.hasNext()) {
      this.selectedIndex.update((idx) => idx! + 1);
    }
  }
}
