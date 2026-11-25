import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-zadanie9',
  imports: [],
  templateUrl: './zadanie9.html',
  styleUrl: './zadanie9.css',
})
export class Zadanie9 {
  // zdjęcia przechowywane w tablicy (pliki w katalogu public/images)
  protected readonly photos = [
    'images/photo1.svg',
    'images/photo2.svg',
    'images/photo3.svg',
    'images/photo4.svg',
    'images/photo5.svg',
  ];

  protected readonly index = signal(0);
  protected readonly message = signal('');

  protected previous() {
    if (this.index() === 0) {
      this.message.set('To jest pierwsze zdjęcie – nie można wyświetlić wcześniejszego.');
      return;
    }
    this.message.set('');
    this.index.update(i => i - 1);
  }

  protected next() {
    if (this.index() === this.photos.length - 1) {
      this.message.set('To jest ostatnie zdjęcie – nie można wyświetlić następnego.');
      return;
    }
    this.message.set('');
    this.index.update(i => i + 1);
  }
}
