import { computed, Service, signal } from '@angular/core';
import { PHOTOS } from '../photos';

// Usługa zarządzająca galerią (zadanie 17): tablica zdjęć + wybrane zdjęcie
@Service()
export class PhotoService {
  readonly photos = PHOTOS;
  private readonly index = signal<number | undefined>(undefined);

  readonly selectedIndex = this.index.asReadonly();
  readonly selectedPhoto = computed(() => {
    const i = this.index();
    return i === undefined ? undefined : this.photos[i];
  });

  select(index: number) {
    this.index.set(index);
  }

  next() {
    this.index.update(i => ((i ?? -1) + 1) % this.photos.length);
  }

  previous() {
    this.index.update(i => ((i ?? 0) - 1 + this.photos.length) % this.photos.length);
  }
}
