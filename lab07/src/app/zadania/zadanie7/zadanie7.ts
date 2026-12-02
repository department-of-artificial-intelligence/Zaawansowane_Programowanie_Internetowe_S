import { Component, computed, signal } from '@angular/core';
import { PHOTOS } from '../photos';
import { Z7PhotoView } from './photo-view/photo-view';

// Rozszerzenie zadania 6: komponent zdjęcia ma przyciski "Poprzednie" / "Następne".
// Komponent zdjęcia tylko zgłasza żądanie – indeks (a więc i podświetloną miniaturę) zmienia rodzic.
@Component({
  selector: 'app-zadanie7',
  imports: [Z7PhotoView],
  templateUrl: './zadanie7.html',
  styleUrl: './zadanie7.css',
})
export class Zadanie7 {
  protected readonly photos = PHOTOS;
  protected readonly selectedIndex = signal<number | undefined>(undefined);
  protected readonly selectedPhoto = computed(() => {
    const i = this.selectedIndex();
    return i === undefined ? undefined : this.photos[i];
  });

  protected select(index: number) {
    this.selectedIndex.set(index);
  }

  // przejście w kółko: z ostatniego na pierwsze i odwrotnie
  protected next() {
    this.selectedIndex.update(i => ((i ?? -1) + 1) % this.photos.length);
  }

  protected previous() {
    this.selectedIndex.update(i => ((i ?? 0) - 1 + this.photos.length) % this.photos.length);
  }
}
