import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  imports: [],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.css',
})
export class StarRating {
  // Zadanie 19: ocena dostępna na zewnątrz do odczytu i zapisu ([(value)])
  value = model(0);
  // Zadanie 20: tryb tylko do odczytu
  readonly = input(false);

  protected readonly stars = [1, 2, 3, 4, 5];

  protected setValue(v: number) {
    if (!this.readonly()) {
      this.value.set(v);
    }
  }
}
