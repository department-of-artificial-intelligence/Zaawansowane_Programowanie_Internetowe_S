import { Service, signal } from '@angular/core';
import { photoUrls } from '../data';

@Service()
export class GalleryService {
  private selectedIndex = signal(0);

  photos = photoUrls;
  selected = this.selectedIndex.asReadonly();

  select(index: number): void {
    this.selectedIndex.set(index);
  }

  next(): void {
    this.selectedIndex.update(i => Math.min(i + 1, this.photos.length - 1));
  }

  previous(): void {
    this.selectedIndex.update(i => Math.max(i - 1, 0));
  }
}
