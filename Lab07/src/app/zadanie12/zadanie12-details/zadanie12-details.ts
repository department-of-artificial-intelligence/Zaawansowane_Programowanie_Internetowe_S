import { Component, input } from '@angular/core';
import type { FavoriteLink } from '../zadanie12';

@Component({
  selector: 'app-zadanie12-details',
  imports: [],
  templateUrl: './zadanie12-details.html',
  styleUrl: './zadanie12-details.css',
})
export class Zadanie12Details {
  link = input.required<FavoriteLink>();
}
