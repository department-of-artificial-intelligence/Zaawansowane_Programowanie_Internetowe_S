import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-task12',
  imports: [],
  templateUrl: './task12.html',
  styleUrl: './task12.css',
})
export class Task12 {
  protected readonly stars = [1, 2, 3, 4, 5];
  protected readonly rating = signal(0);

  protected rate(value: number) {
    this.rating.set(value);
  }
}
