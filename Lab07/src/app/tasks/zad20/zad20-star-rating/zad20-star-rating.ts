import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-zad20-star-rating',
  imports: [],
  templateUrl: './zad20-star-rating.html',
  styleUrl: './zad20-star-rating.css'
})
export class Zad20StarRating {
  // zadanie20
  value = model(0);
  readonly = input(false);

  protected setValue(star: number) {
    if (!this.readonly()) {
      this.value.set(star);
    }
  }
}