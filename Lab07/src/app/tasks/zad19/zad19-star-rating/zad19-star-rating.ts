import { Component, model } from '@angular/core';

@Component({
  selector: 'app-zad19-star-rating',
  imports: [],
  templateUrl: './zad19-star-rating.html',
  styleUrl: './zad19-star-rating.css'
})
export class Zad19StarRating {
  // zadanie19
  value = model(0);

  protected setValue(star: number) {
    this.value.set(star);
  }
}