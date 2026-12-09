import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-task11',
  imports: [],
  templateUrl: './task11.html',
  styleUrl: './task11.css',
})
export class Task11 {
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
