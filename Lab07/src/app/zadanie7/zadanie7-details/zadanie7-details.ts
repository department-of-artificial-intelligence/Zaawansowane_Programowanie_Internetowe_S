import { Component, input } from '@angular/core';
import type { FavoriteLink } from '../zadanie7';

@Component({
  selector: 'app-zadanie7-details',
  imports: [],
  templateUrl: './zadanie7-details.html',
  styleUrl: './zadanie7-details.css',
})
export class Zadanie7Details {
  link = input.required<FavoriteLink>();
}
