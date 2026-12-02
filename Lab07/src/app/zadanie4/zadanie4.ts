import { Component, signal } from '@angular/core';
import { Zadanie4Photo } from './zadanie4-photo/zadanie4-photo';

export interface Photo {
  id: number;
  title: string;
  url: string;
}

@Component({
  selector: 'app-zadanie4',
  imports: [Zadanie4Photo],
  templateUrl: './zadanie4.html',
  styleUrl: './zadanie4.css',
})
export class Zadanie4 {
  protected readonly photos = signal<Photo[]>([
    { id: 1, title: 'Zdjęcie 1', url: 'images/photo1.jpg' },
    { id: 2, title: 'Zdjęcie 2', url: 'images/photo2.jpg' },
    { id: 3, title: 'Zdjęcie 3', url: 'images/photo3.jpg' },
    { id: 4, title: 'Zdjęcie 4', url: 'images/photo4.jpg' },
  ]);

  protected readonly selectedPhoto = signal<Photo | undefined>(undefined);

  protected selectPhoto(photo: Photo): void {
    this.selectedPhoto.set(photo);
  }
}
