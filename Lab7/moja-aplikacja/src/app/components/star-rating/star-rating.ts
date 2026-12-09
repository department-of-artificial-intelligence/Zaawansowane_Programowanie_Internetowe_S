import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  imports: [],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.css',
})
export class StarRating {
  value = model(0);
  readonly = input(false);

  protected setValue(v: number) {
    if (!this.readonly()) {
      this.value.set(v);
    }
  }
}
