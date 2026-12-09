import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-task10',
  imports: [],
  templateUrl: './task10.html',
  styleUrl: './task10.css',
})
export class Task10 {
  protected readonly photos = [
    'images/photo1.svg',
    'images/photo2.svg',
    'images/photo3.svg',
    'images/photo4.svg',
  ];
  protected readonly index = signal(0);

  protected previous() {
    this.index.update(i => i - 1);
  }

  protected next() {
    this.index.update(i => i + 1);
  }
}
