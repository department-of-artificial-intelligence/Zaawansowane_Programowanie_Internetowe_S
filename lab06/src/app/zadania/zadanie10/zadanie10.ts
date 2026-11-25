import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-zadanie10',
  imports: [],
  templateUrl: './zadanie10.html',
  styleUrl: './zadanie10.css',
})
export class Zadanie10 {
  protected readonly photos = [
    'images/photo1.svg',
    'images/photo2.svg',
    'images/photo3.svg',
    'images/photo4.svg',
    'images/photo5.svg',
  ];

  protected readonly index = signal(0);

  // signal wyliczany – przeliczany tylko, gdy zmieni się index
  protected readonly isFirst = computed(() => this.index() === 0);
  protected readonly isLast = computed(() => this.index() === this.photos.length - 1);

  protected previous() {
    if (!this.isFirst()) {
      this.index.update(i => i - 1);
    }
  }

  protected next() {
    if (!this.isLast()) {
      this.index.update(i => i + 1);
    }
  }
}
