import { Component, input, output } from '@angular/core';
import type { Photo } from '../zadanie5';

@Component({
  selector: 'app-zadanie5-photo',
  imports: [],
  templateUrl: './zadanie5-photo.html',
  styleUrl: './zadanie5-photo.css',
})
export class Zadanie5Photo {
  photo = input.required<Photo>();
  canGoPrev = input(false);
  canGoNext = input(false);

  prev = output<void>();
  next = output<void>();

  protected onPrev(): void {
    this.prev.emit();
  }

  protected onNext(): void {
    this.next.emit();
  }
}
