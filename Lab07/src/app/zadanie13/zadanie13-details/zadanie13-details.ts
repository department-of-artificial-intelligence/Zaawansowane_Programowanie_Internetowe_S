import { Component, input } from '@angular/core';
import type { FavoriteLink } from '../zadanie13';

@Component({
  selector: 'app-zadanie13-details',
  imports: [],
  templateUrl: './zadanie13-details.html',
  styleUrl: './zadanie13-details.css',
})
export class Zadanie13Details {
  link = input.required<FavoriteLink>();
}
