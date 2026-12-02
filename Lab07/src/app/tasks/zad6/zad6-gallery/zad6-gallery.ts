import { Component, signal } from '@angular/core';
import { Photo, Zad6PhotoView } from '../zad6-photo-view/zad6-photo-view';

@Component({
  selector: 'app-zad6-gallery',
  imports: [Zad6PhotoView],
  templateUrl: './zad6-gallery.html',
  styleUrl: './zad6-gallery.css',
})
export class Zad6Gallery {
  // zadanie6
  protected photos = signal<Photo[]>([
    { id: 1, title: 'Las o poranku', url: 'https://picsum.photos/id/10/600/400' },
    { id: 2, title: 'Górski szczyt', url: 'https://picsum.photos/id/29/600/400' },
    { id: 3, title: 'Wybrzeże oceanu', url: 'https://picsum.photos/id/16/600/400' },
    { id: 4, title: 'Droga przez las', url: 'https://picsum.photos/id/28/600/400' },
  ]);

  protected selectedPhoto = signal<Photo | undefined>(undefined);

  protected selectPhoto(photo: Photo) {
    this.selectedPhoto.set(photo);
  }
}
