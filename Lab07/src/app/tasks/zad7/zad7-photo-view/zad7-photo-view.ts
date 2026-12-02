import { Component, input, output } from '@angular/core';

// zadanie7
export interface Photo {
  id: number;
  title: string;
  url: string;
}

@Component({
  selector: 'app-zad7-photo-view',
  imports: [],
  templateUrl: './zad7-photo-view.html',
  styleUrl: './zad7-photo-view.css',
})
export class Zad7PhotoView {
  // zadanie7
  photo = input.required<Photo>();
  hasPrev = input(false);
  hasNext = input(false);

  previous = output<void>();
  next = output<void>();

  protected onPrevious() {
    this.previous.emit();
  }

  protected onNext() {
    this.next.emit();
  }
}
