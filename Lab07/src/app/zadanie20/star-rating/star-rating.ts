import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  imports: [],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.css',
})
export class StarRating {
  rating = model<number>(0);
  readonly = input(false);

  protected readonly stars = [1, 2, 3, 4, 5];

  protected setRating(value: number): void {
    if (this.readonly()) {
      return;
    }
    this.rating.set(value);
  }
}
