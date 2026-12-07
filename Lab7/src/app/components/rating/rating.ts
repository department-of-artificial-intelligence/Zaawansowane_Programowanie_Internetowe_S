import { Component, model } from '@angular/core';

@Component({
  selector: 'app-rating',
  imports: [],
  templateUrl: './rating.html',
  styleUrl: './rating.css'
})
export class Rating {
  value = model(0);

  protected setValue(v: number) {
    this.value.set(v);
  }
}