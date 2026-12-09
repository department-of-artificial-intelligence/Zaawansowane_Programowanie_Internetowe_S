import { Component, input, model } from '@angular/core';

// Zadanie 19: ocena 0–5 udostępniana na zewnątrz przez model()
// Zadanie 20: readonly = true → tylko wyświetlanie oceny
@Component({
  selector: 'app-star-rating',
  template: `
    @for (star of stars; track star) {
      <span class="star" [class.filled]="star <= value()" [class.readonly]="readonly()"
            (click)="setValue(star)" [title]="readonly() ? 'Ocena: ' + value() : 'Oceń na ' + star">&#9733;</span>
    }
  `,
  styles: `
    .star { font-size: 22px; color: #ccc; cursor: pointer; user-select: none; }
    .star.filled { color: gold; }
    .star.readonly { cursor: default; }
  `,
})
export class StarRating {
  protected readonly stars = [1, 2, 3, 4, 5];

  readonly value = model(0);
  readonly readonly = input(false);

  protected setValue(v: number) {
    if (!this.readonly()) {
      this.value.set(v);
    }
  }
}
